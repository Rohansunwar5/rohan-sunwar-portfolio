"use client";

import { Media } from "@/components/media";
import { FINE_POINTER, gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { Parallax } from "@/components/motion/parallax";
import type { Asset } from "@/lib/assets";
import { useRef, useState } from "react";

type Row = { statement: string; label: string; title: string; body: string; asset: Asset | null; index: string };

/**
 * Depth #3. A row is active on hover (fine pointers) or while its centre band is in view (touch).
 * The active row's frame wipes open and its image drifts inside it.
 */
export function DescriptionRows({ rows }: { rows: Row[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      // A negated query, not a { fine } conditions object: matchMedia skips the callback when no condition matches.
      gsap.matchMedia().add(`not all and ${FINE_POINTER}`, () => {
        root.current!.querySelectorAll("[data-row]").forEach((row, i) =>
          ScrollTrigger.create({
            trigger: row,
            start: "top 60%",
            end: "bottom 40%",
            onToggle: (self) => setActive((a) => (self.isActive ? i : a === i ? null : a)),
          })
        );
      });
    },
    { scope: root }
  );

  const hover = (i: number | null) => () => {
    if (matchMedia(FINE_POINTER).matches) setActive(i);
  };

  return (
    <div ref={root}>
      {rows.map((r, i) => (
        <article
          key={r.index}
          data-row
          data-active={active === i || undefined}
          onMouseEnter={hover(i)}
          onMouseLeave={hover(null)}
          className="group grid grid-cols-12 gap-x-4 border-t border-border-subtle py-8 md:gap-x-6 md:py-10"
        >
          <h3 className="col-span-12 font-serif text-display-m text-text-subtle transition-colors duration-300 group-data-[active]:text-fg md:col-span-5">
            {r.statement}
          </h3>
          <div className="col-span-12 mt-6 md:col-span-3 md:col-start-7 md:mt-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] transition-[clip-path] duration-[600ms] ease-out-expo [clip-path:inset(0_0_100%_0)] group-data-[active]:[clip-path:inset(0)] motion-reduce:transition-none">
              <Parallax from={-7.5} to={7.5} className="absolute inset-x-0 -top-[10%] h-[120%]">
                <Media asset={r.asset} alt="" sizes="(min-width: 768px) 25vw, 100vw" fallbackLabel={r.index} />
              </Parallax>
            </div>
          </div>
          <div className="col-span-12 mt-6 md:col-span-3 md:col-start-10 md:mt-0">
            <p className="label text-fg">{r.label}</p>
            <p className="mt-2 text-small text-fg">{r.title}</p>
            <p className="mt-3 text-small text-text-regular">{r.body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
