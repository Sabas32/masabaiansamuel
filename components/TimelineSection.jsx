import { timeline } from "@/data/timeline";
import { RevealGroup } from "@/components/RevealGroup";

export function TimelineSection() {
  return (
    <section className="mt-12">
      <div className="relative ml-2 border-l border-white/20 pl-8">
        <RevealGroup>
          {timeline.map((item) => (
            <article key={item.year} className="timeline-item relative mb-8 last:mb-0">
              <span className="timeline-dot absolute -left-[2.15rem] top-1.5 h-4 w-4 rounded-full border border-teal-300/40 bg-teal-300/25" />
              <p className="text-xs uppercase tracking-[0.2em] text-teal-300">{item.year}</p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
