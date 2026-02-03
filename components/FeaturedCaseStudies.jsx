import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { deepCaseStudies } from "@/data/projects";
import { metricsByProject } from "@/data/metrics";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup } from "@/components/RevealGroup";
import { ThreeDCard } from "@/components/ThreeDCard";

export function FeaturedCaseStudies() {
  return (
    <section className="mt-28">
      <SectionHeading
        eyebrow="Featured Work"
        title="Deep case studies with measurable product outcomes"
        description="Real constraints, concrete implementation choices, and metrics tied to business impact."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <RevealGroup>
          {deepCaseStudies.slice(0, 3).map((project) => {
            const topMetric = metricsByProject[project.id]?.[0];

            return (
              <ThreeDCard key={project.id} as="article" className="group p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-teal-300">{project.role}</p>
                <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

                {topMetric ? (
                  <div className="mt-4 rounded-xl border border-teal-300/25 bg-teal-300/10 p-3">
                    <p className="text-xs text-muted-foreground">Outcome</p>
                    <p className="text-sm font-semibold">{topMetric.label}: {topMetric.value}</p>
                  </div>
                ) : null}

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((item) => (
                    <span key={item} className="chip text-xs">{item}</span>
                  ))}
                </div>

                <Link
                  href="/work"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200">
                  Read case study <ArrowRight className="h-4 w-4" />
                </Link>
              </ThreeDCard>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
