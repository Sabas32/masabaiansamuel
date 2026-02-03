"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function useInView({
  once = true,
  threshold = 0.2,
  rootMargin = "0px 0px -10% 0px",
} = {}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const supportsObserver =
    typeof window !== "undefined" && typeof IntersectionObserver !== "undefined";
  const [inView, setInView] = useState(!supportsObserver);

  useEffect(() => {
    if (reducedMotion || !supportsObserver) {
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [once, reducedMotion, rootMargin, supportsObserver, threshold]);

  return { ref, inView: reducedMotion || inView, reducedMotion };
}
