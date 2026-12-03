"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Draggable, InertiaPlugin);

export { Draggable, gsap, ScrollTrigger, SplitText, useGSAP };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";
export const MOBILE = "(max-width: 767px)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export const EASE = { out: "power3.out", inOut: "power4.inOut" } as const;
export const DUR = { ui: 0.3, m: 0.6, reveal: 1.2 } as const;
export const STAGGER = 0.08;
