import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { RevealGroup } from "@/components/RevealGroup";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { techIconMap } from "@/components/icons/TechIcons";
import { ThreeDCard } from "@/components/ThreeDCard";

const techItems = [
  {
    name: "JavaScript",
    use: "Interactive logic, data shaping, and robust frontend behavior.",
  },
  { name: "React", use: "Composable UI architecture for product-scale interfaces." },
  { name: "Next.js", use: "SEO-first routing and high-performance frontend delivery." },
  { name: "Tailwind", use: "Tokenized styling for polished, maintainable components." },
  { name: "HTML5", use: "Semantic markup and strong accessibility structure." },
  { name: "CSS3", use: "Precise layouts, transitions, and responsive visual systems." },
  { name: "shadcn/ui", use: "Accessible primitives tuned to brand and interaction quality." },
  { name: "Flutter", use: "Cross-platform interface alignment for hybrid product teams." },
  { name: "Git", use: "Reliable collaboration, release control, and clean review history." },
];

const specialties = [
  "Design recreation",
  "Component systems",
  "Responsive + accessibility",
  "Performance polish",
];

export function TechStackSection() {
  return (
    <section className="mt-28">
      <SectionHeading
        eyebrow="Tech I Ship With"
        title="Production frontend stack with design-level craft"
        description="I combine fast delivery with polished detail: from reference matching to scalable component systems."
      />

      <Reveal className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-card/30 p-4" variant="fade-in">
        <div className="marquee-row flex gap-3">
          {[...techItems, ...techItems].map((item, index) => {
            const Icon = techIconMap[item.name];
            if (!Icon) return null;

            return (
              <div key={`${item.name}-${index}`} className="marquee-item inline-flex items-center gap-3 rounded-full border border-white/15 bg-background/60 px-4 py-2">
                <Icon />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
            );
          })}
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RevealGroup>
          {techItems.map((item) => {
            const Icon = techIconMap[item.name];

            return (
              <ThreeDCard key={item.name} as="article" className="group p-5">
                <div className="flex items-center gap-3">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="inline-flex">
                        {Icon ? <Icon className="group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_20px_rgba(34,211,238,0.25)]" /> : null}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent side="top">{item.name}</TooltipContent>
                  </Tooltip>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{item.use}</p>
              </ThreeDCard>
            );
          })}
        </RevealGroup>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {specialties.map((specialty) => (
          <span key={specialty} className="chip chip-active floating-chip">
            {specialty}
          </span>
        ))}
      </div>
    </section>
  );
}
