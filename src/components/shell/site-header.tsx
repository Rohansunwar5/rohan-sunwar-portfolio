import { Icons } from "@/components/icons";
import { Pill } from "@/components/pill";
import { DATA } from "@/data/resume";
import Link from "next/link";
import { LocalTime } from "./local-time";
import { Menu, type MenuProject } from "./menu";

/** Fixed header; difference blending keeps it legible over dark and light sections. */
export function SiteHeader({ projects, resumeHref }: { projects: MenuProject[]; resumeHref?: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
      <div className="grid grid-cols-3 items-center px-4 py-4 md:px-6">
        <div>
          <Menu projects={projects} resumeHref={resumeHref} />
        </div>
        <Link href="/" className="justify-self-center font-sans text-body font-medium tracking-tight">
          {DATA.name}
        </Link>
        <div className="flex items-center gap-3 justify-self-end">
          <LocalTime className="hidden sm:inline" />
          <Pill variant="icon" href={`mailto:${DATA.email}`} aria-label={`Email ${DATA.name}`}>
            <Icons.email className="size-3.5" />
          </Pill>
        </div>
      </div>
    </header>
  );
}
