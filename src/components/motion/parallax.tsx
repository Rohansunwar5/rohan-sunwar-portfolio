"use client";

import { useRef } from "react";
import { gsap, MOBILE, MOTION_OK, useGSAP } from "./gsap";

type Props = {
  to: number;
  from?: number;
  scale?: [number, number];
  fade?: boolean;
  start?: string;
  end?: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * Moves its content by yPercent `from` → `to` while its PARENT scrolls through `start`/`end`.
 * Distances halve below 768px; nothing moves under reduced motion.
 */
export function Parallax({
  to,
  from = 0,
  scale,
  fade,
  start = "top bottom",
  end = "bottom top",
  className,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const trigger = el?.parentElement;
      if (!el || !trigger) return;
      const mm = gsap.matchMedia();
      mm.add({ ok: MOTION_OK, mobile: MOBILE }, (ctx) => {
        if (!ctx.conditions?.ok) return;
        const k = ctx.conditions.mobile ? 0.5 : 1;
        gsap.fromTo(
          el,
          { yPercent: from * k, ...(scale && { scale: scale[0] }), ...(fade && { opacity: 1 }) },
          {
            yPercent: to * k,
            ...(scale && { scale: scale[1] }),
            ...(fade && { opacity: 0 }),
            ease: "none",
            scrollTrigger: { trigger, start, end, scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [to, from, start, end, fade, scale?.[0], scale?.[1]] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
