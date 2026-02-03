"use client";

import Image from "next/image";
import { useState } from "react";
import { Sparkles, ScanSearch, PenTool, Code2 } from "lucide-react";
import { ThreeDCard } from "@/components/ThreeDCard";

const badges = [
  { icon: ScanSearch, label: "Design recreation" },
  { icon: PenTool, label: "UI refinement" },
  { icon: Code2, label: "Frontend systems" },
];

export function HeroImagePanel() {
  const [imageSrc, setImageSrc] = useState("/images/profile/masaba-ian-samuel.jpg");

  return (
    <ThreeDCard className="p-3 md:p-4" depth={34}>
      <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-black/20 px-4 py-2 text-xs">
        <span className="inline-flex items-center gap-2 text-teal-800 dark:text-teal-100">
          <Sparkles className="h-3.5 w-3.5" />
          Masaba Ian Samuel
        </span>
        <span className="chip !py-1">COO + Head Frontend</span>
      </div>

      <div className="relative mt-3 aspect-[4/3.7] overflow-hidden rounded-2xl border border-white/15 bg-[linear-gradient(160deg,#0a1f2b,#0f3a4d)]">
        <Image
          src={imageSrc}
          alt="Portrait of Masaba Ian Samuel"
          fill
          priority
          className="scale-[1.02] object-cover object-top saturate-110 brightness-95 contrast-110"
          sizes="(max-width: 1024px) 100vw, 40vw"
          onError={() => setImageSrc("/images/profile/masaba-ian-samuel.svg")}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_8%,rgba(125,211,252,0.35),transparent_45%),radial-gradient(circle_at_80%_16%,rgba(34,211,238,0.25),transparent_36%)] mix-blend-screen" />
        <div className="absolute inset-0 bg-cyan-500/10 mix-blend-soft-light" />
        <div className="absolute inset-0 shadow-[inset_0_0_90px_rgba(0,8,18,0.45)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(2,10,18,0.88))]" />

        <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl border border-white/15 bg-black/35 p-2 backdrop-blur">
          <p className="text-xs font-semibold md:text-sm">UI Designer + Frontend Developer</p>
          <p className="mt-0.5 text-[11px] text-white/80">Pixel-perfect rebuilds with product-level polish.</p>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {badges.map((badge) => {
          const Icon = badge.icon;

          return (
            <div key={badge.label} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs">
              <Icon className="h-3.5 w-3.5 text-teal-300" />
              <span>{badge.label}</span>
            </div>
          );
        })}
      </div>
    </ThreeDCard>
  );
}
