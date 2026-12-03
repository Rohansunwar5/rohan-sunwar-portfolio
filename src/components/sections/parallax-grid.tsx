import { Media } from "@/components/media";
import { Parallax } from "@/components/motion/parallax";
import type { Asset } from "@/lib/assets";

/**
 * Depth #2: three columns, the middle one drifting against the outer two (12% of travel each).
 * Drift is centred on mid-scroll and the grid clips, so columns never ride up into the section above.
 */
export function ParallaxGrid({ assets }: { assets: { alt: string; asset: Asset }[] }) {
  const cols: (typeof assets)[] = [[], [], []];
  assets.forEach((a, i) => cols[i % 3].push(a));

  return (
    <div className="grid grid-cols-3 gap-3 overflow-hidden md:gap-6">
      {cols.map((col, c) => (
        <Parallax key={c} from={c === 1 ? -6 : 6} to={c === 1 ? 6 : -6} className="flex flex-col gap-3 md:gap-6">
          {col.map((a) => (
            <div key={a.alt} className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-bg-subtle">
              <Media asset={a.asset} alt={a.alt} sizes="33vw" />
            </div>
          ))}
        </Parallax>
      ))}
    </div>
  );
}
