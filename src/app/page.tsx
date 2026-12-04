import { About } from "@/components/sections/about";
import { BigType } from "@/components/sections/big-type";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { WorkTabs } from "@/components/sections/work-tabs";
import { DATA } from "@/data/resume";
import { resolveAsset } from "@/lib/assets";

export default function Page() {
  const projects = DATA.projects.map((p) => {
    const shot = resolveAsset(`projects/${p.slug}`);
    return { ...p, src: shot?.kind === "image" ? shot.src : shot?.poster };
  });

  return (
    <>
      <Hero />
      <About />
      <WorkTabs projects={projects} />
      <Experience roles={DATA.work} />
      <Stats />
      <BigType />
      <Contact />
    </>
  );
}
