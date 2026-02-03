import { SectionHeading } from "@/components/SectionHeading";
import { WorkExperience } from "@/components/WorkExperience";
import { Reveal } from "@/components/Reveal";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const metadata = {
  title: "Work",
  description:
    "Case studies by Masaba Ian Samuel: frontend rebuilds, UI systems, and measurable product outcomes.",
};

export default function WorkPage() {
  return (
    <div className="pt-14">
      <SectionHeading
        eyebrow="Case Studies"
        title="Real projects, real constraints, real outcomes"
        description="Three deep case studies plus focused highlights covering UI design, frontend architecture, and component systems."
      />

      <div className="mt-10">
        <WorkExperience />
      </div>

      <section className="mt-20">
        <SectionHeading
          eyebrow="Reference to Result"
          title="Design recreation proof"
          description="Live project snapshots showing how reference quality translates into production-ready interfaces."
        />
        <Reveal className="mt-6" variant="fade-up">
          <BeforeAfterSlider />
        </Reveal>
      </section>
    </div>
  );
}
