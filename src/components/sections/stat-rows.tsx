import { MaskText } from "@/components/motion/mask-text";
import type { Stat } from "@/data/resume";

/** Hairline-ruled rows: big serif value left, label and caption right. */
export function StatRows({ stats }: { stats: Stat[] }) {
  return (
    <div>
      {stats.map((s) => (
        <div key={s.label} className="grid grid-cols-12 gap-x-4 border-t border-border-subtle py-8 md:gap-x-6">
          <div className="col-span-12 md:col-span-7">
            <MaskText as="span" className="block font-serif text-display-l text-fg">
              {s.value}
            </MaskText>
          </div>
          <div className="col-span-12 mt-3 md:col-span-4 md:col-start-9 md:mt-2">
            <span className="label block text-fg">{s.label}</span>
            {s.caption && <span className="mt-2 block max-w-[36ch] text-small text-text-subtle">{s.caption}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
