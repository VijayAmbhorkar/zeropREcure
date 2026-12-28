import { useCallback, useEffect, useRef, useState } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useInViewOnce(options = {}) {
  const { threshold = 0.2, rootMargin = "0px 0px -32px 0px" } = options;
  const ref = useRef(null);
  const rafIdsRef = useRef([]);
  const [isVisible, setIsVisible] = useState(() => prefersReducedMotion());

  const cancelPendingFrames = useCallback(() => {
    rafIdsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    rafIdsRef.current = [];
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (prefersReducedMotion()) {
      setIsVisible(true);
      return undefined;
    }

    if (typeof window.IntersectionObserver !== "function") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelPendingFrames();
    };
  }, [threshold, rootMargin, cancelPendingFrames]);

  const replay = useCallback(() => {
    cancelPendingFrames();

    if (prefersReducedMotion()) {
      setIsVisible(true);
      return;
    }

    setIsVisible(false);

    const frameOne = window.requestAnimationFrame(() => {
      const frameTwo = window.requestAnimationFrame(() => {
        setIsVisible(true);
      });
      rafIdsRef.current.push(frameTwo);
    });
    rafIdsRef.current.push(frameOne);
  }, [cancelPendingFrames]);

  return { ref, isVisible, replay };
}
