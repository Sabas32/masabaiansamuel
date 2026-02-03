import { cn } from "@/lib/utils";

function IconWrap({ children, className }) {
  return (
    <div
      className={cn(
        "grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-foreground transition-transform duration-300",
        className
      )}>
      {children}
    </div>
  );
}

export function JavaScriptLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 48 48" className="h-7 w-7" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="4" fill="#f7df1e" />
        <path d="M19 33.5c.8 1.4 1.9 2.5 3.9 2.5 1.6 0 2.7-.8 2.7-2 0-1.4-1.1-1.9-3-2.7l-1-.4c-2.8-1.2-4.7-2.7-4.7-5.8 0-2.9 2.2-5.1 5.7-5.1 2.5 0 4.3.9 5.6 3.2l-3 1.9c-.7-1.2-1.4-1.7-2.6-1.7-1.2 0-1.9.7-1.9 1.7 0 1.2.7 1.6 2.4 2.4l1 .4c3.4 1.4 5.3 2.9 5.3 6.2 0 3.6-2.8 5.5-6.6 5.5-3.7 0-6.1-1.8-7.2-4.1z" fill="#111" />
      </svg>
    </IconWrap>
  );
}

export function ReactLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <circle cx="32" cy="32" r="4" fill="#61dafb" />
        <g fill="none" stroke="#61dafb" strokeWidth="3">
          <ellipse cx="32" cy="32" rx="23" ry="9" />
          <ellipse cx="32" cy="32" rx="23" ry="9" transform="rotate(60 32 32)" />
          <ellipse cx="32" cy="32" rx="23" ry="9" transform="rotate(120 32 32)" />
        </g>
      </svg>
    </IconWrap>
  );
}

export function NextLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="currentColor" />
        <path d="M24 20v24h4V28.4l12 15.6h3V20h-4v15.6L27 20z" fill="#fff" />
      </svg>
    </IconWrap>
  );
}

export function TailwindLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <path
          d="M18 26c2.7-8 8-12 16-12 12 0 13.5 9 19 11-2.7 8-8 12-16 12-12 0-13.5-9-19-11zm-7 13c2.7-8 8-12 16-12 12 0 13.5 9 19 11-2.7 8-8 12-16 12-12 0-13.5-9-19-11z"
          fill="#38bdf8"
        />
      </svg>
    </IconWrap>
  );
}

export function HTMLLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <path d="M10 8h44l-4 45-18 5-18-5z" fill="#e44d26" />
        <path d="M32 54l14-4 3-38H32z" fill="#f16529" />
        <path d="M22 20h21l-.6 7H23zM24 33h18l-1 12-9 3-9-3-.5-6h6l.2 2 3.3 1 3.3-1 .3-4H24z" fill="#fff" />
      </svg>
    </IconWrap>
  );
}

export function CSSLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <path d="M10 8h44l-4 45-18 5-18-5z" fill="#1572b6" />
        <path d="M32 54l14-4 3-38H32z" fill="#33a9dc" />
        <path d="M22 20h21l-.6 7H29l.3 4h13l-1 14-9 3-9-3-.5-6h6l.2 2 3.3 1 3.3-1 .3-4H23z" fill="#fff" />
      </svg>
    </IconWrap>
  );
}

export function ShadcnLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="12" fill="currentColor" />
        <path d="M20 32h24M32 20v24" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </IconWrap>
  );
}

export function FlutterLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <path d="M14 40L36 18h13L27 40z" fill="#47c5fb" />
        <path d="M27 40l10-10h12L38 40l11 12H37z" fill="#00569e" />
        <path d="M27 40l11 12H26L14 40z" fill="#00b5f8" />
      </svg>
    </IconWrap>
  );
}

export function GitLogo({ className }) {
  return (
    <IconWrap className={className}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
        <rect x="12" y="12" width="40" height="40" rx="6" transform="rotate(45 32 32)" fill="#f05133" />
        <circle cx="24" cy="24" r="4" fill="#fff" />
        <circle cx="40" cy="40" r="4" fill="#fff" />
        <circle cx="24" cy="40" r="4" fill="#fff" />
        <path d="M24 24v16m0 0h16" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </IconWrap>
  );
}

export const techIconMap = {
  JavaScript: JavaScriptLogo,
  React: ReactLogo,
  "Next.js": NextLogo,
  Tailwind: TailwindLogo,
  HTML5: HTMLLogo,
  CSS3: CSSLogo,
  "shadcn/ui": ShadcnLogo,
  Flutter: FlutterLogo,
  Git: GitLogo,
};
