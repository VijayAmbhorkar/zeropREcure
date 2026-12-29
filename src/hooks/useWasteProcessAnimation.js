import { useCallback, useEffect, useRef, useState } from "react";

function getPrefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useWasteProcessAnimation() {
  const sectionRef = useRef(null);
  const timerRef = useRef(null);

  const [isInView, setIsInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(() => getPrefersReducedMotion());
  const [reducedMotion, setReducedMotion] = useState(() => getPrefersReducedMotion());
  const [truckArriving, setTruckArriving] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = () => {
      const reduced = mediaQuery.matches;
      setReducedMotion(reduced);
      if (reduced) {
        setHasEntered(true);
        setTruckArriving(false);
      }
    };

    handleMotionChange();
    mediaQuery.addEventListener("change", handleMotionChange);
    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    if (typeof window.IntersectionObserver !== "function") {
      setIsInView(true);
      setHasEntered(true);
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visible = entry.isIntersecting;
          setIsInView(visible);
          if (visible) {
            setHasEntered(true);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: "80px 0px 80px 0px",
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerTruckArrival = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    if (reducedMotion) {
      setTruckArriving(false);
      return;
    }

    setTruckArriving(false);
    timerRef.current = window.setTimeout(() => {
      setTruckArriving(true);
    }, 30);
  }, [reducedMotion]);

  return {
    sectionRef,
    isInView,
    hasEntered,
    reducedMotion,
    truckArriving,
    triggerTruckArrival,
  };
}
