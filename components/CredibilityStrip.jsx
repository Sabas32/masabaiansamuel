import { Reveal } from "@/components/Reveal";
import { TakKinshipWordmark } from "@/components/icons/CompanyMarks";

const clients = ["Tak Kinship", "Telxul", "Projector23", "St. Teresa Education Centre"];

export function CredibilityStrip() {
  return (
    <section className="mt-24">
      <Reveal className="rounded-2xl border border-white/10 bg-card/30 p-6" variant="fade-in">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Clients / Collaborations</p>
        <div className="mt-4 grid gap-4 md:grid-cols-4 md:items-center">
          <div className="rounded-xl border border-white/10 bg-background/70 p-3 md:col-span-1">
            <TakKinshipWordmark className="h-10 w-full text-foreground" />
          </div>
          {clients.slice(1).map((name) => (
            <div key={name} className="grid h-16 place-items-center rounded-xl border border-white/10 bg-background/70 text-sm text-muted-foreground">
              {name}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
