import { useEffect, useRef, useState } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function formatCountValue(value, { format = "standard", suffix = "" } = {}) {
  const num = Number(value) || 0;
  if (format === "compact") {
    if (num >= 1_000_000) {
      const m = (num / 1_000_000).toFixed(1).replace(/\.0$/, "");
      return `${m}M${suffix}`;
    }
    if (num >= 1_000) {
      const k = (num / 1_000).toFixed(1).replace(/\.0$/, "");
      return `${k}K${suffix}`;
    }
  }
  return `${Math.round(num).toLocaleString("en-IN")}${suffix}`;
}

export function useCountUpOnView(
  target,
  { durationMs = 1100, format = "standard", suffix = "", threshold = 0.25 } = {},
) {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(() =>
    prefersReducedMotion() ? target : 0,
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion() || typeof window.IntersectionObserver !== "function") {
      setDisplayValue(target);
      return undefined;
    }

    let frameId = null;
    let started = false;

    const animate = () => {
      if (started) return;
      started = true;
      const startTime = window.performance ? window.performance.now() : Date.now();

      const tick = (now) => {
        const current = typeof now === "number" ? now : Date.now();
        const elapsed = current - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(target * eased);

        if (progress < 1) {
          frameId = window.requestAnimationFrame(tick);
        } else {
          setDisplayValue(target);
        }
      };

      frameId = window.requestAnimationFrame(tick);
    };

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            animate();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [target, durationMs, threshold]);

  return {
    ref,
    formatted: formatCountValue(displayValue, { format, suffix }),
  };
}
