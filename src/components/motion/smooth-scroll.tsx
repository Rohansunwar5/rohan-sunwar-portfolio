"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createContext, useContext, useEffect, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "./gsap";

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

/** Wheel-only smooth scroll (touch stays native), driven by GSAP's ticker. Off under reduced motion. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (!matchMedia(MOTION_OK).matches) return;
    // stopInertiaOnNavigate: a link to another page kills the glide, so the new page starts at the top.
    const instance = new Lenis({ smoothWheel: true, syncTouch: false, anchors: true, stopInertiaOnNavigate: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
