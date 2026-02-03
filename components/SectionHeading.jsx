import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, description, className }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-base text-muted-foreground md:text-lg">{description}</p> : null}
    </div>
  );
}
