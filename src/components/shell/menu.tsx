"use client";

import { Media } from "@/components/media";
import { EASE, gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { useLenis } from "@/components/motion/smooth-scroll";
import { Pill } from "@/components/pill";
import type { Asset } from "@/lib/assets";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRef, useState } from "react";

export type MenuProject = { slug: string; title: string; href: string; asset: Asset | null };

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

/** Full-screen menu on a native modal <dialog>: focus containment, Esc and focus return come free. */
export function Menu({ projects, resumeHref }: { projects: MenuProject[]; resumeHref?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const [active, setActive] = useState(projects[0]?.slug);
  const { contextSafe } = useGSAP({ scope: dialog });

  const open = contextSafe(() => {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    lenis?.stop();
    if (matchMedia(MOTION_OK).matches) {
      gsap.fromTo(
        d,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: EASE.inOut }
      );
    }
  });

  const finish = () => {
    const d = dialog.current;
    if (!d) return;
    gsap.set(d, { clearProps: "clipPath" });
    d.close();
    lenis?.start();
  };

  const close = contextSafe(() => {
    const d = dialog.current;
    if (!d) return;
    if (!matchMedia(MOTION_OK).matches) return finish();
    gsap.to(d, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: EASE.inOut, onComplete: finish });
  });

  return (
    <>
      <Pill onClick={open} aria-label="Open menu">
        Menu
      </Pill>
      <dialog
        ref={dialog}
        aria-label="Site menu"
        data-lenis-prevent // a stopped Lenis cancels every wheel/touch; the menu must still scroll on short screens
        onCancel={(e) => {
          e.preventDefault(); // Esc: animate out instead of vanishing
          close();
        }}
        className="m-0 h-[100svh] max-h-none w-screen max-w-none bg-bg p-0 text-fg backdrop:bg-transparent"
      >
        <div className="flex h-full flex-col px-4 py-4 md:px-6">
          <div className="flex items-center justify-between">
            <Pill onClick={close}>Close</Pill>
            {resumeHref && (
              <Pill href={resumeHref} variant="highlight" target="_blank" rel="noreferrer">
                Resume
              </Pill>
            )}
          </div>

          <div className="grid flex-1 grid-cols-12 gap-6 pt-16">
            <nav aria-label="Primary" className="col-span-12 md:col-span-4">
              <ul className="space-y-2">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={finish} className="font-serif text-display-m text-fg hover:text-bg-highlight">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-12 md:col-span-3">
              <p className="label mb-4 text-text-subtle">Projects</p>
              <ul>
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={p.href}
                      onClick={finish}
                      onMouseEnter={() => setActive(p.slug)}
                      onFocus={() => setActive(p.slug)}
                      className={cn(
                        "block py-1.5 font-serif text-serif-s transition-opacity duration-300",
                        active === p.slug ? "opacity-100" : "opacity-30 hover:opacity-100"
                      )}
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative col-span-5 hidden aspect-[4/3] self-start overflow-hidden rounded-[8px] md:block">
              {projects.map((p) => (
                <div
                  key={p.slug}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-[600ms] ease-out-expo",
                    active === p.slug ? "opacity-100" : "opacity-0"
                  )}
                >
                  <Media asset={p.asset} alt="" sizes="40vw" fallbackLabel={p.title} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
