import { Sticker, type StickerName } from "@/components/sticker";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const LOOK: { bg: string; sticker: StickerName }[] = [
  { bg: "bg-yellow", sticker: "rocket" },
  { bg: "bg-white", sticker: "bolt" },
  { bg: "bg-orange", sticker: "smiley" },
  { bg: "bg-green", sticker: "trophy" },
];

/** The headline numbers, one poster card each. */
export function Stats() {
  return (
    <section aria-label="Highlights" className="grid gap-2 md:grid-cols-2">
      {DATA.stats.map((s, i) => (
        <div key={s.label} className={cn("card relative flex min-h-[400px] flex-col justify-between gap-12 p-7 md:min-h-[480px] md:p-10", LOOK[i % 4].bg)}>
          <div>
            <p className="display text-[clamp(4.5rem,2rem+6.5vw,9rem)] normal-case italic">{s.value}</p>
            <p className="display mt-3 text-[clamp(2.25rem,1.25rem+3vw,4.5rem)]">{s.label}</p>
          </div>
          <p className="max-w-[26ch] pr-28 text-lg font-medium leading-snug md:pr-0">{s.caption}</p>
          <Sticker name={LOOK[i % 4].sticker} className="absolute bottom-7 right-7 w-24 md:bottom-10 md:right-10 md:w-36" />
        </div>
      ))}
    </section>
  );
}
