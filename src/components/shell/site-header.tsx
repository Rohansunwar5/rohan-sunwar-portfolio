"use client";

import { NAV } from "@/data/nav";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";

/** Fixed over the page. At the very top it sits below the announcement bar and shows the nav pills. */
export function SiteHeader({ cta }: { cta: { label: string; href: string } }) {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => setAtTop(scrollY < 40);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 transition-[padding] duration-300 md:px-7",
        atTop ? "pt-[52px] md:pt-[56px]" : "pt-4"
      )}
    >
      <Link
        href="/"
        aria-label={`${DATA.name}, home`}
        className="display pointer-events-auto grid size-11 place-items-center rounded-full border-[1.5px] border-black bg-white pt-0.5 text-xl transition-colors hover:bg-yellow"
      >
        {DATA.initials}
      </Link>

      <nav aria-label="Main" className="pointer-events-auto flex items-center gap-1.5">
        <ul className={cn("hidden gap-1.5 transition-opacity duration-300 lg:flex", !atTop && "pointer-events-none opacity-0")}>
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="btn bg-white">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <details className="group relative">
          <summary
            aria-label="Menu"
            className="grid size-11 cursor-pointer list-none place-items-center rounded-full border-[1.5px] border-black bg-white transition-colors hover:bg-yellow [&::-webkit-details-marker]:hidden"
          >
            <svg viewBox="0 0 20 20" className="size-5 transition-transform duration-300 group-open:rotate-45" aria-hidden>
              <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </summary>
          {/* Any click inside (a link) closes the menu; <details> would otherwise stay open. */}
          <div
            onClick={(e) => (e.currentTarget.closest("details")!.open = false)}
            className="absolute right-0 top-[calc(100%+8px)] w-60 rounded-[20px] border-[1.5px] border-black bg-white p-2"
          >
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="display block rounded-xl px-3 pb-1.5 pt-2.5 text-4xl hover:bg-yellow">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-2 flex flex-wrap gap-1.5 border-t-[1.5px] border-black px-1 pt-3">
              {DATA.social.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="btn h-9 px-3.5">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </details>

        <a href={cta.href} className="btn bg-black text-white">
          {cta.label}
        </a>
      </nav>
    </header>
  );
}
