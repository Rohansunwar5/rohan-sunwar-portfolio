"use client";

import { useRef } from "react";
import { DUR, EASE, gsap, MOTION_OK, SplitText, STAGGER, useGSAP } from "./gsap";

/** `introDelay`: reveal on page load (after the first-visit preloader) plus this many seconds, instead of on scroll. */
type Props = { as?: React.ElementType; className?: string; introDelay?: number; children: string };

/** Lines slide up out of masks once, on enter. The text is server-rendered; JS only adds the start state. */
export function MaskText({ as: Tag = "p", className, introDelay, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let revealed = false; // autoSplit re-splits on resize/font load; don't replay a finished reveal
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          // "auto" would name the element by aria-label and hide the lines: p/span may not be named, so AT reads nothing.
          aria: "none",
          onSplit: (self) => {
            if (revealed) return;
            return gsap.from(self.lines, {
              yPercent: 100,
              duration: DUR.reveal,
              ease: EASE.out,
              stagger: STAGGER,
              ...(introDelay === undefined
                ? { scrollTrigger: { trigger: el, start: "top 85%", once: true } }
                : { delay: ("preloaded" in document.documentElement.dataset ? 0.1 : 1.3) + introDelay }),
              onComplete: () => {
                revealed = true;
              },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [children, introDelay] }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
