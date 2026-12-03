"use client";

import { Media } from "@/components/media";
import { EASE, FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import type { Asset } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";

type Item = { slug: string; index: string; title: string; type: string; year: string; href?: string; asset: Asset | null };

/** Table-like project list. On fine pointers a floating preview follows the cursor over the rows. */
export function WorkList({ items }: { items: Item[] }) {
  const root = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  // Previews mount on first hover, so first paint doesn't fetch every screenshot (touch never shows them).
  const [seen, setSeen] = useState<string[]>([]);
  const enabled = useRef(false);

  const { contextSafe } = useGSAP(
    () => {
      gsap.matchMedia().add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const el = float.current!;
        gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.9 });
        const x = gsap.quickTo(el, "x", { duration: 0.6, ease: EASE.out });
        const y = gsap.quickTo(el, "y", { duration: 0.6, ease: EASE.out });
        const move = (e: PointerEvent) => {
          x(e.clientX);
          y(e.clientY);
        };
        const list = root.current!;
        list.addEventListener("pointermove", move);
        enabled.current = true;
        return () => {
          enabled.current = false;
          list.removeEventListener("pointermove", move);
        };
      });
    },
    { scope: root }
  );

  const show = contextSafe((slug: string, i: number, e: React.MouseEvent) => {
    if (!enabled.current) return;
    const el = float.current!;
    if (!active) gsap.set(el, { x: e.clientX, y: e.clientY }); // appear at the pointer, not at the last spot
    setActive(slug);
    setSeen((s) => (s.includes(slug) ? s : [...s, slug]));
    gsap.to(el, { autoAlpha: 1, scale: 1, rotation: i % 2 ? 3 : -3, duration: 0.6, ease: EASE.out });
  });
  const hide = contextSafe(() => {
    if (!enabled.current) return;
    setActive(null);
    gsap.to(float.current, { autoAlpha: 0, scale: 0.9, rotation: 0, duration: 0.4, ease: EASE.out });
  });

  return (
    <div ref={root} onMouseLeave={hide}>
      <ul>
        {items.map((it, i) => {
          const external = it.href?.startsWith("http");
          return (
            <li key={it.slug} className="border-t border-border-subtle last:border-b">
              {/* No href (no live site): an <a> without href is a plain placeholder that keeps the anchor id. */}
              <a
                id={`project-${it.slug}`}
                href={it.href}
                data-cursor={it.href && "View"}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                onMouseEnter={(e) => show(it.slug, i, e)}
                className="group grid scroll-mt-24 grid-cols-12 items-baseline gap-x-4 py-6 md:gap-x-6 md:py-8"
              >
                <span className="label col-span-2 text-text-subtle md:col-span-1">{it.index}</span>
                <span className="col-span-9 font-serif text-display-m text-fg transition-colors duration-300 group-hover:text-bg-highlight md:col-span-6">
                  {it.title}
                </span>
                {it.href && (
                  <span className="label col-span-1 justify-self-end text-text-subtle transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg md:order-last">
                    {external ? "↗" : "→"}
                  </span>
                )}
                <span className="label col-span-10 col-start-3 mt-2 text-text-subtle md:col-span-3 md:col-start-auto md:mt-0">
                  {it.type}
                </span>
                <span className="label col-span-10 col-start-3 text-text-subtle md:col-span-1 md:col-start-auto">{it.year}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div
        ref={float}
        aria-hidden
        className="pointer-events-none invisible fixed left-0 top-0 z-40 h-[240px] w-[320px] overflow-hidden rounded-[8px] opacity-0"
      >
        {items.map(
          (it) =>
            it.asset &&
            seen.includes(it.slug) && (
              <div key={it.slug} className={cn("absolute inset-0", active === it.slug ? "opacity-100" : "opacity-0")}>
                <Media asset={it.asset} alt="" sizes="320px" />
              </div>
            )
        )}
      </div>
    </div>
  );
}
