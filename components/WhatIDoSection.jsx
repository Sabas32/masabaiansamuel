import { Palette, Code2, ScanSearch } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup } from "@/components/RevealGroup";
import { ThreeDCard } from "@/components/ThreeDCard";

const items = [
  {
    title: "UI Design",
    text: "Convert product goals into clear, premium interfaces with practical UX hierarchy.",
    icon: Palette,
  },
  {
    title: "Frontend Engineering",
    text: "Build fast, scalable interfaces in React and Next.js with polished interaction states.",
    icon: Code2,
  },
  {
    title: "Design-to-Code Reconstruction",
    text: "Give me a reference and I will rebuild it pixel-perfect, then improve usability where it matters.",
    icon: ScanSearch,
  },
];

export function WhatIDoSection() {
  return (
    <section className="mt-24">
      <SectionHeading
        eyebrow="What I Do"
        title="Design precision + engineering execution"
        description="I bridge UI craftsmanship and production frontend leadership to ship faster with less rework."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <RevealGroup>
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <ThreeDCard key={item.title} as="article" className="p-6">
                <div className="inline-flex rounded-xl border border-white/15 bg-white/5 p-2.5 text-teal-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{item.text}</p>
              </ThreeDCard>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
