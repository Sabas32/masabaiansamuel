"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function ReactiveBackground() {
  const reducedMotion = useReducedMotion();
  const rafRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || reducedMotion) {
      return;
    }

    const root = document.documentElement;

    const handleMove = (event) => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;
        root.style.setProperty("--pointer-x", `${x}%`);
        root.style.setProperty("--pointer-y", `${y}%`);
      });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("pointermove", handleMove);
    };
  }, [reducedMotion]);

  return (
    <div className="reactive-bg" aria-hidden="true">
      <span className="reactive-bg__mesh" />
      <span className="reactive-bg__grid" />
      <span className="reactive-bg__vignette" />
    </div>
  );
}
