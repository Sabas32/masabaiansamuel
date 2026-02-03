import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Contact Masaba Ian Samuel for frontend leadership, design-to-code reconstruction, and UI engineering support.",
};

export default function ContactPage() {
  return (
    <div className="pt-14">
      <SectionHeading
        eyebrow="Contact"
        title="Let's discuss your next interface"
        description="Send your project details directly and I will get back with a clear plan and next steps."
      />

      <div className="mt-8">
        <ContactForm />
      </div>
    </div>
  );
}
