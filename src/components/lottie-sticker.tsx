"use client";

import { cn } from "@/lib/utils";
import type { AnimationItem } from "lottie-web";
import { useEffect, useRef } from "react";

const IDLE: [number, number] = [0, 180];
const HOVER: [number, number] = [180, 240];

/**
 * A sticker played from public/lottie/<name>.json (built by scripts/lottie-stickers.mjs): an idle loop, a pop on hover
 * or click, and a springy lean toward the cursor. Holds one still frame under reduced motion. Decorative.
 * The box is the old <Sticker> size; the Lottie canvas spills past it to leave room for the pop and the sparkles.
 */
export function LottieSticker({ name, phase = 0, className }: { name: string; phase?: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    const mount = stage.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let anim: AnimationItem | undefined;
    let dead = false;

    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (dead) return;
      const a = (anim = lottie.loadAnimation({ container: mount, renderer: "svg", loop: true, autoplay: false, path: `/lottie/${name}.json` }));
      a.addEventListener("DOMLoaded", () => {
        mount.style.opacity = "1";
        if (still) return a.goToAndStop(0, true);
        a.playSegments(IDLE, true);
        a.goToAndPlay(phase, true);
      });
      a.addEventListener("complete", () => {
        a.loop = true;
        a.playSegments(IDLE, true);
      });
    });
    if (still) return () => ((dead = true), anim?.destroy());

    const pop = () => {
      if (!anim) return;
      anim.loop = false;
      anim.playSegments(HOVER, true); // restarts even mid-pop
    };

    // Spring toward the cursor: x and y in px, then a tilt in degrees from the horizontal pull.
    const p = [0, 0, 0], v = [0, 0, 0], goal = [0, 0, 0];
    let raf = 0;
    const tick = () => {
      let moving = false;
      for (let i = 0; i < 3; i++) {
        v[i] = (v[i] + (goal[i] - p[i]) * 0.08) * 0.82;
        p[i] += v[i];
        moving ||= Math.abs(v[i]) + Math.abs(goal[i] - p[i]) > 0.01;
      }
      mount.style.transform = `translate(${p[0]}px, ${p[1]}px) rotate(${p[2]}deg)`;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const aim = (x: number, y: number) => {
      goal.splice(0, 3, x, y, x * 0.4);
      raf ||= requestAnimationFrame(tick);
    };
    const lean = (e: PointerEvent) => {
      const b = el.getBoundingClientRect(), lim = b.width * 0.1;
      const pull = (d: number) => Math.max(-lim, Math.min(lim, d * 0.08));
      aim(pull(e.clientX - b.left - b.width / 2), pull(e.clientY - b.top - b.height / 2));
    };
    const home = () => aim(0, 0);
    const root = document.documentElement;

    el.addEventListener("mouseenter", pop);
    el.addEventListener("click", pop);
    addEventListener("pointermove", lean);
    root.addEventListener("mouseleave", home);
    return () => {
      dead = true;
      anim?.destroy();
      cancelAnimationFrame(raf);
      el.removeEventListener("mouseenter", pop);
      el.removeEventListener("click", pop);
      removeEventListener("pointermove", lean);
      root.removeEventListener("mouseleave", home);
    };
  }, [name, phase]);

  return (
    <div ref={box} aria-hidden className={cn("relative aspect-square", className)}>
      <div ref={stage} className="pointer-events-none absolute -inset-[24.4%] opacity-0 transition-opacity duration-500" />
    </div>
  );
}
