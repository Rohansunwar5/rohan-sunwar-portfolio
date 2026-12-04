import { cn } from "@/lib/utils";

type Pt = readonly [number, number];

const W = 3.5; // outline width on the 100-unit grid
const DEPTH: Pt = [6, 5]; // light from the top-left, so sides fall to the bottom-right

const oval = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;

const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

const ring = (cx: number, cy: number, r: number, n: number, i: number) => {
  const a = (2 * Math.PI * i) / n - Math.PI / 2;
  return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
};

const star = (cx: number, cy: number, r1: number, r2: number) =>
  `M${Array.from({ length: 10 }, (_, i) => ring(cx, cy, i % 2 ? r2 : r1, 10, i)).join("L")}Z`;

/**
 * A shape extruded along `depth`. The swept copies give the black silhouette (double width, so its visible half
 * matches the outline) and the shaded side; the face goes on top. `edges` are corners whose side edge shows.
 */
function Solid({ d, fill, shade, depth: [dx, dy] = DEPTH, edges = [] }: { d: string; fill: string; shade: string; depth?: Pt; edges?: readonly Pt[] }) {
  const sweep = (n: number) => Array.from({ length: n }, (_, i) => `translate(${(dx * (i + 1)) / n} ${(dy * (i + 1)) / n})`);
  return (
    <>
      {sweep(4).map((t) => (
        <path key={t} d={d} transform={t} fill="#000" strokeWidth={W * 2} />
      ))}
      {sweep(16).map((t) => (
        <path key={t} d={d} transform={t} fill={shade} stroke="none" />
      ))}
      {edges.map(([x, y]) => (
        <path key={`${x} ${y}`} d={`M${x} ${y}l${dx} ${dy}`} />
      ))}
      <path d={d} fill={fill} />
    </>
  );
}

const Y = ["#FFD731", "#E9A400"] as const;
const O = ["#FF5A1F", "#C23A07"] as const;
const V = ["#5240E0", "#2E1F9E"] as const;
const GLINT = { stroke: "#fff", strokeWidth: 4.5 } as const;

const BOLT: Pt[] = [[50, 4], [16, 56], [42, 56], [30, 96], [80, 38], [54, 38], [68, 4]];
const ROCKET = "M50 6C67 19 73 42 68 72H32C27 42 33 19 50 6Z";
const CUP = "M27 12h46v18c0 16-10 27-23 27S27 46 27 30Z";
const HANDLES = "M29 20H17c0 15 6 22 15 23M71 20h12c0 15-6 22-15 23";
const CHECK = "M31 48l11 11 22-24";

// Each is drawn on a 100×100 grid inside <Sticker>'s black-stroked, unfilled group.
const ART = {
  smiley: (
    <>
      <Solid d={oval(45, 46, 37, 40)} fill={Y[0]} shade={Y[1]} depth={[9, 4]} />
      <path d="M17 37.7A29 32 0 0 1 35.1 15.9" {...GLINT} />
      <ellipse cx="34" cy="40" rx="4.5" ry="6.5" fill="#000" />
      <ellipse cx="56" cy="40" rx="4.5" ry="6.5" fill="#000" />
      <circle cx="35.4" cy="37.6" r="1.6" fill="#fff" stroke="none" />
      <circle cx="57.4" cy="37.6" r="1.6" fill="#fff" stroke="none" />
      <ellipse cx="23" cy="54" rx="5" ry="3" fill={O[0]} opacity={0.4} stroke="none" />
      <ellipse cx="67" cy="54" rx="5" ry="3" fill={O[0]} opacity={0.4} stroke="none" />
      <path d="M29 53h32c0 10-7 17-16 17s-16-7-16-17Z" fill="#000" />
      <path d="M39 65.5c3.5-4 8.5-4 12 0-3.5 3-8.5 3-12 0Z" fill={O[0]} stroke="none" />
    </>
  ),
  check: (
    <g transform="rotate(-8 47 47)">
      <Solid d={box(12, 12, 70, 70, 18)} fill="#55DB9C" shade="#1FA463" />
      <path d="M21 44v-8a15 15 0 0 1 15-15h6" {...GLINT} />
      <path d={CHECK} strokeWidth={W * 4} />
      <path d={CHECK} stroke="#fff" strokeWidth={W * 2} />
    </g>
  ),
  bolt: (
    <>
      <Solid d={`M${BOLT.join("L")}Z`} fill={Y[0]} shade={Y[1]} depth={[7, 6]} edges={BOLT} />
      <path d="M50 13 36 35" {...GLINT} />
    </>
  ),
  laptop: (
    <>
      <Solid d={box(16, 6, 66, 52, 6)} fill={V[0]} shade={V[1]} depth={[5, 4]} />
      <rect x="23" y="13" width="52" height="38" rx="2.5" fill="#000" />
      <g stroke="none">
        <rect x="28" y="18" width="10" height="3.6" rx="1.8" fill={O[0]} />
        <rect x="41" y="18" width="15" height="3.6" rx="1.8" fill="#4DA2FF" />
        <rect x="33" y="25" width="18" height="3.6" rx="1.8" fill="#55DB9C" />
        <rect x="54" y="25" width="7" height="3.6" rx="1.8" fill={Y[0]} />
        <rect x="33" y="32" width="10" height="3.6" rx="1.8" fill="#4DA2FF" />
        <rect x="46" y="32" width="18" height="3.6" rx="1.8" fill={O[0]} />
        <rect x="28" y="39" width="17" height="3.6" rx="1.8" fill="#E9CCFF" />
        <rect x="48" y="39" width="3" height="3.6" fill="#fff" />
        <path d="M56 13h10L46 51H36Z" fill="#fff" opacity={0.14} />
        <circle cx="49" cy="9.5" r="1.2" fill="#000" />
      </g>
      <Solid d="M12 59h74l12 17H0Z" fill="#E9CCFF" shade="#B98AE6" depth={[0, 6]} />
      <path d="M15 63h68M11 67.5h76" strokeWidth={2.5} strokeDasharray="5 3" />
      <path d="M38 70.5h22l1.5 3.5h-25Z" fill="#B98AE6" strokeWidth={2.5} />
    </>
  ),
  rocket: (
    <g transform="rotate(40 50 50) translate(2 2) scale(.96)">
      <path d="M34 50C22 56 17 68 18 82l16-9Z" fill={O[0]} />
      <path d="M66 50c12 6 17 18 16 32l-16-9Z" fill={O[1]} />
      <path d="M41 76h18c0 9-4 16-9 23-5-7-9-14-9-23Z" fill={Y[0]} />
      <path d="M46 76h8c0 5-2 9-4 13-2-4-4-8-4-13Z" fill={O[0]} stroke="none" />
      <path d="M37 70h26l-3 8H40Z" fill={V[0]} />
      <path d={ROCKET} fill="#fff" />
      <path d="M50 6C67 19 73 42 68 72H59C62 50 60 26 50 6Z" fill="#C9D3E3" stroke="none" />
      <path d="M50 6C57.6 11.9 63.1 19.7 66.3 29.4Q50 35 33.7 29.4C36.9 19.7 42.4 11.9 50 6Z" fill={O[0]} />
      <path d="M50 6C57.6 11.9 63.1 19.7 66.3 29.4Q61.4 31.1 56.5 31.8C56 22 54.5 13 50 6Z" fill={O[1]} stroke="none" />
      <path d="M44 14c-2 3-3.5 6-4.5 10" stroke="#fff" strokeWidth={3} />
      <circle cx="50" cy="46" r="10" fill="#fff" />
      <circle cx="50" cy="46" r="6" fill="#4DA2FF" />
      <path d="M46.5 44a4.5 4.5 0 0 1 3-3" stroke="#fff" strokeWidth={2} />
      <path d={`${ROCKET}M33.7 29.4Q50 35 66.3 29.4`} />
    </g>
  ),
  trophy: (
    <>
      <path d={HANDLES} strokeWidth={W * 3} />
      <path d={HANDLES} stroke={Y[0]} strokeWidth={W} />
      <Solid d={box(26, 74, 48, 14, 3)} fill={V[0]} shade={V[1]} depth={[5, 4]} />
      <rect x="40" y="78" width="20" height="6" rx="1.5" fill={Y[0]} strokeWidth={2.5} />
      <path d="M44 56h12l3 18H41Z" fill={Y[1]} />
      <path d={CUP} fill={Y[0]} />
      <path d="M73 12v18c0 16-10 27-23 27 8-5 12-15 12-27V12Z" fill={Y[1]} stroke="none" />
      <path d={CUP} />
      <ellipse cx="50" cy="12" rx="23" ry="5" fill={Y[1]} />
      <path d={star(48, 31, 9, 4)} fill="#fff" strokeWidth={2.5} />
      <path d="M33 21v8c0 7 2 12 5 16" {...GLINT} />
    </>
  ),
} as const;

export type StickerName = keyof typeof ART;

/** A small solid illustration with a black outline and a shaded side. Decorative, so hidden from AT. */
export function Sticker({ name, className, float }: { name: StickerName; className?: string; float?: boolean }) {
  return (
    <svg viewBox="-4 -4 112 112" aria-hidden className={cn(float && "motion-safe:animate-bob", className)}>
      <g fill="none" stroke="#000" strokeWidth={W} strokeLinejoin="round" strokeLinecap="round">
        {ART[name]}
      </g>
    </svg>
  );
}
