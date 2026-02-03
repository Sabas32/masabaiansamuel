"use client";

import { useMemo, useState } from "react";
import { deepCaseStudies, projectHighlights } from "@/data/projects";
import { RevealGroup } from "@/components/RevealGroup";
import { CaseStudyDialog } from "@/components/CaseStudyDialog";
import { ThreeDCard } from "@/components/ThreeDCard";
import { cn } from "@/lib/utils";

const filters = ["All", ...new Set(deepCaseStudies.map((project) => project.category))];

export function WorkExperience() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    return deepCaseStudies.filter((project) => {
      if (activeFilter === "All") return true;
      return project.category === activeFilter;
    });
  }, [activeFilter]);

  return (
    <div className="space-y-12">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={cn("chip", activeFilter === filter && "chip-active")}
                onClick={() => {
                  setActiveFilter(filter);
                }}>
                {filter}
              </button>
            ))}
          </div>

        </div>

        <div className="mt-6">
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-card/30 p-6 text-sm text-muted-foreground">
              No projects found for this category right now.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <RevealGroup>
                {filteredProjects.map((project) => (
                  <CaseStudyDialog
                    key={project.id}
                    project={project}
                    trigger={
                      <ThreeDCard as="div" className="group h-full p-6 text-left">
                        <p className="text-xs uppercase tracking-[0.2em] text-teal-300">{project.category}</p>
                        <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
                        <p className="mt-3 text-sm text-muted-foreground">{project.summary}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span key={tag} className="chip text-xs">{tag}</span>
                          ))}
                        </div>
                        <span className="mt-4 inline-flex text-sm font-semibold text-cyan-300">Open case study</span>
                      </ThreeDCard>
                    }
                  />
                ))}
              </RevealGroup>
            </div>
          )}
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-semibold">Highlights</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <RevealGroup variant="slide-right">
            {projectHighlights.map((item) => (
              <ThreeDCard key={item.id} as="article" className="p-5">
                <h4 className="text-lg font-semibold">{item.title}</h4>
                <p className="mt-3 text-sm text-muted-foreground">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="chip text-xs">{tag}</span>
                  ))}
                </div>
                <p className="mt-4 rounded-lg border border-teal-300/20 bg-teal-300/10 px-3 py-2 text-xs text-teal-800 dark:text-teal-100">
                  {item.outcome}
                </p>
              </ThreeDCard>
            ))}
          </RevealGroup>
        </div>
      </section>
    </div>
  );
}
