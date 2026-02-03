import { Sora, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { ReactiveBackground } from "@/components/ReactiveBackground";
import { Preloader } from "@/components/Preloader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import "@/styles/globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata = {
  metadataBase: new URL("https://www.takkinship.com"),
  title: {
    default: "Masaba Ian Samuel | COO & Head Frontend Developer",
    template: "%s | Masaba Ian Samuel",
  },
  description:
    "Premium frontend portfolio of Masaba Ian Samuel - COO and Head Frontend Developer at Tak Kinship. UI design, design-to-code reconstruction, and scalable frontend execution.",
  openGraph: {
    title: "Masaba Ian Samuel Portfolio",
    description:
      "UI designer + frontend developer who can recreate references and improve them with production-level polish.",
    images: ["/og-template.svg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Masaba Ian Samuel Portfolio",
    description: "COO + Head Frontend Developer at Tak Kinship.",
    images: ["/og-template.svg"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: ["/icon.svg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sora.variable} ${spaceGrotesk.variable} bg-background text-foreground antialiased`}>
        <ThemeProvider>
          <Preloader />
          <ReactiveBackground />
          <div className="app-noise" aria-hidden="true" />
          <div className="app-shell relative z-10">
            <Navbar />
            <main className="mx-auto w-full max-w-6xl px-5 pb-12 md:px-8">{children}</main>
            <FooterCTA />
          </div>
          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
