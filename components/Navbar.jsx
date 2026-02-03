"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="group inline-flex flex-col" onClick={() => setOpen(false)}>
          <span className="text-sm font-semibold tracking-wide">Masaba Ian Samuel</span>
          <span className="text-xs text-muted-foreground">COO + Head Frontend + UI/Design</span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn("nav-link", isActive && "nav-link-active")}
                aria-current={isActive ? "page" : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <a
            href="/Masaba-Ian-Samuel-CV.pdf"
            className="button-premium"
            onClick={() => trackEvent("Download CV")}
            download>
            Download CV
          </a>
          <a
            href="https://cal.com/masaba-ian-samuel"
            target="_blank"
            rel="noreferrer"
            className="button-ghost-premium">
            Book a call
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm transition",
                    isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                  )}>
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <ThemeToggle />
            <a
              href="/Masaba-Ian-Samuel-CV.pdf"
              className="button-premium"
              onClick={() => trackEvent("Download CV")}
              download>
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
