"use client";

import { Media } from "@/components/media";
import { MaskText } from "@/components/motion/mask-text";
import { Parallax } from "@/components/motion/parallax";
import { Pill } from "@/components/pill";
import type { Asset } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { useState } from "react";

type HeroProject = { slug: string; title: string; asset: Asset | null };

const GLOW =
  "radial-gradient(60% 50% at 60% 40%, rgb(88 77 255 / .45), transparent 70%), radial-gradient(circle at 50% 50%, #100037, #000 70%)";

/** Depth #1: glow (slow), visual (mid, scales down), headline (fast, fades). Pills and intro stay put. */
export function Hero({
  heroAsset,
  projects,
  headline,
  intro,
}: {
  heroAsset: Asset | null;
  projects: HeroProject[];
  headline: readonly [string, string];
  intro: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  // Previews mount on first hover/focus, so first paint doesn't fetch every screenshot (touch rarely needs one).
  const [seen, setSeen] = useState<string[]>([]);
  const show = (slug: string) => {
    setActive(slug);
    setSeen((s) => (s.includes(slug) ? s : [...s, slug]));
  };

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-bg">
      <Parallax to={10} start="top top" className="absolute inset-0">
        <div className="absolute inset-0" style={{ background: GLOW }} />
      </Parallax>

      {/* Screen blend lets the glow show through the visual's dark areas, so the two layers read apart.
          It sits on the layer itself: a transformed layer would isolate a blend set on the image inside it. */}
      {heroAsset && (
        <Parallax to={25} scale={[1, 0.92]} start="top top" className="absolute -inset-x-[5%] inset-y-0 mix-blend-screen">
          <Media asset={heroAsset} alt="" sizes="100vw" priority />
        </Parallax>
      )}
      <Parallax to={25} scale={[1, 0.92]} start="top top" className="absolute -inset-x-[5%] inset-y-0">
        {projects.map(
          (p) =>
            p.asset &&
            seen.includes(p.slug) && (
              <div
                key={p.slug}
                className={cn(
                  "absolute inset-0 transition-opacity duration-[600ms] ease-out-expo",
                  active === p.slug ? "opacity-100" : "opacity-0"
                )}
              >
                <Media asset={p.asset} alt="" sizes="100vw" />
                {/* Keeps the headline and the difference-blended header legible over light screenshots. */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/50" />
              </div>
            )
        )}
      </Parallax>

      {/* Softens the edge the drifting layers leave at the bottom of the section. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative grid min-h-[100svh] grid-cols-12 grid-rows-[auto_1fr_auto] gap-x-4 px-4 pb-10 pt-24 md:gap-x-6 md:px-6 md:pb-14">
        <p className="col-span-12 max-w-[28ch] text-small text-text-regular md:col-span-4 md:col-start-9 md:justify-self-end">
          {intro}
        </p>

        <ul className="col-span-12 flex flex-col items-start gap-1.5 self-center py-10 md:col-span-3" aria-label="Projects">
          {projects.map((p, i) => (
            <li
              key={p.slug}
              className={cn(i >= 4 && "max-md:hidden")}
              onMouseEnter={() => show(p.slug)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => show(p.slug)}
              onBlur={() => setActive(null)}
            >
              <Pill href={`#project-${p.slug}`} size={24}>
                {p.title}
              </Pill>
            </li>
          ))}
          <li>
            <Pill href="#work" size={24} variant="outline">
              All work
            </Pill>
          </li>
        </ul>

        <Parallax to={45} fade start="top top" className="col-span-12 self-end">
          <h1 className="font-serif text-display-xl text-fg">
            <MaskText as="span" className="block" introDelay={0}>
              {headline[0]}
            </MaskText>
            <MaskText as="span" className="block md:pl-[calc(2/12*100%)]" introDelay={0.1}>
              {headline[1]}
            </MaskText>
          </h1>
        </Parallax>
      </div>
    </section>
  );
}
