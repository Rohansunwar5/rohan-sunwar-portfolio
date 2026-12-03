import { MaskText } from "@/components/motion/mask-text";
import { DescriptionRows } from "@/components/sections/description-rows";
import { DragRow } from "@/components/sections/drag-row";
import { Hero } from "@/components/sections/hero";
import { LargeTicker } from "@/components/sections/large-ticker";
import { ListColumns } from "@/components/sections/list-columns";
import { ParallaxGrid } from "@/components/sections/parallax-grid";
import { StatRows } from "@/components/sections/stat-rows";
import { WorkList } from "@/components/sections/work-list";
import { DATA } from "@/data/resume";
import { resolveAsset } from "@/lib/assets";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Page() {
  // Featured projects lead DATA.projects, so this order is the work list's order too.
  const projects = DATA.projects.map((p) => ({ ...p, asset: resolveAsset(`projects/${p.slug}`) }));

  return (
    <>
      <Hero heroAsset={resolveAsset("art/hero")} projects={projects} headline={DATA.headline} intro={DATA.intro} />

      <section id="about" className="px-4 py-[140px] md:px-6 md:py-[180px]">
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
          <p className="label col-span-12 mb-6 text-text-subtle md:col-span-3 md:mb-0 md:pt-4">About</p>
          <MaskText className="col-span-12 max-w-[26ch] font-serif text-display-l text-fg md:col-span-9">
            {DATA.summary}
          </MaskText>
        </div>
        <div className="mt-24 md:mt-32">
          <StatRows stats={DATA.stats} />
        </div>
      </section>

      <section id="experience" className="px-4 py-[140px] md:px-6 md:py-[180px]">
        <h2 className="label mb-10 text-text-subtle">Experience</h2>
        <DescriptionRows
          rows={DATA.work.map((r, i) => ({
            statement: r.statement,
            label: `${r.company} · ${r.start} – ${r.end}`,
            title: r.title,
            body: r.body,
            asset: r.slot ? resolveAsset(r.slot) : null,
            index: pad(i + 1),
          }))}
        />
      </section>

      <section id="work" className="px-4 py-[140px] md:px-6 md:py-[180px]">
        <h2 className="label mb-10 text-text-subtle">Selected work</h2>
        <WorkList
          items={projects.map((p, i) => ({
            slug: p.slug,
            index: pad(i + 1),
            title: p.title,
            type: p.type,
            year: p.year,
            href: p.links[0]?.href, // no live site → no link
            asset: p.asset,
          }))}
        />
        <div className="mt-24 md:mt-32">
          <ParallaxGrid
            assets={projects.flatMap((p) => (p.asset ? [{ alt: `${p.title} screenshot`, asset: p.asset }] : []))}
          />
        </div>
      </section>

      <section id="clients" className="py-[140px] md:py-[180px]">
        <h2 className="label mb-10 px-4 text-text-subtle md:px-6">Client work</h2>
        <DragRow
          items={projects
            .filter((p) => !p.featured)
            .map((p) => ({ title: p.title, type: p.type, href: p.links[0]?.href, asset: p.asset }))}
        />
      </section>

      <LargeTicker text="Platforms · Integrations · Marketplaces · " />

      <section id="capabilities" data-theme="invert" className="bg-bg px-4 py-[140px] text-text-regular md:px-6 md:py-[180px]">
        <h2 className="label mb-10 text-text-subtle">Capabilities</h2>
        <ListColumns
          groups={DATA.skills}
          footer={
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <p className="label text-text-subtle">Education</p>
              {DATA.education.map((e) => (
                <div key={e.degree}>
                  <p className="text-body text-fg">{e.degree}</p>
                  <p className="mt-1 text-small text-text-subtle">
                    {e.school} · {e.start} – {e.end}
                  </p>
                </div>
              ))}
            </div>
          }
        />
      </section>
    </>
  );
}
