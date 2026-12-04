import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";

// Checks the generated stickers in public/lottie (node scripts/lottie-stickers.mjs) loop cleanly.
type Key = { t: number; s: number[]; i?: { x: number[]; y: number[] }; o?: { x: number[]; y: number[] } };
type Prop = { a: 0 | 1; k: number | number[] | Key[] };

// CSS-style cubic-bezier, as lottie-web eases keyframes.
function ease(x1: number, y1: number, x2: number, y2: number, x: number) {
  const b = (t: number, p1: number, p2: number) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3;
  let lo = 0, hi = 1;
  for (let n = 0; n < 50; n++) (b((lo + hi) / 2, x1, x2) < x ? (lo = (lo + hi) / 2) : (hi = (lo + hi) / 2));
  return b(lo, y1, y2);
}

function valueAt({ a, k }: Prop, f: number): number[] {
  if (!a) return [k as number].flat();
  const keys = k as Key[], n = keys.findIndex((key) => key.t > f);
  if (n <= 0) return keys.at(n)!.s;
  const p = keys[n - 1], q = keys[n], x = (f - p.t) / (q.t - p.t);
  return p.s.map((v, j) => v + (q.s[j] - v) * ease(p.o!.x[j], p.o!.y[j], p.i!.x[j], p.i!.y[j], x));
}

const close = (a: number[], b: number[], turn = false) =>
  a.every((v, j) => Math.abs(turn ? ((v - b[j]) % 360 + 540) % 360 - 180 : v - b[j]) < 0.5);

for (const file of fs.readdirSync("public/lottie").filter((f) => f.endsWith(".json"))) {
  test(`${file} is a 400px, 60fps Lottie whose idle and hover segments loop`, () => {
    const anim = JSON.parse(fs.readFileSync(`public/lottie/${file}`, "utf8"));
    assert.match(anim.v, /^5\./);
    assert.deepEqual([anim.w, anim.h, anim.fr, anim.ip, anim.op], [400, 400, 60, 0, 240]);

    for (const layer of anim.layers) {
      const { p, ...ks } = layer.ks;
      const props: Record<string, Prop> = { ...ks, ...(p.s ? { x: p.x, y: p.y } : { p }) };
      assert.ok(Object.values(props).some((prop) => prop.a), `${layer.nm} has keyframes`);
      for (const [name, prop] of Object.entries(props)) {
        const where = `${layer.nm} ${name}`;
        if (prop.a)
          for (const key of (prop.k as Key[]).slice(0, -1))
            assert.ok(key.o!.x.some((x, j) => x !== key.o!.y[j] || key.i!.x[j] !== key.i!.y[j]), `${where} @${key.t} is eased`);
        assert.ok(close(valueAt(prop, 0), valueAt(prop, 180)), `${where}: idle frame 0 = frame 180`);
        assert.ok(close(valueAt(prop, 240), valueAt(prop, 0), name === "r"), `${where}: hover ends on the idle pose`);
      }
    }
  });
}
