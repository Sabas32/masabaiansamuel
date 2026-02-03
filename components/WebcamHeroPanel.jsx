"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Camera, RefreshCcw } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

const WebcamPixelGrid = dynamic(
  () => import("@/components/ui/webcam-pixel-grid").then((mod) => mod.WebcamPixelGrid || mod.default),
  {
    ssr: false,
    loading: () => <div className="hero-fallback-art h-full w-full" aria-hidden="true" />,
  }
);

function FallbackArt() {
  return (
    <div className="hero-fallback-art relative h-full w-full overflow-hidden rounded-[1.5rem] border border-white/15">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.3),transparent_50%),radial-gradient(circle_at_80%_10%,rgba(56,189,248,0.2),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(14,116,144,0.25),transparent_50%)]" />
      <div className="subtle-grid absolute inset-0 opacity-40" />
    </div>
  );
}

export function WebcamHeroPanel() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState("monochrome");
  const [denied, setDenied] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const handleEnable = () => {
    setDenied(false);
    setEnabled(true);
    trackEvent("Enable Camera", { mode });
  };

  return (
    <div className="glass-panel relative w-full overflow-hidden rounded-[1.75rem] border border-white/15 bg-card/40 p-4 shadow-[0_25px_80px_rgba(8,25,36,0.45)]">
      <div className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] text-white/80 backdrop-blur">
        Webcam Pixel Grid
      </div>

      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-white/15 bg-[#051018]">
        {enabled && !denied && !reducedMotion ? (
          <WebcamPixelGrid
            key={retryKey}
            className="h-full w-full"
            colorMode={mode}
            monochromeColor="#7dd3fc"
            borderOpacity={0.16}
            darken={0.2}
            onWebcamError={() => {
              setDenied(true);
              setEnabled(false);
            }}
          />
        ) : (
          <FallbackArt />
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {reducedMotion ? (
          <span className="chip">Reduced motion is on: showing static preview</span>
        ) : !enabled || denied ? (
          <button type="button" onClick={handleEnable} className="button-premium inline-flex items-center gap-2">
            <Camera className="h-4 w-4" />
            {denied ? "Try again" : "Enable Camera"}
          </button>
        ) : (
          <>
            <button
              type="button"
              className={cn("chip", mode === "monochrome" && "chip-active")}
              onClick={() => setMode("monochrome")}
              aria-pressed={mode === "monochrome"}>
              Monochrome mode
            </button>
            <button
              type="button"
              className={cn("chip", mode === "webcam" && "chip-active")}
              onClick={() => setMode("webcam")}
              aria-pressed={mode === "webcam"}>
              Webcam mode
            </button>
            <button
              type="button"
              className="chip inline-flex items-center gap-1"
              onClick={() => {
                setEnabled(false);
                setRetryKey((v) => v + 1);
                setTimeout(() => setEnabled(true), reducedMotion ? 0 : 120);
              }}>
              <RefreshCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </>
        )}
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Camera runs locally in your browser. No data is uploaded.
      </p>
      {denied ? <p className="mt-1 text-xs text-amber-300">Camera permission was denied or unavailable.</p> : null}
    </div>
  );
}
