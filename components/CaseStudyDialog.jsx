"use client";

import Image from "next/image";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { metricsByProject } from "@/data/metrics";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export function CaseStudyDialog({ project, trigger }) {
  const metrics = metricsByProject[project.id] || [];

  return (
    <Dialog>
      <DialogTrigger className="w-full cursor-pointer border-0 bg-transparent p-0 text-left">
        {trigger}
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-white/15 bg-[#071019] text-foreground sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{project.title}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">{project.summary}</DialogDescription>
        </DialogHeader>

        <div className="space-y-7">
          <section className="grid gap-4 rounded-2xl border border-white/10 bg-card/30 p-4 md:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-teal-300">Context</p>
              <p className="mt-2 text-sm">{project.context}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-teal-300">Role</p>
              <p className="mt-2 text-sm">{project.role}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-teal-300">Category</p>
              <p className="mt-2 text-sm">{project.category}</p>
            </div>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Problem</h4>
            <p className="mt-2 text-sm text-muted-foreground">{project.problem}</p>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Constraints</h4>
            <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
              {project.constraints.map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-background/60 px-3 py-2">{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Process</h4>
            <ol className="mt-2 space-y-2 text-sm text-muted-foreground">
              {project.process.map((item, index) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-teal-300/30 text-[11px] text-teal-200">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Solution</h4>
            <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
              {project.solution.map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-background/60 px-3 py-2">{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Outcome</h4>
            <div className="mt-2 grid gap-3 md:grid-cols-2">
              {metrics.map((item) => (
                <article key={item.label} className="rounded-xl border border-teal-300/20 bg-teal-300/10 p-3">
                  <p className="text-xs uppercase tracking-wide text-teal-900/80 dark:text-teal-100/80">{item.label}</p>
                  <p className="mt-1 text-lg font-semibold text-teal-900 dark:text-teal-100">{item.value}</p>
                  <p className="mt-1 text-xs text-teal-900/70 dark:text-teal-100/70">{item.note}</p>
                </article>
              ))}
            </div>
            <ul className="mt-3 grid gap-1 text-sm text-muted-foreground">
              {project.outcomes.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Tech</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <Badge key={item} variant="secondary" className="rounded-full border border-white/15 bg-white/10">
                  {item}
                </Badge>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-lg font-semibold">Screens</h4>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {project.screens.map((screen) => (
                <article key={screen.title} className="rounded-xl border border-white/10 bg-background/70 p-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10">
                    <Image src={screen.image} alt={screen.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <h5 className="mt-2 text-sm font-semibold">{screen.title}</h5>
                  <p className="mt-1 text-xs text-muted-foreground">{screen.caption}</p>
                </article>
              ))}
            </div>
          </section>

          {project.id === "tak-merchant-os" ? (
            <section>
              <h4 className="mb-3 text-lg font-semibold">Design-to-Code Proof</h4>
              <BeforeAfterSlider />
            </section>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
