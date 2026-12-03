"use client";

import { EASE, FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { useRef } from "react";

/**
 * A dot that trails the pointer. Over a `[data-cursor="View" | "Drag"]` element it grows into a
 * 96px labelled ring and the native cursor hides there only; everywhere else the native cursor stays.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
      const el = dot.current!;
      const html = document.documentElement;
      gsap.set(el, { xPercent: -50, yPercent: -50 });
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: EASE.out });
      const y = gsap.quickTo(el, "y", { duration: 0.6, ease: EASE.out });

      const move = (e: PointerEvent) => {
        if (!("visible" in el.dataset)) {
          gsap.set(el, { x: e.clientX, y: e.clientY });
          el.dataset.visible = "";
        }
        x(e.clientX);
        y(e.clientY);
      };
      const over = (e: PointerEvent) => {
        const text = (e.target as Element).closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
        label.current!.textContent = text ?? "";
        if (text) el.dataset.active = "";
        else delete el.dataset.active;
      };
      const out = (e: MouseEvent) => {
        if (!e.relatedTarget) delete el.dataset.visible; // left the window
      };

      html.classList.add("has-cursor");
      addEventListener("pointermove", move);
      addEventListener("pointerover", over);
      addEventListener("mouseout", out);
      return () => {
        html.classList.remove("has-cursor");
        removeEventListener("pointermove", move);
        removeEventListener("pointerover", over);
        removeEventListener("mouseout", out);
        delete el.dataset.visible;
        delete el.dataset.active;
      };
    });
  });

  return (
    <div
      ref={dot}
      aria-hidden
      className="group pointer-events-none fixed left-0 top-0 z-[90] flex size-2 items-center justify-center rounded-full border border-transparent bg-white opacity-0 mix-blend-difference transition-[opacity,width,height,background-color,border-color] duration-300 ease-out-expo data-[active]:size-24 data-[active]:border-white data-[active]:bg-transparent data-[visible]:opacity-100"
    >
      <span ref={label} className="label text-white opacity-0 transition-opacity duration-300 group-data-[active]:opacity-100" />
    </div>
  );
}
