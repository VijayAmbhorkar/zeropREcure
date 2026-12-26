import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState("normal");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      document.body.classList.toggle("has-custom-cursor", shouldEnable);
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);

    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let rafId = null;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const animate = () => {
      currentX += (targetX - currentX) * 0.32;
      currentY += (targetY - currentY) * 0.32;
      if (cursorRef.current) {
        const sizeOffset = cursorRef.current.offsetWidth / 2;
        cursorRef.current.style.transform = `translate3d(${currentX - sizeOffset}px, ${
          currentY - sizeOffset
        }px, 0)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      setVisible(true);

      if (document.body.hasAttribute("data-precure-dragging")) {
        setVariant("dragging");
        return;
      }

      const el = document.elementFromPoint(event.clientX, event.clientY);
      const cursorTarget = el?.closest("[data-cursor]");
      const cursorType = cursorTarget?.getAttribute("data-cursor");
      if (cursorType === "bin") {
        setVariant("bin");
      } else if (cursorType === "item") {
        setVariant("item");
      } else if (
        cursorType === "link" ||
        el?.closest("a, button, [role='button']")
      ) {
        setVariant("link");
      } else {
        setVariant("normal");
      }
    };

    const handleMouseLeave = () => setVisible(false);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const classes = [
    "precure-cursor",
    `precure-cursor--${variant}`,
    !visible ? "precure-cursor--hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={cursorRef} className={classes} aria-hidden="true">
      <span className="precure-cursor__ring" />
      <span className="precure-cursor__dot" />
    </div>
  );
}
