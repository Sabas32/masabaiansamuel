"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/useInView";

const variantMap = {
  "fade-up": "reveal-fade-up",
  "fade-in": "reveal-fade-in",
  "blur-up": "reveal-blur-up",
  "scale-in": "reveal-scale-in",
  "slide-left": "reveal-slide-left",
  "slide-right": "reveal-slide-right",
};

export function Reveal({
  as: Component = "div",
  children,
  className,
  variant = "fade-up",
  delay = 0,
  duration = 880,
  once = true,
  threshold = 0.12,
  rootMargin = "0px 0px -6% 0px",
}) {
  const { ref, inView, reducedMotion } = useInView({ once, threshold, rootMargin });
  const [appReady, setAppReady] = useState(
    () => typeof window !== "undefined" && Boolean(window.__appEnterReady)
  );

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined" || appReady) {
      return;
    }

    const onReady = () => setAppReady(true);
    window.addEventListener("app-enter-ready", onReady, { once: true });

    return () => window.removeEventListener("app-enter-ready", onReady);
  }, [appReady, reducedMotion]);

  return (
    <Component
      ref={ref}
      className={cn(
        "reveal",
        variantMap[variant] || variantMap["fade-up"],
        (appReady || reducedMotion) && (inView || reducedMotion) && "is-visible",
        className
      )}
      style={
        reducedMotion
          ? undefined
          : {
              transitionDelay: `${delay + 80}ms`,
              transitionDuration: `${duration}ms`,
            }
      }>
      {children}
    </Component>
  );
}
