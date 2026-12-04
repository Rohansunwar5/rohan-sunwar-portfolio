"use client";

import type { Project } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const TINTS = ["bg-yellow", "bg-blue", "bg-green", "bg-lilac"];

/** One project at a time: a tab row, a screenshot framed in a browser window, and the write-up beside it. */
export function WorkTabs({ projects }: { projects: (Project & { src?: string })[] }) {
  const [i, setI] = useState(0);
  const p = projects[i];

  return (
    <section id="work" className="card scroll-mt-2 bg-white px-5 py-24 md:px-12 md:py-28">
      <h2 className="heading text-center">Things I&apos;ve shipped</h2>

      <div role="tablist" aria-label="Projects" className="mx-auto mt-8 flex w-fit max-w-full overflow-x-auto rounded-full border-[1.5px] border-black p-1.5">
        {projects.map((x, j) => (
          <button
            key={x.slug}
            role="tab"
            id={`tab-${x.slug}`}
            aria-selected={j === i}
            aria-controls="work-panel"
            onClick={() => setI(j)}
            className={cn("label h-10 shrink-0 rounded-full px-5 transition-colors", j === i ? "bg-black text-white" : "hover:bg-yellow")}
          >
            {x.title}
          </button>
        ))}
      </div>

      <div id="work-panel" role="tabpanel" aria-labelledby={`tab-${p.slug}`} className="mt-12 grid items-center gap-10 md:mt-16 md:grid-cols-2 md:gap-16">
        <div className={cn("relative aspect-[5/4] overflow-hidden rounded-[24px] border-[1.5px] border-black", TINTS[i % TINTS.length])}>
          <div aria-hidden className="absolute -left-[30%] -top-[45%] aspect-square w-[95%] rounded-full bg-white/40" />
          {p.src && (
            <div className="absolute left-[11%] top-[15%] w-[115%] overflow-hidden rounded-xl border-[1.5px] border-black bg-[#202124]">
              <div aria-hidden className="flex h-7 items-center gap-1.5 px-3">
                <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="size-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="relative aspect-[16/10] bg-white">
                <Image key={p.src} src={p.src} alt={`${p.title} screenshot`} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-left-top" />
              </div>
            </div>
          )}
        </div>

        <div>
          <h3 className="display text-[clamp(4rem,2rem+6vw,8rem)] italic">{p.title}</h3>
          <p className="label mt-5 text-black/60">
            {p.type} · {p.year}
          </p>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed md:text-xl">{p.description}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {p.links.map((l, k) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={cn("btn", k === 0 ? "bg-black text-white" : "bg-white")}
              >
                {l.label} <ArrowUpRight className="size-4" strokeWidth={2.25} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
