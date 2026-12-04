import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const TINTS = ["bg-orange", "bg-blue", "bg-yellow", "bg-green"];

export function Contact() {
  return (
    <section id="contact" className="card scroll-mt-2 bg-white px-4 py-24 text-center md:py-32">
      <h2 className="heading">Find me around the internet</h2>
      <ul className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-3">
        {DATA.social.map((s, i) => (
          <li key={s.name}>
            <a
              href={s.url}
              target={s.icon === "email" ? undefined : "_blank"}
              rel="noreferrer"
              className={cn(
                "display block rounded-[20px] border-[1.5px] border-black px-5 pb-1 pt-[0.12em] text-[clamp(4rem,2rem+7vw,9.5rem)] transition-[transform,background-color] duration-300 hover:-rotate-3 hover:scale-[1.03] hover:bg-yellow",
                TINTS[i % TINTS.length]
              )}
            >
              {s.name}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-12 text-lg">
        Or write to{" "}
        <a href={`mailto:${DATA.email}`} className="font-semibold underline underline-offset-4">
          {DATA.email}
        </a>
      </p>
    </section>
  );
}
