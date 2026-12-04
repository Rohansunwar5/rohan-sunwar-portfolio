"use client";

import { EASE, gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { usePathname } from "next/navigation";
import { useRef } from "react";

// Module-level: survives the remount on each navigation, so the very first load never wipes.
let lastPath: string | null = null;

/** Entry-only page transition: a bg-coloured panel wipes up off the new page. */
export default function Template({ children }: { children: React.ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // Per instance, so React's dev double-effect replays the wipe instead of skipping it.
  const from = useRef<string | null | undefined>(undefined);

  useGSAP(() => {
    if (from.current === undefined) {
      from.current = lastPath;
      lastPath = pathname;
    }
    if (from.current === null || from.current === pathname || !matchMedia(MOTION_OK).matches) return;
    gsap.fromTo(
      overlay.current,
      { yPercent: 0, display: "block" },
      { yPercent: -100, duration: 0.8, ease: EASE.inOut, onComplete: () => void gsap.set(overlay.current, { display: "none" }) }
    );
  });

  return (
    <>
      <div ref={overlay} aria-hidden className="pointer-events-none fixed inset-0 z-[80] hidden bg-black" />
      {children}
    </>
  );
}
