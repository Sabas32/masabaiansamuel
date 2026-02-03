"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ThreeDCard } from "@/components/ThreeDCard";

export function BeforeAfterSlider({
  referenceSrc = "/images/slider/reference.svg",
  recreationSrc = "/images/slider/recreation.svg",
  improvedSrc = "/images/slider/improved.svg",
  className,
}) {
  const [position, setPosition] = useState(52);

  return (
    <section className={cn("grid gap-5 lg:grid-cols-[1.4fr_1fr]", className)}>
      <ThreeDCard className="p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Reference to my recreation</p>
        <div className="relative mt-3 aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
          <Image
            src={referenceSrc}
            alt="Reference design"
            fill
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover"
          />

          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <Image
              src={recreationSrc}
              alt="Recreated design"
              fill
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />
          </div>

          <div className="pointer-events-none absolute inset-y-0" style={{ left: `${position}%` }}>
            <div className="h-full w-[2px] -translate-x-1/2 bg-white/80 shadow-[0_0_20px_rgba(255,255,255,0.4)]" />
            <div className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-black/50 text-xs text-white backdrop-blur">
              ||
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            aria-label="Drag to compare reference and recreation"
          />

          <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/50 px-2 py-1 text-[10px] uppercase tracking-wide text-white">
            Reference
          </span>
          <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/50 px-2 py-1 text-[10px] uppercase tracking-wide text-white">
            Recreation
          </span>
        </div>
      </ThreeDCard>

      <ThreeDCard as="article" className="p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Improved version</p>
        <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
          <Image
            src={improvedSrc}
            alt="Improved design"
            fill
            sizes="(max-width: 1024px) 100vw, 35vw"
            className="object-cover"
          />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Kept visual fidelity, then improved spacing rhythm, CTA priority, and responsive behavior.
        </p>
      </ThreeDCard>
    </section>
  );
}
