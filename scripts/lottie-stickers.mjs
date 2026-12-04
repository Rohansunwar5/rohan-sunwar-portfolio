// Builds the hero stickers as Lottie (bodymovin 5.x) JSON in public/lottie/, plus docs/lottie-demo.html.
// The art is the <Sticker> art from src/components/sticker.tsx, ported to Lottie beziers.
// Run: node scripts/lottie-stickers.mjs
//
// Timeline, 60fps: idle loop 0–180 (frame 180 = frame 0), hover reaction 180–240 (ends on the frame-0 pose).
import fs from "node:fs";

const IDLE = 180, END = 240, SIZE = 400, C = SIZE / 2;
const K = 2.4, OFF = C - 52 * K; // the old 112-unit sticker box (-4..108) maps to 269px in the middle of the canvas
const W = 3.5; // outline width on the 100-unit art grid

/* ---------- geometry: SVG path → Lottie bezier subpaths ---------- */

function parse(d) {
  const tok = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g);
  const subs = [];
  let sub, cmd, x = 0, y = 0, sx = 0, sy = 0, lc = null, n = 0;
  const num = () => +tok[n++];
  const vert = (px, py) => {
    sub.v.push([px, py]), sub.i.push([0, 0]), sub.o.push([0, 0]);
    (x = px), (y = py);
  };
  const line = (px, py) => (Math.hypot(px - x, py - y) > 1e-6 ? vert(px, py) : 0);
  const cubic = (x1, y1, x2, y2, px, py) => {
    sub.o[sub.o.length - 1] = [x1 - x, y1 - y];
    vert(px, py);
    sub.i[sub.i.length - 1] = [x2 - px, y2 - py];
    lc = [x2, y2];
  };
  const arc = (rx, ry, phi, fa, fs, x2, y2) => {
    const x1 = x, y1 = y;
    if (Math.hypot(x2 - x1, y2 - y1) < 1e-6) return;
    if (!rx || !ry) return line(x2, y2);
    const p = (phi * Math.PI) / 180, cp = Math.cos(p), sp = Math.sin(p);
    const hx = (x1 - x2) / 2, hy = (y1 - y2) / 2;
    const xp = cp * hx + sp * hy, yp = -sp * hx + cp * hy;
    const lam = xp ** 2 / rx ** 2 + yp ** 2 / ry ** 2;
    if (lam > 1) (rx *= Math.sqrt(lam)), (ry *= Math.sqrt(lam));
    const q = rx * rx * yp * yp + ry * ry * xp * xp;
    const co = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - q) / q));
    const cxp = (co * rx * yp) / ry, cyp = (-co * ry * xp) / rx;
    const cx = cp * cxp - sp * cyp + (x1 + x2) / 2, cy = sp * cxp + cp * cyp + (y1 + y2) / 2;
    const ang = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    const t1 = ang(1, 0, (xp - cxp) / rx, (yp - cyp) / ry);
    let dt = ang((xp - cxp) / rx, (yp - cyp) / ry, (-xp - cxp) / rx, (-yp - cyp) / ry);
    if (!fs && dt > 0) dt -= 2 * Math.PI;
    if (fs && dt < 0) dt += 2 * Math.PI;
    const segs = Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9), h = dt / segs, k = (4 / 3) * Math.tan(h / 4);
    const pt = (t) => [cx + rx * Math.cos(t) * cp - ry * Math.sin(t) * sp, cy + rx * Math.cos(t) * sp + ry * Math.sin(t) * cp];
    const der = (t) => [-rx * Math.sin(t) * cp - ry * Math.cos(t) * sp, -rx * Math.sin(t) * sp + ry * Math.cos(t) * cp];
    for (let j = 0; j < segs; j++) {
      const a = t1 + j * h, [ax, ay] = pt(a), [bx, by] = j === segs - 1 ? [x2, y2] : pt(a + h), da = der(a), db = der(a + h);
      cubic(ax + k * da[0], ay + k * da[1], bx - k * db[0], by - k * db[1], bx, by);
    }
  };
  while (n < tok.length) {
    if (/[a-zA-Z]/.test(tok[n])) cmd = tok[n++];
    const rel = cmd === cmd.toLowerCase(), bx = rel ? x : 0, by = rel ? y : 0, prev = lc;
    lc = null;
    switch (cmd.toUpperCase()) {
      case "M":
        subs.push((sub = { v: [], i: [], o: [], c: false }));
        vert(bx + num(), by + num());
        (sx = x), (sy = y), (cmd = rel ? "l" : "L");
        break;
      case "L": line(bx + num(), by + num()); break;
      case "H": line(bx + num(), y); break;
      case "V": line(x, by + num()); break;
      case "C": cubic(bx + num(), by + num(), bx + num(), by + num(), bx + num(), by + num()); break;
      case "S": cubic(...(prev ? [2 * x - prev[0], 2 * y - prev[1]] : [x, y]), bx + num(), by + num(), bx + num(), by + num()); break;
      case "Q": {
        const qx = bx + num(), qy = by + num(), px = bx + num(), py = by + num();
        cubic(x + (2 / 3) * (qx - x), y + (2 / 3) * (qy - y), px + (2 / 3) * (qx - px), py + (2 / 3) * (qy - py), px, py);
        lc = null;
        break;
      }
      case "A": arc(num(), num(), num(), num(), num(), bx + num(), by + num()); break;
      case "Z": {
        sub.c = true;
        const l = sub.v.length - 1;
        if (l > 0 && Math.hypot(sub.v[l][0] - sub.v[0][0], sub.v[l][1] - sub.v[0][1]) < 1e-6) {
          sub.i[0] = sub.i[l];
          sub.v.pop(), sub.i.pop(), sub.o.pop();
        }
        (x = sx), (y = sy);
        break;
      }
      default: throw new Error(`unsupported path command ${cmd} in ${d}`);
    }
  }
  return subs;
}

// The same helpers <Sticker> draws with.
const oval = (cx, cy, rx, ry = rx) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const box = (x, y, w, h, r) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

// 2D affine matrices [a b c d e f], as in SVG.
const mul = (A, B) => [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]];
const T = (x, y) => [1, 0, 0, 1, x, y];
const S = (s) => [s, 0, 0, s, 0, 0];
const R = (deg, cx, cy) => {
  const r = (deg * Math.PI) / 180;
  return mul(T(cx, cy), mul([Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), 0, 0], T(-cx, -cy)));
};
const lin = (m, [x, y]) => [m[0] * x + m[2] * y, m[1] * x + m[3] * y];
const ap = (m, p) => lin(m, p).map((v, j) => v + m[4 + j]);

/* ---------- Lottie building blocks ---------- */

const st = (k) => ({ a: 0, k });
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.replace(/^#(\w)(\w)(\w)$/, "#$1$1$2$2$3$3").slice(i, i + 2), 16) / 255).concat(1);
const tr = (p = [0, 0]) => ({ ty: "tr", p: st(p), a: st([0, 0]), s: st([100, 100]), r: st(0), o: st(100), sk: st(0), sa: st(0) });
const group = (nm, it) => ({ ty: "gr", nm, it: [...it, tr()] });
const fill = (c, o = 100) => ({ ty: "fl", c: st(rgb(c)), o: st(o), r: 1 });
const stroke = (c, w, dash) => ({
  ty: "st", c: st(rgb(c)), o: st(100), w: st(w), lc: 2, lj: 2, ml: 4,
  ...(dash && { d: [{ n: "d", nm: "dash", v: st(dash[0]) }, { n: "g", nm: "gap", v: st(dash[1]) }, { n: "o", nm: "offset", v: st(0) }] }),
});
const repeater = (n, [dx, dy]) => ({ ty: "rp", nm: "sweep", c: st(n), o: st(1), m: 1, tr: { ...tr([dx / n, dy / n]), so: st(100), eo: st(100) } });

function paths(m, d) {
  return parse(d).map((s) => ({
    ty: "sh",
    ks: st({ c: s.c, v: s.v.map((p) => ap(m, p)), i: s.i.map((p) => lin(m, p)), o: s.o.map((p) => lin(m, p)) }),
  }));
}

/** One art element: [svg path, { f: fill, s: stroke (null = none), w: width, op: fill opacity, dash }] */
function shape(m, sw, [d, { f, s = "#000", w = W, op = 100, dash } = {}]) {
  return group("part", [...paths(m, d), ...(s ? [stroke(s, w * sw, dash?.map((x) => x * sw))] : []), ...(f ? [fill(f, op)] : [])]);
}

/** The thickness behind a face, like <Solid>: copies swept along `depth` give the black silhouette, then the shaded side. */
function rim(m, sw, { d, shade, depth }) {
  const sp = paths(m, d), dv = lin(m, depth);
  return [group("silhouette", [...sp, stroke("#000", 2 * W * sw), fill("#000"), repeater(4, dv)]), group("side", [...sp, fill(shade), repeater(16, dv)])];
}
const solid = (d, f, shade, depth = [6, 5]) => ({ rim: [{ rim: { d, shade, depth } }], face: [[d, { f }]] });

/* ---------- motion ---------- */

// A track point is [frame, value, { m: slope per frame (0 = an eased extreme), i/o: in/out handle length, 0–1 }].
const P = ([t, v, { m = 0, i = 0.5, o = 0.5 } = {}]) => ({ t, v: [v].flat(), m: [m].flat(), i, o });

function keys(points) {
  const k = points.map(P).map((p, n, all) => {
    const q = all[n + 1];
    if (!q) return { t: p.t, s: p.v };
    const dt = q.t - p.t, dv = (j) => q.v[j] - p.v[j];
    return {
      t: p.t,
      s: p.v,
      o: { x: p.v.map(() => p.o), y: p.v.map((_, j) => (dv(j) ? (p.o * (p.m[j] ?? p.m[0]) * dt) / dv(j) : 0)) },
      i: { x: p.v.map(() => 1 - q.i), y: p.v.map((_, j) => (dv(j) ? 1 - (q.i * (q.m[j] ?? q.m[0]) * dt) / dv(j) : 1)) },
    };
  });
  return { a: 1, k };
}

const at = (dt) => ([t, ...rest]) => [t + dt, ...rest];

/** idle (0..180, periodic) + hover (>180), played `d` frames late: the previous loop's tail covers frames 0..d. */
function lag(idle, hover, d = 0) {
  const all = [...idle, ...hover];
  if (!d) return all;
  const tail = idle.slice(0, -1).map(at(d - IDLE));
  return [...tail.slice(tail.findLastIndex(([t]) => t <= 0)), ...all.map(at(d))];
}

// Body: a slow float with a hang at the top, squash at the bottom, stretch at the top, and a wobble on its own beat.
const FLOAT = [[0, 6, { i: 0.4, o: 0.55 }], [96, -6, { i: 0.8, o: 0.7 }], [IDLE, 6, { i: 0.4, o: 0.5 }]];
const SQUASH = [[0, [104, 96, 100], { i: 0.4, o: 0.55 }], [96, [97, 104, 100], { i: 0.8, o: 0.7 }], [IDLE, [104, 96, 100], { i: 0.4, o: 0.5 }]];
// Wobble peaks at 40 and 130; frames 0/180 sit mid-swing, where a cosine through those peaks has this value and slope.
const W0 = 6 * Math.cos((5 * Math.PI) / 9), WM = -6 * (Math.PI / 90) * Math.sin((5 * Math.PI) / 9);
const WOBBLE = [[0, W0, { m: WM, i: 0.4, o: 0.4 }], [40, -6, { i: 0.55, o: 0.45 }], [130, 6, { i: 0.6, o: 0.5 }], [IDLE, W0, { m: WM, i: 0.4, o: 0.4 }]];

// Hover: sink (anticipation), pop up and flip a full turn, land past rest, then an elastic settle onto the frame-0 pose.
const HOP = [[188, 16, { i: 0.5, o: 0.15 }], [203, -46, { i: 0.6, o: 0.5 }], [216, 13, { i: 0.1, o: 0.35 }], [222, 3], [228, 8.5], [233, 5.2], [237, 6]];
const HOP_SCALE = [
  [188, [114, 86, 100], { o: 0.15 }], [195, [86, 116, 100]], [203, [102, 98, 100]], [212, [92, 110, 100], { i: 0.3 }],
  [216, [118, 84, 100], { i: 0.1, o: 0.35 }], [222, [95, 106, 100]], [228, [107, 94, 100]], [233, [102.5, 98.5, 100]], [237, [104, 96, 100]],
];
const SPIN = [[189, -14, { o: 0.45 }], [207, W0 + 372, { i: 0.35, o: 0.4 }], [215, W0 + 355], [223, W0 + 361], [231, W0 + 360]];

/** Every art layer pivots on the canvas centre. `d` makes it trail the body's float and hop (overlapping action). */
const motion = (d) => ({
  o: st(100),
  r: keys(lag(WOBBLE, SPIN)),
  p: { s: true, x: st(C), y: keys(lag(FLOAT, HOP, d).map(([t, v, e]) => [t, v + C, e])) },
  a: st([C, C, 0]),
  s: keys(lag(SQUASH, HOP_SCALE)),
});

// Sparkles: each twinkles out and back in on its own beat; on hover they burst outward, fade, and fade back in at home.
const STAR = (r) => `M0 ${-r}C0 ${-r / 4} ${r / 4} 0 ${r} 0C${r / 4} 0 0 ${r / 4} 0 ${r}C0 ${r / 4} ${-r / 4} 0 ${-r} 0C${-r / 4} 0 0 ${-r / 4} 0 ${-r}Z`;
const BEATS = [18, 78, 128];

function sparkle([x, y, r], n) {
  const b = BEATS[n], s = 2 * n, len = Math.hypot(x - C, y - C), [ux, uy] = [(x - C) / len, (y - C) / len];
  const burst = (h, u) => [[186 + s, h - 6 * u], [199 + s, h + 46 * u, { i: 0.6, o: 0.4 }], [211 + s, h + 64 * u], [212 + s, h], [END, h]];
  const uni = (v) => [v, v, 100];
  return {
    shapes: [group("sparkle", [...paths([1, 0, 0, 1, 0, 0], STAR(r)), stroke("#000", Math.max(4.5, r * 0.26)), fill("#FFFFFF")])],
    ks: {
      o: keys([[0, 100], [IDLE, 100], [199 + s, 100], [211 + s, 0], [226, 0], [233, 100], [END, 100]]),
      r: keys([[0, 0], [b, 0], [b + 10, 45, { i: 0.2 }], [b + 18, -45], [b + 36, 0], [IDLE, 0], [199 + s, 70], [211 + s, 90], [212 + s, 0], [END, 0]]),
      p: { s: true, x: keys([[0, x], [IDLE, x], ...burst(x, ux)]), y: keys([[0, y], [IDLE, y], ...burst(y, uy)]) },
      a: st([0, 0, 0]),
      s: keys(
        [[0, 100], [b, 100], [b + 10, 0, { i: 0.2 }], [b + 18, 0], [b + 28, 118], [b + 36, 100], [IDLE, 100],
          [186 + s, 80], [199 + s, 135], [211 + s, 0], [226, 0], [235, 112], [END, 100]].map(([t, v, e]) => [t, uni(v), e]),
      ),
    },
  };
}

/* ---------- the stickers (same art and colours as src/components/sticker.tsx) ---------- */

const Y = ["#FFD731", "#E9A400"], O = ["#FF5A1F", "#C23A07"], V = ["#5240E0", "#2E1F9E"];
const GLINT = { s: "#fff", w: 4.5 };
const ROCKET = "M50 6C67 19 73 42 68 72H32C27 42 33 19 50 6Z";
const CHECK = "M31 48l11 11 22-24";
const face = solid(oval(45, 46, 37, 40), Y[0], Y[1], [9, 4]);
const tick = solid(box(12, 12, 70, 70, 18), "#55DB9C", "#1FA463");
const lid = solid(box(16, 6, 66, 52, 6), V[0], V[1], [5, 4]);
const base = solid("M12 59h74l12 17H0Z", "#E9CCFF", "#B98AE6", [0, 6]);
const code = (x, y, w, f) => [box(x, y, w, 3.6, 1.8), { f, s: null }];

// Layers bottom to top: [name, frames it trails the body by, elements]. Sparkles: [x, y, radius] on the 400px canvas.
const ICONS = {
  rocket: {
    m: mul(R(40, 50, 50), mul(T(2, 2), S(0.96))),
    sparkles: [[345, 72, 22], [84, 110, 16], [332, 300, 16]],
    layers: [
      ["fins", 0, [
        ["M34 50C22 56 17 68 18 82l16-9Z", { f: O[0] }],
        ["M66 50c12 6 17 18 16 32l-16-9Z", { f: O[1] }],
        ["M41 76h18c0 9-4 16-9 23-5-7-9-14-9-23Z", { f: Y[0] }],
        ["M46 76h8c0 5-2 9-4 13-2-4-4-8-4-13Z", { f: O[0], s: null }],
        ["M37 70h26l-3 8H40Z", { f: V[0] }],
      ]],
      ["body", 0, [
        [ROCKET, { f: "#fff" }],
        ["M50 6C67 19 73 42 68 72H59C62 50 60 26 50 6Z", { f: "#C9D3E3", s: null }],
        ["M50 6C57.6 11.9 63.1 19.7 66.3 29.4Q50 35 33.7 29.4C36.9 19.7 42.4 11.9 50 6Z", { f: O[0] }],
        ["M50 6C57.6 11.9 63.1 19.7 66.3 29.4Q61.4 31.1 56.5 31.8C56 22 54.5 13 50 6Z", { f: O[1], s: null }],
        [`${ROCKET}M33.7 29.4Q50 35 66.3 29.4`],
      ]],
      ["symbol", 2, [[oval(50, 46, 10), { f: "#fff" }], [oval(50, 46, 6), { f: "#4DA2FF" }], ["M46.5 44a4.5 4.5 0 0 1 3-3", { s: "#fff", w: 2 }]]],
      ["shine", 1, [["M44 14c-2 3-3.5 6-4.5 10", { s: "#fff", w: 3 }]]],
    ],
  },
  smiley: {
    m: S(1),
    sparkles: [[332, 88, 24], [60, 140, 16], [326, 304, 17]],
    layers: [
      ["rim", 0, face.rim],
      ["face", 0, face.face],
      ["symbol", 2, [
        [oval(34, 40, 4.5, 6.5), { f: "#000" }],
        [oval(56, 40, 4.5, 6.5), { f: "#000" }],
        [oval(35.4, 37.6, 1.6), { f: "#fff", s: null }],
        [oval(57.4, 37.6, 1.6), { f: "#fff", s: null }],
        [oval(23, 54, 5, 3), { f: O[0], op: 40, s: null }],
        [oval(67, 54, 5, 3), { f: O[0], op: 40, s: null }],
        ["M29 53h32c0 10-7 17-16 17s-16-7-16-17Z", { f: "#000" }],
        ["M39 65.5c3.5-4 8.5-4 12 0-3.5 3-8.5 3-12 0Z", { f: O[0], s: null }],
      ]],
      ["shine", 1, [["M17 37.7A29 32 0 0 1 35.1 15.9", GLINT]]],
    ],
  },
  laptop: {
    m: S(1),
    sparkles: [[350, 92, 22], [56, 66, 15], [336, 318, 16]],
    layers: [
      ["rim", 0, lid.rim],
      ["face", 0, lid.face],
      ["symbol", 1, [
        [box(23, 13, 52, 38, 2.5), { f: "#000" }],
        code(28, 18, 10, O[0]), code(41, 18, 15, "#4DA2FF"), code(33, 25, 18, "#55DB9C"), code(54, 25, 7, Y[0]),
        code(33, 32, 10, "#4DA2FF"), code(46, 32, 18, O[0]), code(28, 39, 17, "#E9CCFF"),
        [box(48, 39, 3, 3.6, 0), { f: "#fff", s: null }],
        [oval(49, 9.5, 1.2), { f: "#000", s: null }],
      ]],
      ["shine", 1, [["M56 13h10L46 51H36Z", { f: "#fff", op: 14, s: null }]]],
      ["base", 0, [
        ...base.rim, ...base.face,
        ["M15 63h68M11 67.5h76", { w: 2.5, dash: [5, 3] }],
        ["M38 70.5h22l1.5 3.5h-25Z", { f: "#B98AE6", w: 2.5 }],
      ]],
    ],
  },
  check: {
    m: R(-8, 47, 47),
    sparkles: [[334, 92, 22], [58, 128, 16], [324, 322, 17]],
    layers: [
      ["rim", 0, tick.rim],
      ["face", 0, tick.face],
      ["symbol", 2, [[CHECK, { w: W * 4 }], [CHECK, { s: "#fff", w: W * 2 }]]],
      ["shine", 1, [["M21 44v-8a15 15 0 0 1 15-15h6", GLINT]]],
    ],
  },
};

function lottie(name, { m, layers, sparkles }) {
  const M = mul(mul(T(OFF, OFF), S(K)), m), sw = K * Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));
  const art = layers.map(([nm, d, els]) => ({
    nm,
    ks: motion(d),
    // Later elements paint on top, so they go first in Lottie's item order.
    shapes: els.flatMap((e) => (e.rim ? rim(M, sw, e.rim) : [shape(M, sw, e)])).reverse(),
  }));
  const all = [...art, ...sparkles.map((s, n) => ({ nm: `sparkle ${n + 1}`, ...sparkle(s, n) }))].reverse();
  return {
    v: "5.12.2", fr: 60, ip: 0, op: END, w: SIZE, h: SIZE, nm: name, ddd: 0, assets: [],
    markers: [{ tm: 0, cm: "idle", dr: IDLE }, { tm: IDLE, cm: "hover", dr: END - IDLE }],
    layers: all.map((l, n) => ({ ddd: 0, ind: n + 1, ty: 4, sr: 1, ao: 0, ip: 0, op: END, st: 0, bm: 0, ...l })),
  };
}

const round = (_, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v);
const out = Object.fromEntries(Object.entries(ICONS).map(([n, icon]) => [n, JSON.stringify(lottie(n, icon), round)]));
fs.mkdirSync("public/lottie", { recursive: true });
for (const [n, json] of Object.entries(out)) fs.writeFileSync(`public/lottie/${n}.json`, json);

const demo = fs.readFileSync("scripts/lottie-demo.template.html", "utf8").replace("/*DATA*/{}", `{${Object.entries(out).map(([n, j]) => `${n}:${j}`).join(",\n")}}`);
fs.writeFileSync("docs/lottie-demo.html", demo);
console.log(Object.entries(out).map(([n, j]) => `${n}: ${(j.length / 1024).toFixed(1)} KB`).join(", "));
