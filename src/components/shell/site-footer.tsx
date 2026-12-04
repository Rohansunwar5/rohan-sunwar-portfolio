import { Icons } from "@/components/icons";
import { NAV } from "@/data/nav";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { LocalTime } from "./local-time";

const ICON = { github: Icons.github, linkedin: Icons.linkedin, x: Icons.x, email: Icons.email };

export function SiteFooter({ resumeHref }: { resumeHref?: string }) {
  return (
    <footer className="flex flex-col gap-2 p-2">
      <div className="grid gap-2 md:grid-cols-2">
        <div className="card flex min-h-[260px] flex-col justify-between gap-10 bg-yellow p-7 md:p-10">
          <p className="heading max-w-[16ch]">Based in Bangalore. Open to product roles.</p>
          <p className="label">
            Local time · <LocalTime />
          </p>
        </div>
        <div className="card flex min-h-[260px] flex-col justify-between gap-10 bg-blue p-7 md:p-10">
          <p className="heading max-w-[16ch]">Want the one-page version?</p>
          <a
            href={resumeHref ?? `mailto:${DATA.email}?subject=Resume%20request`}
            className="btn w-fit bg-black text-white"
          >
            {resumeHref ? "Download resume" : "Ask for my resume"} <ArrowUpRight className="size-4" strokeWidth={2.25} />
          </a>
        </div>
      </div>

      <div className="grid gap-2 md:grid-cols-[auto_1fr]">
        <ul className="grid grid-cols-4 gap-2 md:grid-cols-2">
          {DATA.social.map((s) => {
            const Icon = ICON[s.icon];
            return (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="card grid aspect-square place-items-center bg-white transition-colors hover:bg-yellow md:w-40"
                >
                  <Icon className="size-9 md:size-12" />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="card grid gap-10 bg-green p-7 md:grid-cols-[1fr_auto] md:p-10">
          <p className="display text-[clamp(2.75rem,1.5rem+4vw,5.5rem)]">
            {DATA.name}.
            <br />
            <span className="italic">Product-minded engineer.</span>
          </p>
          <nav aria-label="Footer" className="md:row-span-2">
            <ul className="space-y-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="display -mx-1.5 rounded-lg px-1.5 pt-1 text-3xl transition-colors hover:bg-yellow md:text-4xl">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="label self-end">© {new Date().getFullYear()} {DATA.name}</p>
        </div>
      </div>
    </footer>
  );
}
