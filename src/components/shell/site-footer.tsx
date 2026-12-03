import { Icons } from "@/components/icons";
import { Pill } from "@/components/pill";
import { DATA } from "@/data/resume";
import { LocalTime } from "./local-time";

/**
 * Sticky under <main>, so the page scrolls up off it (curtain). Only on viewports taller than the
 * footer (it is ~530px at 390 wide): a stuck footer taller than the screen can never show its top.
 * The #contact anchor sits before it: measured on the stuck footer, an anchor scroll stops short.
 */
export function SiteFooter({ resumeHref }: { resumeHref?: string }) {
  return (
    <>
      <div id="contact" />
      <footer className="bottom-0 z-0 bg-bg px-4 pb-6 pt-24 text-fg md:px-6 md:pt-32 [@media(min-height:600px)]:sticky">
        <p className="label text-text-subtle">Contact</p>
        <a
          href={`mailto:${DATA.email}`}
          className="mt-6 inline bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat font-serif text-display-l transition-[background-size] duration-700 ease-out-expo hover:bg-[length:100%_1px]"
        >
          Let&apos;s build something worth shipping
        </a>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
          <a href={`mailto:${DATA.email}`} className="text-body-l hover:text-bg-highlight">
            {DATA.email}
          </a>
          <div className="flex items-center gap-2">
            {DATA.social.map((s) => {
              const Icon = Icons[s.icon];
              return (
                <Pill key={s.name} variant="icon" href={s.url} aria-label={s.name} target="_blank" rel="noreferrer">
                  <Icon className="size-3.5" />
                </Pill>
              );
            })}
            {resumeHref && (
              <Pill href={resumeHref} variant="highlight" target="_blank" rel="noreferrer">
                Resume
              </Pill>
            )}
          </div>
        </div>

        <div className="label mt-16 flex justify-between border-t border-border-subtle pt-4 text-text-subtle">
          <LocalTime />
          <span>
            © {new Date().getFullYear()} {DATA.name}
          </span>
        </div>
      </footer>
    </>
  );
}
