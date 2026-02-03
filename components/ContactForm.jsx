"use client";

import { useState } from "react";
import { Mail, Send, Linkedin, Github } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ThreeDCard } from "@/components/ThreeDCard";
import { trackEvent } from "@/lib/analytics";

const initialValues = { name: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim()) nextErrors.name = "Name is required.";
    if (!values.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (values.message.trim().length < 6) {
      nextErrors.message = "Please add a bit more detail (at least 6 characters).";
    }

    return nextErrors;
  };

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");

    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const payload = {
      name: values.name,
      email: values.email,
      message: values.message,
      _subject: "Portfolio Inquiry - Masaba Ian Samuel",
      _template: "table",
      _captcha: "false",
      _honey: "",
    };

    try {
      const response = await fetch("https://formsubmit.co/ajax/masabaian332@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data?.message || "Submit failed.");
      }
    } catch {
      setSubmitError("Submit failed. Please try again in a few moments.");
      setIsSubmitting(false);
      toast.error("Submit failed.");
      return;
    }

    trackEvent("Contact submit", { name: values.name, email: values.email });
    toast.success("Message sent. I'll respond shortly.");
    setValues(initialValues);
    setIsSubmitting(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
      <ThreeDCard as="form" tilt="minimal" onSubmit={handleSubmit} noValidate className="p-6">
        <h2 className="text-2xl font-semibold">Start a conversation</h2>
        <p className="mt-2 text-sm text-muted-foreground">Tell me what you are building, what you need improved, and your timeline.</p>

        <div className="mt-6 grid gap-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium">Name</label>
            <Input
              id="name"
              value={values.name}
              onChange={(event) => handleChange("name", event.target.value)}
              placeholder="Your full name"
              className="mt-1 bg-background/70"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? <p className="mt-1 text-xs text-rose-300">{errors.name}</p> : null}
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <Input
              id="email"
              type="email"
              value={values.email}
              onChange={(event) => handleChange("email", event.target.value)}
              placeholder="you@company.com"
              className="mt-1 bg-background/70"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? <p className="mt-1 text-xs text-rose-300">{errors.email}</p> : null}
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <Textarea
              id="message"
              value={values.message}
              onChange={(event) => handleChange("message", event.target.value)}
              placeholder="Project context, references, and goals..."
              className="mt-1 min-h-36 bg-background/70"
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? <p className="mt-1 text-xs text-rose-300">{errors.message}</p> : null}
          </div>
        </div>

        {submitError ? (
          <div className="mt-4 rounded-lg border border-rose-400/40 bg-rose-500/10 p-3 text-xs text-rose-100">
            {submitError}
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="submit" className="button-premium" disabled={isSubmitting}>
            <Send className="mr-1 h-4 w-4" />
            {isSubmitting ? "Sending..." : "Send message"}
          </Button>
        </div>
      </ThreeDCard>

      <aside className="space-y-4">
        <ThreeDCard as="article" className="p-5">
          <h3 className="text-lg font-semibold">Book a call</h3>
          <p className="mt-2 text-sm text-muted-foreground">Best for design-to-code rebuilds, frontend leadership support, and quick audits.</p>
          <a
            href="https://cal.com/masaba-ian-samuel"
            target="_blank"
            rel="noreferrer"
            className="button-premium mt-4 inline-flex w-full justify-center">
            Book a call
          </a>
        </ThreeDCard>

        <ThreeDCard as="article" className="p-5">
          <h3 className="text-lg font-semibold">Elsewhere</h3>
          <div className="mt-4 space-y-2 text-sm">
            <a href="https://www.takkinship.com/" target="_blank" rel="noreferrer" className="contact-link">
              <Mail className="h-4 w-4" /> Tak Kinship
            </a>
            <a href="https://www.linkedin.com/in/masaba-ian-0b6050259/" target="_blank" rel="noreferrer" className="contact-link">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href="https://github.com/Sabas32" target="_blank" rel="noreferrer" className="contact-link">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </ThreeDCard>
      </aside>
    </div>
  );
}
