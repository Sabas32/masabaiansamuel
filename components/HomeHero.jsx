"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroImagePanel } from "@/components/HeroImagePanel";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/analytics";

export function HomeHero() {
  return (
    <section className="relative pt-14 md:pt-18">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal variant="fade-up">
          <p className="section-eyebrow">Tak Kinship | COO & Head Frontend Developer</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Masaba Ian Samuel
          </h1>
          <p className="mt-3 text-xl font-medium text-teal-700 dark:text-teal-300 md:text-2xl">
            Give me a reference; I will rebuild it pixel-perfect - and improve it.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I am a UI designer and frontend engineer focused on premium, conversion-ready interfaces. I turn static inspiration into performant, scalable product experiences.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/work"
              className="button-premium inline-flex items-center gap-2"
              onClick={() => trackEvent("View Work")}>
              View Work <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="button-ghost-premium">
              Contact
            </Link>
          </div>

          <p className="mt-6 rounded-xl border border-teal-300/20 bg-teal-300/10 px-4 py-3 text-sm text-teal-800 dark:text-teal-100">
            Now: Open for consulting, UI rebuilds, and frontend leadership support.
          </p>
        </Reveal>

        <Reveal variant="slide-left" delay={120}>
          <HeroImagePanel />
        </Reveal>
      </div>
    </section>
  );
}
