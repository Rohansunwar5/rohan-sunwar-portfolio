"use client";

import { Sticker, type StickerName } from "@/components/sticker";
import type { Role } from "@/data/resume";
import { cn } from "@/lib/utils";
import { useState } from "react";

const LOOK: { bg: string; sticker: StickerName }[] = [
  { bg: "bg-green", sticker: "rocket" },
  { bg: "bg-blue", sticker: "smiley" },
  { bg: "bg-orange", sticker: "bolt" },
];
const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ dir, onClick, className }: { dir: -1 | 1; onClick: () => void; className: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir < 0 ? "Previous role" : "Next role"}
      className={cn("absolute z-10 grid size-11 place-items-center rounded-full border-[1.5px] border-black bg-white transition-colors hover:bg-yellow", className)}
    >
      <svg viewBox="0 0 20 20" className={cn("size-5", dir > 0 && "rotate-180")} aria-hidden>
        <path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    </button>
  );
}

/** A carousel of roles on the black page, with every role also listed underneath so none hide behind a click. */
export function Experience({ roles }: { roles: Role[] }) {
  const [i, setI] = useState(0);
  const r = roles[i];
  const look = LOOK[i % LOOK.length];
  const go = (d: number) => setI((i + d + roles.length) % roles.length);

  return (
    <section id="experience" className="scroll-mt-2 pt-20 md:pt-28">
      <h2 className="heading text-center text-white">Where I&apos;ve been shipping</h2>

      <div className={cn("card relative mt-10 flex min-h-[640px] flex-col items-center px-6 pt-16 text-center md:mt-14 md:px-32 md:pt-20", look.bg)}>
        <div aria-hidden className="absolute -left-[20%] top-[18%] h-[22%] w-[140%] -rotate-[14deg] rounded-full bg-white/25" />
        <div aria-hidden className="absolute -left-[20%] top-[62%] h-[16%] w-[140%] -rotate-[14deg] rounded-full bg-white/25" />

        <div aria-live="polite" className="relative">
          <p className="label">
            {pad(i + 1)} / {pad(roles.length)} · {r.start} – {r.end}
          </p>
          <h3 className="display mt-6 text-[clamp(3.5rem,1.5rem+7vw,9rem)] italic">{r.company}</h3>
          <p className="mt-4 text-xl font-semibold md:text-2xl">
            {r.title} · {r.location}
          </p>
          <p className="mx-auto mt-6 max-w-[34ch] text-balance text-xl font-medium md:text-2xl">{r.statement}.</p>
          <p className="mx-auto mt-4 max-w-[60ch] leading-relaxed text-black/80 md:text-lg">{r.body}</p>
        </div>

        <Sticker name={look.sticker} float className="relative mt-auto w-32 translate-y-5 pt-10 md:w-40" />

        <Arrow dir={-1} onClick={() => go(-1)} className="bottom-6 left-5 md:bottom-auto md:left-8 md:top-1/2 md:-translate-y-1/2" />
        <Arrow dir={1} onClick={() => go(1)} className="bottom-6 right-5 md:bottom-auto md:right-8 md:top-1/2 md:-translate-y-1/2" />
      </div>

      <ul className="mt-2 grid gap-2 md:grid-cols-3">
        {roles.map((x, j) => (
          <li key={x.company}>
            <button
              onClick={() => setI(j)}
              aria-current={j === i || undefined}
              className={cn(
                "card flex w-full items-baseline justify-between gap-4 border-[1.5px] px-6 py-5 text-left transition-colors",
                j === i ? "border-white bg-white text-black" : "border-white/25 text-white hover:border-yellow hover:bg-yellow hover:text-black"
              )}
            >
              <span>
                <span className="display block text-3xl">{x.company}</span>
                <span className="text-sm opacity-70">{x.title}</span>
              </span>
              <span className="label shrink-0 opacity-70">
                {x.start.slice(-4)} – {x.end === "Present" ? "Now" : x.end.slice(-4)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
