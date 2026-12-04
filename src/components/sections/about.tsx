import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const GROUP: Record<string, string> = { Product: "bg-lilac", Technical: "bg-blue", Collaboration: "bg-yellow" };

// Round-robin across the groups so the colours alternate down the column.
const longest = Math.max(...DATA.skills.map((g) => g.items.length));
const PILLS = Array.from({ length: longest }, (_, i) =>
  DATA.skills.flatMap((g) => (g.items[i] ? [{ item: g.items[i], group: g.label }] : []))
).flat();

/** About copy on the left; every skill on the right, scrolling past as a column of pills. */
export function About() {
  return (
    <section id="about" className="card grid scroll-mt-2 bg-white md:grid-cols-2">
      <div className="flex flex-col justify-center px-6 pb-10 pt-24 md:px-12 md:py-28">
        <p className="label">About</p>
        <h2 className="heading mt-5 max-w-[15ch]">Shipping the systems operations depend on.</h2>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-black/75">{DATA.summary}</p>

        <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Skill groups">
          {DATA.skills.map((g) => (
            <li key={g.label} className={cn("label rounded-full border-[1.5px] border-black px-3 py-2", GROUP[g.label])}>
              {g.label}
            </li>
          ))}
        </ul>

        <ul className="mt-10 divide-y-[1.5px] divide-black border-y-[1.5px] border-black">
          {DATA.education.map((e) => (
            <li key={e.degree} className="flex items-baseline justify-between gap-4 py-4">
              <span>
                <span className="block font-semibold">{e.degree}</span>
                <span className="text-sm text-black/60">{e.school}</span>
              </span>
              <span className="label shrink-0 text-black/60">{e.end}</span>
            </li>
          ))}
        </ul>

        <a href="#experience" className="btn mt-10 w-fit bg-black text-white">
          See experience <ArrowUpRight className="size-4" strokeWidth={2.25} />
        </a>
      </div>

      <div
        id="skills"
        className="relative h-[540px] overflow-hidden px-6 [mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)] motion-reduce:overflow-y-auto md:h-auto md:px-12"
      >
        <div className="absolute inset-x-6 top-0 flex flex-col motion-safe:animate-marquee-y md:inset-x-12">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} aria-label={copy ? undefined : "Skills"} className="flex flex-col items-start gap-3 pb-3">
              {PILLS.map((p) => (
                <li
                  key={p.item}
                  className={cn(
                    "flex items-center gap-3 rounded-full border-[1.5px] border-black py-1.5 pl-1.5 pr-6 text-xl font-medium md:text-2xl",
                    GROUP[p.group]
                  )}
                >
                  <span aria-hidden className="display grid size-10 shrink-0 place-items-center rounded-full bg-black pt-1 text-2xl text-white">
                    {p.group[0]}
                  </span>
                  {p.item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
