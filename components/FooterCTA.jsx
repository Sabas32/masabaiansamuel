import Link from "next/link";

export function FooterCTA() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-[linear-gradient(180deg,transparent,rgba(7,20,31,0.5))]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center md:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-teal-300">Ready to Collaborate</p>
          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Let&apos;s build something clean and fast.</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="button-premium">
            Contact
          </Link>
          <a
            href="https://cal.com/masaba-ian-samuel"
            target="_blank"
            rel="noreferrer"
            className="button-ghost-premium">
            Book a call
          </a>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-white/10 px-5 py-4 text-xs text-muted-foreground md:px-8">
        <span>Masaba Ian Samuel</span>
        <span>Tak Kinship, Frontend + UI Leadership</span>
      </div>
    </footer>
  );
}
