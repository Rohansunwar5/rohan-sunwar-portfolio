import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Cursor } from "@/components/shell/cursor";
import { PRELOAD_SCRIPT, Preloader } from "@/components/shell/preloader";
import { SiteFooter } from "@/components/shell/site-footer";
import { SiteHeader } from "@/components/shell/site-header";
import { DATA } from "@/data/resume";
import { resolveAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import fs from "node:fs";
import path from "node:path";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", axes: ["opsz"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const resumeHref = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf")) ? "/resume.pdf" : undefined;
  const projects = DATA.projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    href: `/#project-${p.slug}`,
    asset: resolveAsset(`projects/${p.slug}`),
  }));

  return (
    // suppressHydrationWarning: the head script may set data-preloaded before React hydrates.
    <html lang="en" className={cn(serif.variable, sans.variable, mono.variable)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRELOAD_SCRIPT }} />
        <noscript>
          <style>{".preloader{display:none}"}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-bg font-sans text-body text-text-regular antialiased">
        <Cursor />
        <SmoothScroll>
          <Preloader />
          <SiteHeader projects={projects} resumeHref={resumeHref} />
          <main className="relative z-10 bg-bg">{children}</main>
          <SiteFooter resumeHref={resumeHref} />
        </SmoothScroll>
      </body>
    </html>
  );
}
