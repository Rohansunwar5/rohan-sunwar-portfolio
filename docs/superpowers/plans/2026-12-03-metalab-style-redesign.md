# Metalab-style Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the portfolio's shadcn and Magic UI design system with a Metalab-style system (dark tokens, serif and sans type, GSAP motion, layered depth), rewrite the content from `resume.txt`, and restyle the blog.

**Architecture:**
- Semantic CSS-variable tokens in `globals.css` (dark default, with `data-theme="invert"` for light sections) are exposed to Tailwind.
- A single GSAP module registers plugins.
- A Lenis provider keeps smooth scroll in sync with ScrollTrigger.
- Server components do the data and asset resolution and pass resolved assets to small client components that own the motion.
- All text is server-rendered. JS only adds the hidden starting states for animations.

**Tech Stack:** Next.js 14.2.4 App Router, React 18, TypeScript, Tailwind 3.4, `gsap` 3.15 (ScrollTrigger, SplitText, Draggable, InertiaPlugin), `@gsap/react` 2.1, `lenis` 1.3, `next/font/google`, Node 24's built-in `node --test` for pure logic.

**Spec:** `docs/superpowers/specs/2026-12-03-metalab-style-redesign-design.md`. Read it first; this plan argues from it.

## Global Constraints

- **Package manager:** npm only. Delete `pnpm-lock.yaml`.
- **No git commits** unless Rohan asks. There are no commit steps in this plan.
- **Never copy Metalab's brand:** no name, logo, copy, client names, imagery or font files.
- **Fonts** (all via `next/font/google`): Newsreader (variable, `axes: ["opsz"]`), Inter (variable), JetBrains Mono (variable).
- **Tokens** use the exact hex values in the spec's Tokens table. `text-subtle` is `#938F94` on dark.
- **Motion tokens:** `power3.out` for reveals, `power4.inOut` for transitions. Durations 0.3s, 0.6s and 1.2s, stagger 0.08s. CSS easing `cubic-bezier(0.215,0.61,0.355,1)`.
- **No content hidden before JS runs.** All text is in the SSR HTML. Animations set hidden starting states from JS only.
- **Under `(prefers-reduced-motion: reduce)`, none of these run:** preloader, Lenis, parallax or scrub, mask reveals, custom cursor, ticker motion, page transition, or video autoplay.
- **Below 768px:** parallax distances are halved. On coarse pointers: no custom cursor, no hover preview, no Draggable (native swipe only).
- **Copy rules:**
  - Never publish the phone number.
  - "Associate Product Manager" is the target role, never his current title.
  - Arohance runs "Apr 2025 – Present".
  - Darkmap, Gujarat Police and Kanad S.H.I.E.L.D. 2026 (2nd of 500) are named.
- **Copy source** is `../resume.txt`, at `d:\portoflio\resume.txt`.
- **Stopping points:** stop for Rohan's review after Task 5 (stages 1–2) and after Task 10 (stage 3).

## Review Focus

1. **Reduced motion, or JS disabled:** every heading, paragraph and link must be visible and static. Pinned by the SSR check in Task 3 and the final check in Task 12.
2. **Missing optional assets** (no hero art, no Tazmify or KRIA screenshots, no videos): the page must render placeholders, not crash or show broken images. Pinned by `assets.test.ts` (Task 2) and the build in Task 6.
3. **Touch and coarse pointers:**
   - no custom cursor is shown
   - the drag row swipes natively
   - hover previews never block a tap
   - every hover-only effect has a working link underneath

   Pinned by the checks in Tasks 4, 8 and 9.
4. **Keyboard users:**
   - Menu: focus is trapped, Esc closes it, and focus returns to the Menu button.
   - Work rows and drag cards are real focusable links.

   Pinned by Task 4 Step 5 and Task 9 Step 4.
5. **Client-side navigation between `/` and `/blog`:** no duplicated ScrollTriggers, tickers or Lenis instances; scroll position resets; and the entry wipe doesn't leave an overlay. Pinned by Task 5 Step 4 and Task 11 Step 4.

---

## File map

| Path | Responsibility |
|---|---|
| `src/app/globals.css` | Tokens (dark and invert), base styles, type utilities, preloader-hiding rules, code-block styles |
| `tailwind.config.ts` | Tokens → Tailwind colours, font families, font-size scale, easing |
| `src/app/layout.tsx` | Fonts, metadata, preloader inline script, shell composition, footer curtain |
| `src/app/template.tsx` | Entry page transition |
| `src/app/page.tsx` | Home composition. Resolves assets on the server and passes them to sections. |
| `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` | Restyled blog |
| `src/data/resume.ts` | Pure content data, no JSX (replaces `resume.tsx`) |
| `src/data/resume.test.ts` | Content-rule checks |
| `src/data/blog.ts` | Unchanged except for a single light shiki theme |
| `src/lib/assets.ts`, `src/lib/assets.test.ts` | `resolveAsset()` |
| `src/lib/local-time.ts`, `src/lib/local-time.test.ts` | `formatLocalTime()` |
| `src/lib/utils.ts` | Kept as is (`cn`, `formatDate`) |
| `src/components/icons.tsx` | Kept as is |
| `src/components/motion/gsap.ts` | Plugin registration and motion constants |
| `src/components/motion/smooth-scroll.tsx` | Lenis provider plus `useLenis()` |
| `src/components/motion/parallax.tsx` | `<Parallax>` depth wrapper |
| `src/components/motion/mask-text.tsx` | `<MaskText>` line reveal |
| `src/components/media.tsx` | `<Media>` renders a video, an image, or a placeholder |
| `src/components/pill.tsx` | `<Pill>` |
| `src/components/shell/local-time.tsx` | Live `BLR 10:36 AM` |
| `src/components/shell/site-header.tsx`, `src/components/shell/menu.tsx` | Header and dialog menu |
| `src/components/shell/cursor.tsx` | Custom cursor |
| `src/components/shell/preloader.tsx` | Preloader |
| `src/components/shell/site-footer.tsx` | Footer with CTA |
| `src/components/sections/hero.tsx` | Hero |
| `src/components/sections/stat-rows.tsx` | Stat rows |
| `src/components/sections/description-rows.tsx` | Description rows |
| `src/components/sections/work-list.tsx` | Work list |
| `src/components/sections/parallax-grid.tsx` | Parallax grid |
| `src/components/sections/drag-row.tsx` | Drag row |
| `src/components/sections/large-ticker.tsx` | Large ticker |
| `src/components/sections/list-columns.tsx` | List columns |

---

### Task 1: Delete the old system and lay down tokens, fonts and Tailwind

**Files:**
- **Delete:**
  - `src/components/ui/`, `src/components/magicui/`
  - `src/components/mode-toggle.tsx`, `theme-provider.tsx`, `navbar.tsx`
  - `src/components/resume-card.tsx`, `project-card.tsx`, `hackathon-card.tsx`
  - `src/components/mdx.tsx` (unreferenced)
  - `components.json`, `pnpm-lock.yaml`
- **Rewrite:** `src/app/globals.css`, `tailwind.config.ts`, `src/app/layout.tsx`, and `src/app/page.tsx` (a temporary specimen)
- **Modify:** `package.json`, `src/app/blog/page.tsx` (strip `BlurFade` only), `tsconfig.json`

**Interfaces:**
- **Produces Tailwind colours:**
  - `bg`, `bg-subtle`, `bg-highlight`, `fg`, `text-regular`, `text-subtle`
  - `border-bold`, `border-subtle`, `border-highlight`, `button-bg`
  - `purple`, `dark-purple`, `cool-grey`
- **Produces fonts:** `font-serif` (`var(--font-serif)`), `font-sans` (`var(--font-sans)`), `font-mono` (`var(--font-mono)`).
- **Produces font sizes:** `text-display-xl`, `display-l`, `display-m`, `serif-s`, `sans-giant`, `body-l`, `body`, `small`, `label`, and the easing `ease-out-expo` (= `cubic-bezier(0.215,0.61,0.355,1)`).
- **Produces** `[data-theme="invert"]`, which swaps every semantic token to its light value.

- [ ] **Step 1: Swap dependencies**

```bash
npm uninstall framer-motion next-themes @radix-ui/react-avatar @radix-ui/react-separator @radix-ui/react-tooltip @radix-ui/react-slot @radix-ui/react-icons class-variance-authority tailwindcss-animate react-markdown
npm install gsap@^3.15 @gsap/react@^2.1 lenis@^1.3
```

Then delete `pnpm-lock.yaml` and add `"test": "node --test \"src/**/*.test.ts\""` to `scripts`. Keep `lucide-react`, because `icons.tsx` uses it.

- [ ] **Step 2: Delete the old components** listed under **Files**.

- [ ] **Step 3: Write tokens in `globals.css`**
  - Define tokens as space-separated RGB channels so Tailwind's `/<alpha-value>` works, e.g. `--bg: 0 0 0; --fg: 255 255 255; --text-subtle: 147 143 148;`.
  - `--button-bg` is a full value: `rgba(185,185,185,.2)`.
  - Put the dark values on `:root` and the invert values on `[data-theme="invert"]`, exactly as in the spec table.
  - The body is `bg-bg text-text-regular font-sans antialiased`.
  - Add `.label { @apply font-mono text-label uppercase; }`.
  - Pre blocks: `overflow-x:auto; padding:1rem 0; border-radius:8px`.

- [ ] **Step 4: Write `tailwind.config.ts`**
  - Remove `darkMode` and the `tailwindcss-animate` plugin. Keep `@tailwindcss/typography`.
  - Colours map to `rgb(var(--token) / <alpha-value>)`, with `button-bg: "var(--button-bg)"`. The brand constants (`purple #584DFF`, `dark-purple #100037`, `cool-grey #EDF1F5`) are literal values.
  - Font sizes (`[size, {lineHeight, letterSpacing, fontWeight}]`):

    | Token | Size | Line height | Letter-spacing | Weight | Face |
    |---|---|---|---|---|---|
    | `display-xl` | `clamp(3.5rem, 2rem + 7.5vw, 9rem)` | 1 | -0.02em | 260 | |
    | `display-l` | `clamp(2.75rem, 2.2rem + 2vw, 4rem)` | 1.15 | -0.015em | 300 | |
    | `display-m` | `clamp(2rem, 1.6rem + 1.4vw, 2.75rem)` | 1.18 | -0.02em | 240 | |
    | `serif-s` | `1.375rem` | 1.2 | | | |
    | `sans-giant` | `clamp(5rem, 2rem + 11vw, 12.5rem)` | 1 | -0.04em | | |
    | `body-l` | `clamp(1.125rem, 1rem + .4vw, 1.25rem)` | 1.45 | | | |
    | `body` | `1rem` | 1.5 | | | |
    | `small` | `.8125rem` | 1.4 | | | |
    | `label` | `.75rem` | 1.3 | .02em | | |

  - `transitionTimingFunction: { "out-expo": "cubic-bezier(0.215,0.61,0.355,1)" }`.

- [ ] **Step 5: Rewrite `layout.tsx`**
  - Load Newsreader (`variable: "--font-serif"`, `axes: ["opsz"]`), Inter (`--font-sans`) and JetBrains Mono (`--font-mono`).
  - The body has no `max-w-*` and no `ThemeProvider` or `TooltipProvider`; it renders `children` only, for now.
  - Keep the current metadata.

- [ ] **Step 6: Stub the pages**
  - In `blog/page.tsx`, replace the `BlurFade` wrappers with plain elements.
  - Make `page.tsx` a temporary specimen: `<h1 className="font-serif text-display-xl text-fg">Rohan Sunwar</h1>`, one `label`, one `body` paragraph, and a `data-theme="invert"` block.

- [ ] **Step 7: Allow `.ts` imports in tests.** Add `"allowImportingTsExtensions": true` to `tsconfig.json` `compilerOptions`. It's valid because `noEmit` is already `true`.

- [ ] **Step 8: Verify**

| Run | Expected |
|---|---|
| `npm run build` | Exit 0 |
| `npm run lint` | No errors |
| `grep -rE "framer-motion\|next-themes\|@radix-ui\|class-variance-authority\|tailwindcss-animate\|magicui\|components/ui/\|react-markdown" src package.json` | No output |

---

### Task 2: Content data and asset resolver

**Files:**
- **Create:** `src/data/resume.ts`, `src/data/resume.test.ts`, `src/lib/assets.ts`, `src/lib/assets.test.ts`
- **Delete:** `src/data/resume.tsx`
- **Modify:** `src/app/layout.tsx` (metadata from the new `DATA`), `src/app/blog/[slug]/page.tsx` (import path)
- **Move:**
  - `public/Synthify.png` → `public/projects/synthify.png`
  - `public/projects/ksherbidi.png` → `public/projects/ksheerabdhi.png`
- **Delete:** the template images listed in the spec's Data section, after `grep -r "<name>" src` shows each is unreferenced.

**Interfaces:**
- **Produces** `src/data/resume.ts`. It has **no imports** (it must run under plain `node --test`):

```ts
export type Social = { name: string; url: string; icon: "github" | "linkedin" | "x" | "email" };
export type Stat = { value: string; label: string; caption?: string };
export type Role = { company: string; title: string; location: string; start: string; end: string;
  statement: string; body: string; slot?: string };        // slot = asset slot for row media
export type Project = { slug: string; title: string; type: string; year: string; description: string;
  featured: boolean; links: { label: string; href: string }[] }; // media slot is always `projects/${slug}`
export type SkillGroup = { label: string; items: string[] };
export type Education = { school: string; degree: string; start: string; end: string };
export const DATA: {
  name: string; initials: string; url: string; location: string; timezone: "Asia/Kolkata";
  headline: [string, string];   // hero, two lines, e.g. ["Product-minded", "engineer"]
  intro: string; summary: string; description: string; email: string;
  social: Social[]; stats: Stat[]; work: Role[]; projects: Project[];
  skills: SkillGroup[]; education: Education[];
};
```

- `url` is `process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"`. Never use a made-up domain.
- **Projects, in order:**
  - Featured: `tazmify`, `kria`, `synthify`. Synthify keeps its live and GitHub links.
  - Client: `daadis`, `urbanvana`, `kultivated-karats`, `ksheerabdhi`, `synergy`, `shalicon`, `nomads-lane`. Keep the existing descriptions and links.
- **Stats:** the four from the spec's Numbers section.
- **Work:** Arohance, Workplay Studio, Darkmap, written from `resume.txt`.
- **Role `slot` values:**

  | Role | `slot` | Why |
  |---|---|---|
  | Arohance | `"projects/kria"` | KRIA was built at Arohance |
  | Workplay Studio | `"art/work-workplay"` | |
  | Darkmap | `"art/work-darkmap"` | |

  Each falls back to a placeholder until a file exists. Callers resolve with `role.slot ? resolveAsset(role.slot) : null`.

- **Produces** `src/lib/assets.ts`:

```ts
export type Asset =
  | { kind: "video"; src: string; webm?: string; poster?: string }
  | { kind: "image"; src: string };
export function resolveAsset(slot: string, publicDir?: string): Asset | null;
```

- **Lookup order:**
  1. `<slot>.mp4` gives a video. Add `webm` if `<slot>.webm` exists, and `poster` from the first still found.
  2. Otherwise the first of `.webp`, `.png`, `.jpg` gives an image.
  3. Otherwise `null`.
- `src` paths are URL paths starting with `/` and always use forward slashes, including on Windows.
- `publicDir` defaults to `path.join(process.cwd(), "public")`.

- [ ] **Step 1: Write the failing tests**

`src/lib/assets.test.ts` uses `node:test`, `node:assert/strict`, `fs.mkdtempSync` and `os.tmpdir()`:

| Test | Assertion |
|---|---|
| `"returns null when nothing exists"` | `resolveAsset("art/hero", dir)` is `null` |
| `"prefers webp over png"` | With `art/hero.webp` and `art/hero.png` present: `{ kind: "image", src: "/art/hero.webp" }` |
| `"falls back to png"` | With only `projects/x.png`: `{ kind: "image", src: "/projects/x.png" }` |
| `"video wins with webm and poster"` | With `a.mp4`, `a.webm` and `a.webp`: `{ kind: "video", src: "/a.mp4", webm: "/a.webm", poster: "/a.webp" }` |

`src/data/resume.test.ts`:

| Test | Assertion |
|---|---|
| `"no phone number"` | `!JSON.stringify(DATA).includes("7364071493")` |
| `"no template leftovers"` | The JSON includes none of `dillion.io`, `uwaterloo`, `buildspace`, `nvidia.com`, `Confidential` |
| `"Arohance is current"` | `DATA.work[0]` is `{company: "Arohance", end: "Present"}` |
| `"Darkmap named"` | `DATA.work.some(r => r.company === "Darkmap")` |
| `"APM is a target, not a title"` | `/moving into product/i.test(DATA.description)` and `!/^Associate Product Manager/.test(DATA.description)` |
| `"projects"` | Featured slugs are `["tazmify","kria","synthify"]` and there are 7 non-featured |
| `"education"` | `DATA.education.length === 2` |

Import with `.ts` extensions: `import { DATA } from "./resume.ts"`.

- [ ] **Step 2: Confirm the failure.** Run `npm test`. Expected: FAIL (modules not found).

- [ ] **Step 3: Implement**
  - Write `resolveAsset` with `fs.existsSync`.
  - Write `resume.ts` with the copy drafted from `resume.txt`, following the Global Constraints copy rules.
  - Update `layout.tsx` metadata to use `DATA.name`, `DATA.description` and `DATA.url`.
  - In `blog/[slug]/page.tsx`, change `@/data/resume` to the new module (the path stays the same; only the extension changes).
  - Move and rename the images. Delete the unreferenced template images.

- [ ] **Step 4: Verify**

| Run | Expected |
|---|---|
| `npm test` | All pass |
| `npm run build` | Exit 0 |

---

### Task 3: Motion core

**Files:**
- **Create:** `src/components/motion/gsap.ts`, `smooth-scroll.tsx`, `parallax.tsx`, `mask-text.tsx`
- **Modify:** `src/app/layout.tsx` (wrap `children` in `<SmoothScroll>`), `src/app/page.tsx` (use both on the specimen)

**Interfaces:**
- **`gsap.ts`** (`"use client"`):
  - Registers `useGSAP`, `ScrollTrigger`, `SplitText`, `Draggable` and `InertiaPlugin` once.
  - Re-exports `gsap`, `ScrollTrigger`, `SplitText`, `Draggable` and `useGSAP`.
  - Exports `MOTION_OK = "(prefers-reduced-motion: no-preference)"`, `REDUCED = "(prefers-reduced-motion: reduce)"`, `MOBILE = "(max-width: 767px)"`, `FINE_POINTER = "(hover: hover) and (pointer: fine)"`, `EASE = { out: "power3.out", inOut: "power4.inOut" }`, `DUR = { ui: 0.3, m: 0.6, reveal: 1.2 }` and `STAGGER = 0.08`.
- **`SmoothScroll({ children })`** and **`useLenis(): Lenis | null`**. Lenis is created only when `MOTION_OK` matches.
- **`Parallax`**:

```ts
Parallax({ to, from = 0, scale, fade, start = "top bottom", end = "bottom top", className, children }:
  { to: number; from?: number; scale?: [number, number]; fade?: boolean; start?: string; end?: string;
    className?: string; children: React.ReactNode }): JSX.Element
```

  - It animates `yPercent` from `from` to `to`, plus `scale` and opacity 1 → 0 when set, with `scrub: true`.
  - The **trigger is the element's parent**.
  - `from` and `to` are multiplied by 0.5 under `MOBILE`, and the whole thing is skipped under `REDUCED`. Use `gsap.matchMedia()` inside `useGSAP`.
- **`MaskText({ as = "p", className, children })`**, where `children: string`:
  - Under `MOTION_OK` only: `SplitText.create(el, { type: "lines", mask: "lines", autoSplit: true, onSplit: self => gsap.from(self.lines, { yPercent: 100, duration: DUR.reveal, ease: EASE.out, stagger: STAGGER, scrollTrigger: { trigger: el, start: "top 85%", once: true } }) })`.
  - Return the tween from `onSplit` so `autoSplit` can revert it.

- [ ] **Step 1: Write `gsap.ts` and `SmoothScroll`**

This is the integration that is easy to get wrong:

```ts
const lenis = new Lenis({ smoothWheel: true, syncTouch: false, anchors: true });
lenis.on("scroll", ScrollTrigger.update);
const tick = (t: number) => lenis.raf(t * 1000);
gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
// cleanup: gsap.ticker.remove(tick); lenis.destroy();
```

Import `"lenis/dist/lenis.css"` in the provider.

- [ ] **Step 2: Write `Parallax` and `MaskText`** to the signatures above.

- [ ] **Step 3: Exercise them on the specimen page.** Put a `MaskText` paragraph in it, and a tall section with a `Parallax to={-20}` child.

- [ ] **Step 4: SSR check (Review Focus 1)**
  1. Build, then run `npx next start -p 3100` in the background.
  2. `curl -s http://localhost:3100 | grep -c "Rohan Sunwar"`. Expected: ≥ 1.
  3. `curl -s http://localhost:3100 | grep -cE 'style="[^"]*(opacity: ?0|visibility: ?hidden)'`. Expected: `0`.
  4. Stop the server.

- [ ] **Step 5: Manual check** with `npm run dev` on desktop Chrome:
  - Wheel scrolling is smooth.
  - Lines slide up once.
  - The parallax child drifts.
  - With DevTools → Rendering → "Emulate prefers-reduced-motion: reduce" and a reload, scrolling is native, the text is visible immediately, and nothing drifts.

---

### Task 4: Pill, local time, header and menu

**Files:**
- **Create:** `src/components/pill.tsx`, `src/lib/local-time.ts`, `src/lib/local-time.test.ts`, `src/components/shell/local-time.tsx`, `site-header.tsx`, `menu.tsx`, `src/components/media.tsx`
- **Modify:** `src/app/layout.tsx` (render `<SiteHeader>`)

**Interfaces:**
- **`Pill`**:

```ts
Pill({ href, variant = "default", size = 32, className, children, ...rest }:
  { href?: string; variant?: "default" | "highlight" | "outline" | "icon"; size?: 24 | 32 | 36 } & ...)
```

  - Renders `next/link` when `href` starts with `/` or `#`, an `<a>` otherwise, and a `<button>` when there is no `href`.
  - Fill per variant: `default` is `bg-button-bg`, with hover `bg-bg-highlight`. `highlight` is `bg-bg-highlight`. `outline` is a 1px `border-border-bold`. `icon` is a square circle.
  - Horizontal padding 16px.
- **`formatLocalTime(date: Date): string`** returns `"BLR h:mm AM"` using `Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" })`. Normalise every whitespace character, including the U+202F that ICU emits, to a plain space.
- **`<LocalTime />`** (client) renders `"BLR --:--"` on the server and the first paint to avoid a hydration mismatch, then updates every 30s.
- **`Media`** (`"use client"`):

```ts
Media({ asset, alt, sizes, priority, className, fallbackLabel }:
  { asset: Asset | null; alt: string; sizes: string; priority?: boolean; className?: string; fallbackLabel?: string })
```

  - **Video:** `<video muted loop playsInline autoPlay preload="metadata" poster>` with a webm source before the mp4. If `REDUCED` matches on mount, call `pause()`.
  - **Image:** `next/image` with `fill`, `object-cover`, and the `sizes` you pass.
  - **`null`:** a `bg-bg-subtle` box with a centred `.label` showing `fallbackLabel`.
  - The parent must be `relative` with a set size.
- **`SiteHeader({ projects })`** is a server component. `projects: { slug: string; title: string; href: string; asset: Asset | null }[]`, where `href` is `/#project-<slug>`.
  - It is fixed at the top with `mix-blend-difference text-white`.
  - Left: the Menu pill. Centre: the `DATA.name` wordmark (sans). Right: `<LocalTime/>` and an icon pill (`mailto:DATA.email`, `Icons.email`).
- **`Menu({ projects })`** (client) uses a native `<dialog>` opened with `showModal()`:
  - **Open:** `gsap.fromTo(dialog, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: EASE.inOut })`.
  - **Close** (button, link click, or the `cancel` event with `preventDefault`): the reverse animation, then `dialog.close()`.
  - Call `useLenis()?.stop()` on open and `start()` on close.
  - **Links:** Work `/#work`, About `/#about`, Writing `/blog`, Contact `/#contact`. When `resumeHref` is set, add a "Resume" `Pill` (`target="_blank"`).
- **`resumeHref`:** `layout.tsx` computes `resumeHref = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf")) ? "/resume.pdf" : undefined` and passes it to `SiteHeader` → `Menu`, and to `SiteFooter`. Both components take `{ resumeHref?: string }`.
  - **Project list:** `font-serif text-serif-s`. Unhovered items sit at `opacity-30`, and the hovered or focused item at 1. A right-hand `<Media>` cross-fades to that project's asset.

- [ ] **Step 1: Write the failing test** `src/lib/local-time.test.ts`:

| Input | Expected |
|---|---|
| `new Date("2026-12-03T05:06:00Z")` | `"BLR 10:36 AM"` |
| `new Date("2026-12-03T18:30:00Z")` | `"BLR 12:00 AM"` |

- [ ] **Step 2: Confirm the failure.** Run `npm test`. Expected: the local-time tests FAIL (module missing).

- [ ] **Step 3: Implement** `formatLocalTime`, `LocalTime`, `Pill`, `Media`, `SiteHeader` and `Menu`. In `layout.tsx`, resolve the project assets on the server with `resolveAsset(\`projects/${p.slug}\`)` and pass them in.

- [ ] **Step 4: Verify.** `npm test` and `npm run build` both pass.

- [ ] **Step 5: Keyboard check (Review Focus 4)** with `npm run dev`:
  1. Tab to Menu and press Enter. The dialog opens with an animation and focus is inside it.
  2. Tab cycles within the dialog.
  3. Esc closes it with the animation, and focus is back on the Menu button.
  4. The page doesn't scroll while the menu is open.
  5. The header text stays legible over both the dark specimen and the invert block.

---

### Task 5: Cursor, preloader, page transition and footer, then review point 1

**Files:**
- **Create:** `src/components/shell/cursor.tsx`, `preloader.tsx`, `site-footer.tsx`, `src/app/template.tsx`
- **Modify:** `src/app/layout.tsx`, `src/app/globals.css`

**Interfaces:**
- **`Cursor()`** runs only when `FINE_POINTER` and `MOTION_OK` both match.
  - A small dot follows the pointer through `gsap.quickTo` (x and y, duration 0.6, `power3.out`).
  - On `pointerover`, it reads `target.closest("[data-cursor]")?.dataset.cursor`. When a label is found, it grows to a 96px outlined circle showing that label in mono.
  - It never sets `cursor: none` on `input`, `textarea` or `[contenteditable]`.
  - **Produces the `data-cursor="View" | "Drag"` attribute API** that later tasks use.
- **Preloader:**
  - Inline `<script>` in the layout `<head>`, which runs before paint: `try{if(sessionStorage.getItem("preloaded")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.preloaded=""}catch(e){}`
  - CSS: `[data-preloaded] .preloader{display:none}`, plus `<noscript><style>{".preloader{display:none}"}</style></noscript>`.
  - **`Preloader()`** renders a fixed black overlay (class `preloader`, `z-[100]`) with the `DATA.name` wordmark and a counter.
  - If `dataset.preloaded` is unset, it counts 0 → 100 over 1.0s, then wipes up (`yPercent: -100`, 0.5s, `power4.inOut`). That's 1.5s or less in total.
  - Then it sets `sessionStorage.preloaded = "1"` and `dataset.preloaded = ""`.
  - Scrolling is locked while it runs.
- **`template.tsx`** (client) skips its first mount through a module-level `let first = true`. On later mounts, under `MOTION_OK`, a fixed `bg-bg` overlay wipes from `yPercent: 0` to `-100` over 0.8s with `power4.inOut`, then unmounts.
- **`SiteFooter()`** has `id="contact"`:
  - CTA `<a href="mailto:…">` in `font-serif text-display-l` reading "Let's build something worth shipping". Its underline is a `bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:0%_1px] bg-left-bottom` that hovers to `bg-[length:100%_1px]`, with `transition-[background-size] duration-700 ease-out-expo`.
  - Below: the email, social links (`DATA.social` → `Icons[icon]`), a "Resume" `Pill` (`variant="highlight"`) when `resumeHref` is set, and a `.label` row with `<LocalTime/>` and `© {year} {DATA.name}`.
- **Footer curtain** (CSS only):
  - `layout.tsx` renders `<main className="relative z-10 bg-bg">{children}</main>` and then `<SiteFooter/>`.
  - The footer root gets `sticky bottom-0 z-0`.
  - The footer must stay shorter than `100svh`.

- [ ] **Step 1: Implement** the cursor, preloader (with the script and CSS), template and footer, and compose `layout.tsx`. Order: inline script in the head; then in the body `<Preloader/>`, `<Cursor/>`, `<SmoothScroll>` (wrapping `<SiteHeader/>`, `<main>` and `<SiteFooter/>`).

- [ ] **Step 2: Verify.** `npm run build` and `npm run lint` both pass.

- [ ] **Step 3: Manual checks** with `npm run dev`:

| Check | Expected |
|---|---|
| First load | Preloader runs once |
| Reload in the same tab | No preloader, and no black flash |
| Reduced-motion emulation | No preloader and no cursor |
| DevTools device toolbar at 390px (touch) | No custom cursor |
| Scroll to the bottom | The page slides up to reveal the footer underneath |

- [ ] **Step 4: Navigation check (Review Focus 5).** Go home → `/blog` → home three times. Expected:
  - one wipe per navigation and no leftover overlay
  - smooth scroll still works
  - DevTools console: `ScrollTrigger.getAll().length` is the same after each return home (expose it temporarily via `window.ST = ScrollTrigger` in dev, then remove)

- [ ] **Step 5: REVIEW POINT 1, so stop here.**
  1. Run `npm run dev`.
  2. Tell Rohan the tokens, type, header, menu, cursor, preloader, footer and new data are ready to look at on the specimen page.
  3. Wait for his feedback before Task 6.

---

### Task 6: Hero (depth #1)

**Files:**
- **Create:** `src/components/sections/hero.tsx`
- **Modify:** `src/app/page.tsx` (replace the specimen with real composition, starting with the hero)

**Interfaces:**
- **`Hero`** (`"use client"`):

```ts
Hero({ heroAsset, projects, headline, intro }:
  { heroAsset: Asset | null; projects: { slug: string; title: string; asset: Asset | null }[];
    headline: [string, string]; intro: string })
```

- **Layout:** full viewport (`min-h-[100svh]`), dark, and a 12-column grid with gutters of 16 and 24px.
  - **Layer 1:** `<Parallax to={10}>`. The background is `radial-gradient(60% 50% at 60% 40%, rgb(88 77 255 / .45), transparent 70%), radial-gradient(circle at 50% 50%, #100037, #000 70%)`.
  - **Layer 2:** `<Parallax to={25} scale={[1, 0.92]}>`. `<Media priority sizes="100vw">` with `heroAsset`, which shows the gradient alone if `null`. When a project pill is hovered or focused, it cross-fades over 0.6s to that project's asset.
  - **Layer 3:** `<Parallax to={45} fade>`. The `<h1>` is in `font-serif text-display-xl text-fg`. Line 2 is indented 2 columns (`md:pl-[calc(2/12*100%)]`). Each line goes through `MaskText as="span"`.
  - **Static content layer:**
    - Top-right: the `intro` in `text-small`, max-width 28ch.
    - Left column: a vertical list of `Pill size={24}`, one per project linking to `#project-<slug>`, plus a final "All work" pill linking to `#work`.
- **`page.tsx`** resolves `resolveAsset("art/hero")` and the project assets on the server.

- [ ] **Step 1: Implement** `Hero` and wire it into `page.tsx`, with the `<section id="top">` wrapper.

- [ ] **Step 2: Verify.** `npm run build` passes, and the Task 3 Step 4 SSR check finds `DATA.headline[0]` in the HTML.

- [ ] **Step 3: Asset-swap check (Review Focus 2).**
  1. Copy any project screenshot to `public/art/hero.webp`.
  2. Reload the dev server. The hero shows it with no code change.
  3. Delete the file. The hero shows the gradient fallback with no error.
  4. Scrolling away separates the three layers visibly.

---

### Task 7: Intro statement and StatRows

**Files:**
- **Create:** `src/components/sections/stat-rows.tsx`
- **Modify:** `src/app/page.tsx`

**Interfaces:**
- **`StatRows({ stats }: { stats: Stat[] })`** is a server component. Each row has a top hairline (`border-t border-border-subtle`).
  - Left: `MaskText` of `value` in `font-serif text-display-l text-fg`.
  - Right: `label` as `.label`, and `caption` as `text-small text-text-subtle`.
- **Intro section** (`id="about"`): `.label` "About", then `MaskText` of `DATA.summary` in `font-serif text-display-l text-fg`, max-width 18ch per line group (builder's call).
- **Section spacing:** `py-[140px] md:py-[180px]`. Every later section reuses this.

- [ ] **Step 1: Implement** and add both sections to `page.tsx` after the hero.
- [ ] **Step 2: Verify.** `npm run build` passes, and the SSR HTML contains `39s → 3s` and `2nd of 500`.

---

### Task 8: DescriptionRows (experience, depth #3)

**Files:**
- **Create:** `src/components/sections/description-rows.tsx`
- **Modify:** `src/app/page.tsx`

**Interfaces:**
- **`DescriptionRows`** (`"use client"`):

```ts
DescriptionRows({ rows }: { rows: { statement: string; label: string; body: string; asset: Asset | null; index: string }[] })
```

  - `label` is `"Arohance · Apr 2025 – Present"`, `index` is `"01"`, and `asset` comes from `resolveAsset(role.slot)`.
- **Each row:** a top hairline and a 12-column grid.
  - Left (columns 1–5): the statement in `font-serif text-display-m text-fg`.
  - Middle (columns 7–9): a 4:3 media frame, `relative overflow-hidden rounded-[8px]`.
  - Right (columns 10–12): `.label` and `body` in `text-small`.
  - **The image inside the frame** is 115% tall and wrapped in `<Parallax from={-7.5} to={7.5}>`.
  - **Active state:**
    - `data-active` on hover under `FINE_POINTER`.
    - Otherwise, a ScrollTrigger `onToggle` makes the row active while its centre band (`start: "top 60%"`, `end: "bottom 40%"`) is in view.
    - The frame shows by CSS `clip-path: inset(0 0 100% 0)` → `inset(0)` over 0.6s `ease-out-expo`.
    - Inactive statements use `text-text-subtle`.
  - With no asset, `Media` shows `index` as the fallback label.
- **Section:** `id="experience"`, with a `.label` heading "Experience".

- [ ] **Step 1: Implement** and add the section to `page.tsx`, mapping `DATA.work` to rows.

- [ ] **Step 2: Verify.** `npm run build` passes.

- [ ] **Step 3: Touch check (Review Focus 3).** In the 390px touch emulation, scrolling activates each row in turn with no hover needed. All text stays readable when no row is active.

---

### Task 9: WorkList, ParallaxGrid and DragRow (depth #2 and #3)

**Files:**
- **Create:** `src/components/sections/work-list.tsx`, `parallax-grid.tsx`, `drag-row.tsx`
- **Modify:** `src/app/page.tsx`

**Interfaces:**
- **`WorkList({ items })`** (client):

```ts
items: { slug: string; index: string; title: string; type: string; year: string; href: string; asset: Asset | null }[]
```

  - `href` is the project's first link, or `#` if there is none.
  - **Each row** is one `<a>` with `id="project-<slug>"` and `data-cursor="View"`: a mono index, the title in `font-serif text-display-m`, type and year as `.label`, and an arrow. Hairline dividers.
  - **Under `FINE_POINTER` and `MOTION_OK`:** a single fixed floating `Media` (about 320×240, `rounded-[8px]`) follows the pointer through `gsap.quickTo` (x and y, 0.6s, `power3.out`). It shows the hovered row's asset, fading and scaling in from 0.9 with a `rotate` of about ±3°. It has `pointer-events: none`.
  - **Section:** `id="work"`, with the `.label` "Selected work". Featured projects come first.
- **`ParallaxGrid({ assets }: { assets: { alt: string; asset: Asset }[] })`** is a server component.
  - It deals the assets round-robin into 3 columns.
  - Columns 1 and 3 are wrapped in `<Parallax to={-12}>` and column 2 in `<Parallax to={12}>`.
  - Each tile is a 4:5 `Media` with `rounded-[8px]`.
  - It renders only the projects whose asset isn't `null`.
- **`DragRow({ items })`** (client):

```ts
items: { title: string; type: string; href: string; asset: Asset | null }[]
```

  - It's a native `overflow-x-auto snap-x snap-mandatory` row with `data-cursor="Drag"`.
  - **Each card** is a focusable `<a>` about 360px wide: a 4:3 `Media` with its image in `<Parallax from={-7.5} to={7.5}>`, the title in serif, and the type as `.label`.
  - **Under `FINE_POINTER` and `MOTION_OK`:** `Draggable.create(row, { type: "scrollLeft", inertia: true, minimumMovement: 6 })`. A drag must not follow the card link; a click with no movement must. Use Draggable's `onClick`/`isDragging` or `dragClickables`, whichever passes the check in Step 4.
  - **Section:** `id="clients"`, with the `.label` "Client work".

- [ ] **Step 1: Implement** all three and add them to `page.tsx` in this order: WorkList, ParallaxGrid, DragRow.

- [ ] **Step 2: Verify.** `npm run build` passes, and the SSR HTML contains all 10 project titles.

- [ ] **Step 3: Pointer check.**
  - On desktop, hovering a work row shows the floating preview following the cursor, with the cursor reading "View".
  - At 390px touch: no floating preview, and tapping a row navigates.

- [ ] **Step 4: Drag and keyboard check (Review Focus 3 and 4).**

| Action | Expected |
|---|---|
| Desktop: drag the row | It scrolls with inertia and doesn't open a link |
| Desktop: click a card without moving | Its site opens |
| Tab | Moves card by card, scrolling each into view |
| 390px | The row swipes natively |

---

### Task 10: Ticker and capabilities, then review point 2

**Files:**
- **Create:** `src/components/sections/large-ticker.tsx`, `list-columns.tsx`
- **Modify:** `src/app/page.tsx`

**Interfaces:**
- **`LargeTicker({ text }: { text: string })`** (client), where `text` is `"Platforms · Integrations · Marketplaces · "`:
  - It renders `text` once for screen readers, with visual copies marked `aria-hidden`, in `font-sans text-sans-giant text-fg whitespace-nowrap`.
  - **Under `MOTION_OK`:** an endless `xPercent: -50` loop (`ease: "none"`, about 30s, `repeat: -1`). A ScrollTrigger on the section uses `onUpdate` to set the loop's `timeScale` from `self.getVelocity()`. Clamp it to ±6, keep the sign so scrolling up reverses it, and ease back to ±1 over 0.6s.
  - **Under `REDUCED`:** static.
- **`ListColumns({ groups, footer }: { groups: SkillGroup[]; footer?: React.ReactNode })`** is a server component.
  - Three columns on desktop, one on mobile. Each has a `.label` heading and a list in `text-body text-fg`.
  - `footer` goes in a row under a hairline.
- **Capabilities section:** `id="capabilities"` with `data-theme="invert"` and `bg-bg`. It renders `ListColumns` with `DATA.skills`, and the education entries as `footer`.

- [ ] **Step 1: Implement** both. Add them to `page.tsx` after DragRow: the ticker first, then capabilities. That completes the spec's page order.

- [ ] **Step 2: Verify**

| Run | Expected |
|---|---|
| `npm run build` | Pass |
| `npm run lint` | Pass |
| `npm test` | Pass |

- [ ] **Step 3: Visual check**
  - The ticker speeds up while scrolling and reverses when scrolling up.
  - The capabilities section is light with dark text.
  - The header stays legible over it, through the blend.

- [ ] **Step 4: REVIEW POINT 2, so stop here.** Tell Rohan the full home page is ready in `npm run dev`. Wait for his feedback before Task 11.

---

### Task 11: Blog

**Files:**
- **Modify:** `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/data/blog.ts`, `tailwind.config.ts` (typography theme)

**Interfaces:**
- **`/blog`** (dark): `section` with `pt-[180px]`, a heading "Writing" in `font-serif text-display-l text-fg`, and posts sorted newest first.
  - Each post is an `<a>` with a top hairline: the title in `font-serif text-display-m`, the date (`formatDate`) as `.label`, and the summary in `text-small`.
- **`/blog/[slug]`**:
  - The wrapper is `<article data-theme="invert" className="bg-bg">`, with a 680px measure.
  - The title is `font-serif text-display-l text-fg`, and the date is `.label`.
  - The body is `prose`, with the typography theme overridden so headings use `var(--font-serif)` at weight 300, body text uses `rgb(var(--text-regular))`, and links use `rgb(var(--fg))`.
  - Keep the JSON-LD.
- **`blog.ts`:** use `rehypePrettyCode` `theme: "min-light"` (one theme) and `keepBackground: false`.

- [ ] **Step 1: Implement.**

- [ ] **Step 2: Verify.** `npm run build` passes, and `curl` of `/blog/hello-world` on `next start` contains "Hello World".

- [ ] **Step 3: Check the light article.**
  - The `/blog/hello-world` article is light, and the code block is readable.
  - The header, menu, cursor and footer all work there.
  - Navigating back home: the Review Focus 5 expectations hold.

---

### Task 12: Final verification against "Done means"

**Files:** none new. Fix anything found in the file that owns it.

- [ ] **Step 1: Full verification**

| Run | Expected |
|---|---|
| `npm test` | Pass |
| `npm run lint` | No errors |
| `npm run build` | Exit 0 |
| The leftover grep from Task 1 Step 8 | No output |

- [ ] **Step 2: No-JS and SSR check (Review Focus 1).** With `next start` running:
  - `curl -s localhost:3100` contains every one of: the `DATA.headline` lines, `About`, all 4 stat values, `Arohance`, `Workplay Studio`, `Darkmap`, all 10 project titles, `Platforms`, every skill group label, `MCA`, and the footer CTA text.
  - The `opacity:0` grep from Task 3 returns 0.

- [ ] **Step 3: Browser checks**

| Condition | Expected |
|---|---|
| Reduced motion | No preloader, smooth scroll, parallax, reveals, cursor, ticker motion or page wipe; videos paused; everything visible |
| 390px wide | `document.documentElement.scrollWidth === 390`, no custom cursor, no pinning, drag row swipes |
| JS disabled (DevTools → Disable JavaScript) | All text and links readable, and no preloader overlay |
| `public/art/hero.webp` present | Replaces the hero fallback with no code change. Remove the file afterwards. |

- [ ] **Step 4: Report to Rohan** what passed, anything that didn't (with output), and the still-to-come items from the spec: the domain (set `NEXT_PUBLIC_SITE_URL`), Tazmify and KRIA links, resume PDF, art files, and a real blog post.
