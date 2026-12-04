import { Marquee } from "@/components/marquee";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SiteFooter } from "@/components/shell/site-footer";
import { SiteHeader } from "@/components/shell/site-header";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Archivo, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import fs from "node:fs";
import path from "node:path";
import "./globals.css";

const display = Archivo({ subsets: ["latin"], variable: "--font-display", axes: ["wdth"], style: ["normal", "italic"] });
const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans", axes: ["opsz"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
};

const NEWS = ["Open to product management roles", `Based in ${DATA.location}`, "2+ years shipping platforms", "Let's talk"];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const resumeHref = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf")) ? "/resume.pdf" : undefined;
  const cta = resumeHref ? { label: "Resume", href: resumeHref } : { label: "Say hi", href: `mailto:${DATA.email}` };

  return (
    <html lang="en" className={cn(display.variable, sans.variable, mono.variable)}>
      <body className="min-h-screen bg-black font-sans text-black antialiased">
        <SmoothScroll>
          <Marquee gap="gap-8 pr-8" className="label h-7 bg-lilac [--marquee:50s]">
            {NEWS.map((t) => (
              <span key={t} className="shrink-0">
                {t}.
              </span>
            ))}
          </Marquee>
          <SiteHeader cta={cta} />
          <main className="flex flex-col gap-2 px-2 pt-2">{children}</main>
          <SiteFooter resumeHref={resumeHref} />
        </SmoothScroll>
      </body>
    </html>
  );
}
