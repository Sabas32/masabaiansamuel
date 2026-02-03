"use client";

import { useEffect, useState } from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

export function ThreeDCard({
  as = "div",
  className,
  containerClassName,
  depth = 16,
  tilt = "subtle",
  freezeOnFocusWithin = true,
  children,
  ...props
}) {
  const reducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mediaQuery = window.matchMedia("(pointer: fine)");
    const handleChange = () => setHasFinePointer(mediaQuery.matches);

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const Tag = as;
  const rotateDividerByTilt = {
    minimal: 80,
    subtle: 56,
    normal: 42,
  };
  const rotateDivider = rotateDividerByTilt[tilt] || rotateDividerByTilt.subtle;

  if (reducedMotion || !hasFinePointer) {
    return (
      <Tag className={cn("premium-card", className)} {...props}>
        {children}
      </Tag>
    );
  }

  return (
    <CardContainer
      rotateDivider={rotateDivider}
      freezeOnFocusWithin={freezeOnFocusWithin}
      containerClassName={cn("!w-full !py-0 !items-stretch !justify-stretch", containerClassName)}
      className="w-full">
      <CardBody className="!h-auto !w-full">
        <CardItem as={Tag} translateZ={depth} className={cn("w-full premium-card", className)} {...props}>
          {children}
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}
