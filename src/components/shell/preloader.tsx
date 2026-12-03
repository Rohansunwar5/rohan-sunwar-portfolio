"use client";

import { EASE, gsap, useGSAP } from "@/components/motion/gsap";
import { useLenis } from "@/components/motion/smooth-scroll";
import { DATA } from "@/data/resume";
import { useEffect, useRef } from "react";

/** Inline <head> script: skip the preloader before first paint on repeat visits and under reduced motion. */
export const PRELOAD_SCRIPT = `try{if(sessionStorage.getItem("preloaded")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.preloaded=""}catch(e){}`;

/** First visit per session: count 0→100, wipe up. Hidden by CSS once `html[data-preloaded]` is set. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const running = useRef(false);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  useGSAP(() => {
    const html = document.documentElement;
    if ("preloaded" in html.dataset) return;
    running.current = true;
    const n = { v: 0 };
    gsap
      .timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem("preloaded", "1");
          } catch {}
          html.dataset.preloaded = "";
          running.current = false;
          lenisRef.current?.start();
        },
      })
      .to(n, { v: 100, duration: 1, ease: "power2.inOut", onUpdate: () => void (count.current!.textContent = String(Math.round(n.v))) })
      .to(root.current, { yPercent: -100, duration: 0.5, ease: EASE.inOut });
  });

  // Lenis is created after this component's first effect, so lock scrolling when it arrives.
  useEffect(() => {
    if (running.current) lenis?.stop();
  }, [lenis]);

  return (
    <div
      ref={root}
      aria-hidden
      className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-between bg-black p-4 text-white md:p-6"
    >
      <span className="py-1.5 font-sans text-body font-medium tracking-tight">{DATA.name}</span>
      <span ref={count} className="self-end font-sans text-sans-giant font-light leading-none tabular-nums">
        0
      </span>
    </div>
  );
}
