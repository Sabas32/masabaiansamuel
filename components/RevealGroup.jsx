"use client";

import { Children, cloneElement, isValidElement } from "react";
import { Reveal } from "@/components/Reveal";

export function RevealGroup({
  children,
  variant = "fade-up",
  stagger = 95,
  baseDelay = 0,
  duration = 880,
  once = true,
  threshold = 0.12,
  rootMargin = "0px 0px -6% 0px",
  className,
}) {
  return Children.map(children, (child, index) => {
    if (!isValidElement(child)) return child;

    return (
      <Reveal
        key={child.key || index}
        className={className}
        variant={variant}
        delay={baseDelay + index * stagger}
        duration={duration}
        once={once}
        threshold={threshold}
        rootMargin={rootMargin}>
        {cloneElement(child)}
      </Reveal>
    );
  });
}
