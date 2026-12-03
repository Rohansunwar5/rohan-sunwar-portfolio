"use client";

import { Media } from "@/components/media";
import { Draggable, FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { Parallax } from "@/components/motion/parallax";
import type { Asset } from "@/lib/assets";
import { useRef } from "react";

type Item = { title: string; type: string; href?: string; asset: Asset | null };

/**
 * Client sites in a native horizontal scroller; fine pointers also get drag-with-inertia.
 * Native image/link drag-and-drop is blocked so it cannot steal the drag.
 */
export function DragRow({ items }: { items: Item[] }) {
  const row = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const el = row.current!;
        el.style.scrollSnapType = "none"; // snapping fights Draggable's scrollLeft updates
        const custom = document.documentElement.classList.contains("has-cursor");
        // Drag a detached proxy and mirror it into scrollLeft. type "scrollLeft" would wrap the cards
        // in a block div, breaking the flex row and moving nodes React owns.
        const proxy = document.createElement("div");
        let start = 0;
        const sync = function (this: Draggable) {
          el.scrollLeft = start - this.x;
        };
        const [d] = Draggable.create(proxy, {
          trigger: el,
          type: "x",
          inertia: true,
          minimumMovement: 6,
          cursor: custom ? "none" : "grab",
          activeCursor: custom ? "none" : "grabbing",
          onPress(this: Draggable) {
            start = el.scrollLeft;
            gsap.set(proxy, { x: 0 });
            this.update();
            this.applyBounds({ minX: start - (el.scrollWidth - el.clientWidth), maxX: start });
          },
          onDrag: sync,
          onThrowUpdate: sync,
        });
        return () => {
          d.kill();
          el.style.scrollSnapType = "";
        };
      });
    },
    { scope: row }
  );

  return (
    <div
      ref={row}
      data-cursor="Drag"
      onDragStart={(e) => e.preventDefault()}
      // Trackpad swipes carry small vertical deltas; without this Lenis takes them and the row never moves.
      data-lenis-prevent-horizontal
      className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:thin] md:gap-6 md:scroll-px-6 md:px-6"
    >
      {items.map((it) => (
        // No href (no live site): an <a> without href is a plain, unfocusable placeholder, not a dead link.
        <a
          key={it.title}
          href={it.href}
          target={it.href && "_blank"}
          rel={it.href && "noreferrer"}
          draggable={false}
          // Chrome won't scroll a partly visible card into view on keyboard focus; do it explicitly.
          // Instant: the browser's own focus scroll cancels a smooth one.
          onFocus={(e) => {
            if (e.currentTarget.matches(":focus-visible"))
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
          }}
          className="group w-[280px] shrink-0 snap-start rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-border-highlight md:w-[360px]"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-bg-subtle">
            <Parallax from={-7.5} to={7.5} className="absolute inset-x-0 -top-[10%] h-[120%]">
              <Media asset={it.asset} alt="" sizes="360px" fallbackLabel={it.title} />
            </Parallax>
          </div>
          <p className="mt-4 font-serif text-serif-s text-fg">{it.title}</p>
          <p className="label mt-1 text-text-subtle">{it.type}</p>
        </a>
      ))}
    </div>
  );
}
