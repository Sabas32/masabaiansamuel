import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { RevealGroup } from "@/components/RevealGroup";
import { TimelineSection } from "@/components/TimelineSection";
import { ThreeDCard } from "@/components/ThreeDCard";

const values = ["Clarity", "Speed", "Polish", "Usability", "Scalability"];
const workflow = [
  "Reference",
  "Layout",
  "Components",
  "Polish",
  "Responsiveness",
  "QA",
];

export const metadata = {
  title: "About",
  description:
    "About Masaba Ian Samuel - COO at Tak Kinship and frontend leader focused on premium product interfaces and delivery systems.",
};

export default function AboutPage() {
  return (
    <div className="pt-14">
      <SectionHeading
        eyebrow="About"
        title="Operator mindset. Designer precision. Frontend execution."
        description="As COO at Tak Kinship and Head Frontend Developer, I lead both delivery operations and frontend quality. I work where business goals, design craft, and engineering constraints meet."
      />

      <Reveal className="mt-7" variant="blur-up">
        <ThreeDCard className="p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            My positioning is simple: I can create what I see. Give me a reference and I can rebuild it pixel-perfect. Then I improve the experience through hierarchy, component consistency, performance tuning, and accessibility checks so the product is not just accurate, but better.
          </p>
        </ThreeDCard>
      </Reveal>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Timeline</h2>
        <TimelineSection />
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Values</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <RevealGroup variant="scale-in">
            {values.map((value) => (
              <ThreeDCard key={value} className="p-4 text-center text-sm font-semibold">
                {value}
              </ThreeDCard>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Workflow</h2>
        <p className="mt-2 text-sm text-muted-foreground">Reference &rarr; layout &rarr; components &rarr; polish &rarr; responsiveness &rarr; QA</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <RevealGroup>
            {workflow.map((step, index) => (
              <ThreeDCard key={step} as="article" className="flex items-center gap-3 p-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-teal-300/40 bg-teal-300/10 text-xs font-semibold text-teal-800 dark:text-teal-100">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold">{step}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Execution checkpoint with clear acceptance criteria.</p>
                </div>
                <CheckCircle2 className="ml-auto h-4 w-4 text-teal-300" />
              </ThreeDCard>
            ))}
          </RevealGroup>
        </div>
      </section>
    </div>
  );
}
