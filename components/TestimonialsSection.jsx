import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup } from "@/components/RevealGroup";
import { ThreeDCard } from "@/components/ThreeDCard";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="mt-28">
      <SectionHeading
        eyebrow="Testimonials"
        title="Trusted for speed, polish, and communication"
        description="Feedback from product and leadership teams who value reliable frontend execution."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <RevealGroup variant="blur-up">
          {testimonials.map((item) => (
            <ThreeDCard key={item.name} as="figure" className="p-6">
              <blockquote className="text-sm leading-relaxed text-foreground/90">{item.quote}</blockquote>
              <figcaption className="mt-5 border-t border-white/10 pt-4">
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.role}</p>
              </figcaption>
            </ThreeDCard>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
