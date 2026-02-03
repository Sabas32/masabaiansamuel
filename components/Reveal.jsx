"use client";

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
  duration = 700,
  once = true,
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
}) {
  const { ref, inView, reducedMotion } = useInView({ once, threshold, rootMargin });

  return (
    <Component
      ref={ref}
      className={cn(
        "reveal",
        variantMap[variant] || variantMap["fade-up"],
        (inView || reducedMotion) && "is-visible",
        className
      )}
      style={
        reducedMotion
          ? undefined
          : {
              transitionDelay: `${delay}ms`,
              transitionDuration: `${duration}ms`,
            }
      }>
      {children}
    </Component>
  );
}
