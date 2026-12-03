"use client";

import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { useRef } from "react";

/** Giant sans line looping sideways; scroll velocity speeds it up, and scrolling up reverses it. */
export function LargeTicker({ text }: { text: string }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const loop = gsap.to(track.current, { xPercent: -50, ease: "none", duration: 30, repeat: -1 });
        loop.totalTime(loop.duration() * 1000); // start deep into the repeats so reversing never hits time 0
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const dir = self.direction;
            loop.timeScale(gsap.utils.clamp(-6, 6, self.getVelocity() / 250) || dir);
            gsap.to(loop, { timeScale: dir, duration: 0.6, ease: "power1.out", overwrite: true });
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="overflow-hidden py-[140px] md:py-[180px]">
      <p className="sr-only">{text}</p>
      {/* Two copies: moving the track by -50% lands copy two exactly where copy one started. */}
      <div ref={track} aria-hidden className="flex w-max whitespace-pre font-sans text-sans-giant leading-none text-fg">
        <span>{text}</span>
        <span>{text}</span>
      </div>
    </section>
  );
}
