import { HomeHero } from "@/components/HomeHero";
import { WhatIDoSection } from "@/components/WhatIDoSection";
import { FeaturedCaseStudies } from "@/components/FeaturedCaseStudies";
import { TechStackSection } from "@/components/TechStackSection";
import { CredibilityStrip } from "@/components/CredibilityStrip";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const metadata = {
  title: "Home",
  description:
    "Masaba Ian Samuel - COO and Head Frontend Developer building premium UI experiences, design recreations, and scalable frontend systems.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhatIDoSection />
      <FeaturedCaseStudies />

      <section className="mt-28">
        <SectionHeading
          eyebrow="Design-to-Code"
          title="I can create what I see - then improve it"
          description="Reference matching is step one. I also optimize hierarchy, responsiveness, and interaction quality for production use."
        />
        <Reveal className="mt-7" variant="scale-in">
          <BeforeAfterSlider />
        </Reveal>
      </section>

      <TechStackSection />
      <CredibilityStrip />
      <TestimonialsSection />
    </>
  );
}
