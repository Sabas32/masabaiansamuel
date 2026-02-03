"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const PRELOADER_MIN_MS = 1700;

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [isDone, setIsDone] = useState(reducedMotion);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;

    document.documentElement.classList.remove("app-enter-ready");
    if (typeof window !== "undefined") {
      window.__appEnterReady = false;
    }
    document.body.style.overflow = "hidden";

    let progressTimer;
    let completeTimer;
    let exitTimer;

    if (!reducedMotion) {
      progressTimer = window.setInterval(() => {
        setProgress((current) => {
          if (current >= 88) return current;
          const jump = current < 40 ? 5 : current < 72 ? 3 : 1.5;
          return Math.min(88, Number((current + jump).toFixed(1)));
        });
      }, 90);
    }

    completeTimer = window.setTimeout(
      () => {
        setProgress(100);
        setIsDone(true);
        document.documentElement.classList.add("app-enter-ready");
        if (typeof window !== "undefined") {
          window.__appEnterReady = true;
          window.dispatchEvent(new Event("app-enter-ready"));
        }
        exitTimer = window.setTimeout(() => {
          setIsHidden(true);
          document.body.style.overflow = "";
        }, reducedMotion ? 0 : 520);
      },
      reducedMotion ? 0 : PRELOADER_MIN_MS
    );

    return () => {
      if (progressTimer) window.clearInterval(progressTimer);
      if (completeTimer) window.clearTimeout(completeTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, [reducedMotion]);

  if (isHidden) return null;

  return (
    <div className={`preloader ${isDone ? "is-done" : ""}`} role="status" aria-live="polite" aria-label="Loading">
      <div className="preloader__bg" />
      <div className="preloader__noise" />
      <div className="preloader__content">
        <div className="preloader__logoWrap" aria-hidden="true">
          <div className="preloader__halo" />
          <div className="preloader__ring" />
          <div className="preloader__sweep" />
          <h1 className="preloader__initials" aria-label="Masaba Ian Samuel">
            <span style={{ animationDelay: "0ms" }}>M</span>
            <span style={{ animationDelay: "90ms" }}>I</span>
            <span style={{ animationDelay: "180ms" }}>S</span>
          </h1>
        </div>
        <p className="preloader__label">Masaba Ian Samuel</p>
        <div className="preloader__track" aria-hidden="true">
          <span className="preloader__fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="preloader__percent">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
