# Portfolio redesign: Metalab-style, with layered depth

Date: 2026-12-03
Status: approved by Rohan, 2026-12-03

## Intent and why

Replace the portfolio's whole design system and rebuild the site in the visual and motion language of **Metalab** (metalab.com; Mobbin reference: https://mobbin.com/sites/metalab-a1c505d2-f898-48b0-a5b8-0e7e2357a8a3). Wherever it fits, add **layered depth**: elements moving at different speeds as you scroll.

**What Rohan wants from a reference**, in his words: *"motion, 3D scroll effects and design system too."* By "3D" he means **layered parallax: things moving at different depths as you scroll**.

**How we got here:**
- He first chose Contra Labs' *Creative Intelligence Report 2026*. Its live page could not be reached, so its motion could not be verified, and it needed about 14 custom paintings.
- He then picked **Metalab plus layered depth where it fits**.
- Metalab's live site was inspected directly (HTML, CSS and JS bundles), so the stack, tokens and easing curves below are taken from the real site rather than guessed.

**What the site says changes too.** It moves from "Full Stack Engineer" to the positioning in `../resume.txt`: Associate Product Manager (Platforms, Integrations & Marketplaces), a product-minded engineer moving into product.

### Content decisions Rohan confirmed (2026-12-03)

- **Arohance is current:** "Apr 2025 – Present", as in `resume.txt`. This overrides the "Jan 2026" end date in commit 629d4f1.
- **"Associate Product Manager" is the role he is targeting, not his current title.** The hero, intro and meta description must say he is moving into product (e.g. "Product-minded engineer, moving into product management"). Never state APM as his current title.
- **Darkmap is named publicly,** with Gujarat Police and the Kanad S.H.I.E.L.D. 2026 result (2nd of 500), as in the resume. This reverses the June rename to "Confidential Gov. Project".
- **The blog stays, with "Writing" in the menu.** Rohan will replace the template "Hello World" post with a real one. Until then it remains, and is the article used to check the light article page.

## What Metalab actually is (verified 2026-12-03)

- **Framework and libraries:** Next.js (pages router), GSAP plus ScrollTrigger, Lenis (`smoothWheel: true`, `smoothTouch: false`), Swiper, OGL (a small WebGL library), Lottie, Sanity CMS.
- **Fonts, all commercial:**
  - **PP Eiko** (light, sharp serif): display and statements, at weights 240–400.
  - **Basis Grotesque Pro** and **Suisse Int'l**: UI and body.
  - **ABC Diatype Mono**: labels.
- **Tokens:**
  - Black and white, with `--purple: #584dff` as the single highlight, plus `--dark-purple: #100037` and `--cool-grey: #edf1f5`.
  - A `neutral-0…100` grey scale.
  - Semantic tokens (`--fg`, `--bg`, `--text-bold/regular/subtle`, `--border-bold/subtle/highlight`, `--bg-subtle`, `--bg-highlight`), each with an `-invert` twin for light sections.
  - Radii 8px and 16px. Gutter 16px on mobile, 24px on desktop. Vertical section gap 140px on mobile, 180px on desktop.
  - Buttons are translucent grey pills (`rgba(185,185,185,0.2)`), 24, 32 or 36px tall.
- **Motion:**
  - GSAP eases, dominated by `power3.out` for reveals and `power4.inOut` for transitions.
  - Durations of 0.3s (UI), 0.6s, and 1.2s (reveals).
  - Smooth scroll on wheel only; touch scroll stays native.
- **Components that matter here:**
  - `Preloader` (a counter)
  - `Cursor` (custom, with a 96px "Drag"/"Hover" circle)
  - `MaskReveal`/`ContentMask` (text lines slide up out of masks)
  - `HomepageHero` (a full-bleed 3D visual, a serif headline with a staggered indent, project-name pills on the left, and a short intro top-right)
  - `Menu` with `MenuMediaPreview` (a full-screen menu that previews projects on hover)
  - `TimeComponent` (local time in the header)
  - `DescriptionRows` (the "What we do" rows: a big serif statement left, small text right, and an image revealed on hover)
  - `WorkList` with `HoverRevealImage`
  - **`ParallaxGrid`**, which is Metalab's own layered-depth component
  - `StatRows`/`VerticalStats`
  - `LargeTicker` (a giant sans marquee)
  - `ListColumns` (three columns of services)
  - `DraggableReviewGrid`
  - `PageTransition`
  - `Footer` (a large serif CTA with an animated underline)
  - `ArticleCard`/`BlogArticle`

### Mobbin references → our components

Mobbin's Metalab set is the visual source of truth. The live-site inspection above supplied the stack, tokens and eases that screenshots can't show.

| Mobbin section | What it shows | Our component |
|---|---|---|
| [Hero](https://mobbin.com/sites/sections/177ec534-65c5-4c89-933e-4f5186899564) | Dark full-bleed 3D visual. "Menu" pill top-left, wordmark centred, "CDG 10:36 AM" and a mail icon top-right. Project-name pills down the left. Serif headline "We make / interfaces" with the second line indented. Small intro paragraph top-right. | `SiteHeader`, `TimeComponent`, `HomepageHero` (our hero) |
| [What we do](https://mobbin.com/sites/sections/35ebf43a-f6bc-43a0-bdca-19b1f1f8b4e8) | Rows of large serif statements on the left and small grey text on the right, separated by hairlines. The active row shows a media frame. Below: three columns of service lists with small headings. | `DescriptionRows`, `ListColumns` |
| [Testimonials](https://mobbin.com/sites/sections/0e8d32d7-31d3-4f9c-be54-5ab77950ca30) | A giant sans line ("…to fortune 500") running edge to edge. Staggered portrait-and-quote cards. A 96px outlined "Drag" circle cursor. | `LargeTicker` (giant sans line), `DragRow` and `Cursor` (drag pattern, reused for client work) |
| [Quote](https://mobbin.com/sites/sections/60a6d4d1-a396-4f68-8045-ddc1fff74c57) | A sans quote on the left with a small name and role, and a large portrait on the right. | Not used in v1 (no testimonials yet). The layout is kept as a pattern for later. |
| [Blank capture](https://mobbin.com/sites/sections/3e24cd34-ebbc-457e-84c6-33f869130747) | An empty white frame, probably mid-transition. It confirms that light sections exist. | `data-theme="invert"` sections |

## Goals

1. Remove the current design system completely:
   - shadcn tokens and `components/ui/*`
   - Magic UI (`blur-fade`, `blur-fade-text`, `dock`)
   - `mode-toggle`, `theme-provider` and `next-themes`
   - framer-motion
   - the narrow `max-w-2xl` body column
   - `components.json`
   - the old cards (`resume-card`, `project-card`, `hackathon-card`) and `navbar`
2. Build a new design system: Metalab's token structure and motion vocabulary, with free typefaces standing in.
3. Recreate Metalab's signature interactions (listed under Motion) and add layered depth in the four places listed under **Depth**.
4. Rewrite the content from `resume.txt`.
5. Look finished **with the assets that exist today**: the 7 client screenshots plus `Synthify.png`. New assets (hero visual, Tazmify and KRIA screenshots, video loops) drop into `public/` by filename with no code change.
6. Restyle the blog (`/blog`, `/blog/[slug]`).

## Non-goals

- Case-study detail pages (`/work/[slug]`). Work items link out to live sites and repos. Add these pages once Rohan has case-study writing.
- A testimonials or review grid. Rohan has no testimonials yet. The drag interaction is reused for client work instead.
- Real WebGL (OGL) shaders. The hero fallback is layered CSS gradients; add a shader later if wanted.
- A theme toggle. The site is dark, and a few sections and blog articles use the "invert" (light) tokens. Rohan agreed to drop the toggle.
- Exit page transitions. The App Router has no exit hook, so we do entry-only transitions.
- A CMS, analytics, i18n or a contact form backend. Contact uses `mailto:`.

## Anti-goals (a failure even if it works)

- Copying Metalab's brand or content: its name, logo, wordmark, copy, client names, imagery or the purchased font files. We replicate the system and the motion, not the brand.
- Motion that gets in the way:
  - a preloader on every visit, or one longer than about 1.5s
  - scroll-jacking
  - a custom cursor that hides the native cursor where it is needed (text fields, touch devices)
- Content that exists only after JavaScript runs. All text is server-rendered and readable with JS off.
- Hover-only information. Every hover preview is decorative, and the same link and info work by tap and keyboard.
- Ignoring `prefers-reduced-motion`.

## Constraints

- Next.js 14.2.4 (App Router), React 18, TypeScript, Tailwind 3.4. Developed on Windows, Node 24.
- Both `package-lock.json` and `pnpm-lock.yaml` exist. Keep one; see Dependencies.
- No git commits unless Rohan asks.

## Approaches considered

| | Approach | Trade-off |
|---|---|---|
| A | framer-motion (already installed) | Small and present, but not what Metalab uses. Weaker at pinned and scrubbed sequences. |
| **B (picked)** | **GSAP + ScrollTrigger + Lenis** | This is what Metalab runs, and GSAP's free plugins (SplitText, Draggable, Observer) cover the text masks, drag and ticker with no extra libraries. More imperative code. |
| C | three.js for real 3D | Heavy, and not what Rohan means by "3D". |

**Reference choice:** Contra-style versus Metalab was decided above. Rohan picked Metalab plus depth.

## Design system

### Tokens

Tokens are CSS variables in `globals.css`, exposed to Tailwind as colours. **The default theme is dark.** A section with `data-theme="invert"` swaps every semantic token to its `-invert` value.

| Token | Dark (default) | Invert (light) |
|---|---|---|
| `bg` | `#000000` | `#FFFFFF` |
| `bg-subtle` | `#171717` | `#EDF1F5` |
| `bg-highlight` | `#584DFF` | `#584DFF` |
| `fg` / `text-bold` | `#FFFFFF` | `#000000` |
| `text-regular` | `#CAC5CA` | `#313033` |
| `text-subtle` | `#938F94` † | `#605D62` |
| `border-bold` | `#FFFFFF` | `#000000` |
| `border-subtle` | `#313033` | `#C7C7C7` |
| `border-highlight` | `#584DFF` | `#584DFF` |
| `button-bg` | `rgba(185,185,185,.2)` | same |

† Metalab uses `#79767A` here, which fails WCAG AA for small text on black. We use `neutral-60` (`#938F94`) instead.

Brand constants: `purple #584DFF`, `dark-purple #100037`, `cool-grey #EDF1F5`, and the `neutral-0…100` scale copied from Metalab's values.

### Type

All three faces load via `next/font/google`. Metalab's faces are commercial, so these are free stand-ins.

| Role | Ours | Stands in for | Use |
|---|---|---|---|
| Display serif | **Newsreader** (variable `wght` 200–800, `opsz`) | PP Eiko | Hero headline, statements, footer CTA, menu items. Weight 240–300, high `opsz`. |
| Sans | **Inter** (variable) | Suisse Int'l, Basis Grotesque | UI, body, giant ticker. |
| Mono | **JetBrains Mono** | ABC Diatype Mono | Labels, dates, indexes, local time. |

Scale (px; fluid between the mobile and desktop values):

| Token | Size | Face | Weight | Line height | Letter-spacing | Example |
|---|---|---|---|---|---|---|
| `display-xl` | 56 → 144 | serif | 260 | 1.0 | -0.02em | Hero headline |
| `display-l` | 44 → 64 | serif | 300 | 1.15 | -0.015em | Footer CTA, section statements |
| `display-m` | 32 → 44 | serif | 240 | 1.18 | -0.02em | Description-row titles |
| `serif-s` | 22 | serif | 400 | 1.2 | 0 | Menu items, pull quotes |
| `sans-giant` | 80 → 200 | sans | 400 | 1.0 | -0.04em | `LargeTicker` |
| `body-l` | 18 → 20 | sans | 400 | 1.45 | 0 | Intro paragraphs |
| `body` | 15 → 16 | sans | 400 | 1.5 | 0 | |
| `small` | 13 | sans | 400 | 1.4 | 0 | |
| `label` | 11 → 12 | mono | 400 | 1.3 | 0.02em, uppercase | |

Keep Tailwind's 16px root. Do **not** copy Metalab's `html { font-size: 10px }`.

### Layout and shape

- A 12-column grid, with 16px gutters on mobile and 24px on desktop and full-bleed outer margins equal to the gutter. There is no max-width container on the home page; prose maxes out at 680px.
- Section vertical gap: 140px on mobile, 180px on desktop.
- Radii: `8px` for media and cards, `16px` for large panels, and `9999px` for pills.
- **Pills:** heights 24, 32 or 36px with 16px horizontal padding, on the `button-bg` translucent grey. On hover the fill moves to `bg-highlight` purple.
- **Hairlines:** 1px in `border-subtle`.

### Motion tokens

| Token | Value | Use |
|---|---|---|
| `ease-out` | `power3.out` | Reveals |
| `ease-in-out` | `power4.inOut` | Transitions and menu |
| `dur-ui` | 0.3s | |
| `dur-m` | 0.6s | |
| `dur-reveal` | 1.2s | |
| `stagger` | 0.08s | |

CSS transitions use `cubic-bezier(0.215, 0.61, 0.355, 1)` as their equivalent of `power3.out`.

## Components

There is one file per component in `src/components/`. `cn()` (`src/lib/utils.ts`) and `icons.tsx` (social icons) stay.

### Shell

- **`SmoothScroll`**: a client provider that runs Lenis (wheel smoothing only, native touch) from GSAP's ticker and keeps ScrollTrigger in sync. It is off under reduced motion.
- **`Preloader`**:
  - A full-screen black overlay with a counter from 0 to 100 and the "Rohan Sunwar" wordmark, which then wipes up with `power4.inOut`. It lasts 1.5s or less.
  - It shows **only on the first visit per session** (`sessionStorage`) and never under reduced motion.
  - With JS off it is hidden through a `<noscript>` style, so it can never block content.
- **`Cursor`**:
  - A small dot that follows the pointer with lerp smoothing. It grows into a 96px outlined circle with a mono label ("View" over work items, "Drag" over the drag row).
  - It is only active on `(hover: hover) and (pointer: fine)` and not under reduced motion.
  - The native cursor is never hidden over text fields.
- **`SiteHeader`**: fixed, using `mix-blend-mode: difference` or the section theme so it stays legible on dark and light sections.
  - Left: a "Menu" pill.
  - Centre: a "Rohan Sunwar" sans wordmark.
  - Right: `TimeComponent` (`BLR 10:36 AM`, live Asia/Kolkata time, mono) and a circular mail-icon pill (`mailto:`).
- **`Menu`**: a full-screen overlay.
  - It opens with a `power4.inOut` clip/translate.
  - Left: nav links (Work, About, Writing, Contact) and project names in `serif-s`. Inactive items sit at 0.3 opacity, as Metalab does.
  - Right: `MenuMediaPreview`, which cross-fades to the hovered project's image.
  - It is a modal dialog: focus trap, Esc closes it, and focus returns to the Menu button.
- **`PageTransition`**: an entry-only wipe on route change through `app/template.tsx`, `power4.inOut`, 0.8s.
- **`SiteFooter`**:
  - A big serif CTA ("Let's build something worth shipping") with Metalab's underline: a background-size gradient that grows on hover (`background-size .7s`).
  - A large mailto link, social links, a mono label row with local time, and © year.
  - **Curtain reveal:** the footer sits fixed underneath and the last section scrolls up off it. This is a depth spot.

### Content blocks

- **`MaskText`**: GSAP SplitText with `mask: "lines"`.
  - Each line slides up from `yPercent: 100` with `dur-reveal`, `ease-out` and `stagger`, triggered once on enter.
  - The text is in the DOM before JS runs. JS only adds the hidden starting state.
  - It re-splits on resize (`autoSplit`).
- **`Pill`**: variants `default` (translucent), `highlight` (purple), `outline`, and `icon` (circle). Sizes 24, 32 and 36.
- **`StatRows`**: rows with a big value on the left (`display-l` serif) and a label plus caption on the right, separated by hairlines. Values come from the resume only.
- **`DescriptionRows`**: the "What we do" pattern.
  - Left: a `display-m` serif statement. Middle: a media frame. Right: `small` text and a mono label (company · dates).
  - The active row (hovered on desktop, in view on touch) reveals its image with a clip-path wipe. Others dim to `text-subtle`.
- **`WorkList`**: a table-like list with a mono index, the project name (serif), its type and year (mono), and an arrow.
  - On hover, `HoverRevealImage` shows the project image floating near the cursor (lerp), with a slight rotation and scale-in.
  - The whole row is a real link.
- **`ParallaxGrid`**: project screenshots in three columns, each moving at its own scroll speed (see Depth).
- **`DragRow`**: a horizontal row of client-site cards (screenshot, name, one-line type) dragged with GSAP Draggable and inertia. The cursor reads "Drag".
  - Under the hood it is a natively scrollable `overflow-x` container with scroll-snap, so touch, trackpad and keyboard (Tab to a card) still work. Draggable is an enhancement on top.
- **`LargeTicker`**: an endless `sans-giant` marquee whose speed and direction follow scroll velocity (GSAP Observer or ScrollTrigger velocity). It is static under reduced motion.
- **`ListColumns`**: three columns, each with a mono heading and a list of items.
- **`ArticleCard`**: for the blog index. Title (serif), mono date, summary.

## Depth (layered parallax, where it fits)

All of these use ScrollTrigger with `scrub`, run inside `gsap.matchMedia()`, and switch off under reduced motion. Depth is halved below 768px.

| # | Where | What moves |
|---|---|---|
| 1 | **Hero** | Three layers as the hero scrolls away. The background gradient or glow is slow (`yPercent` +10). The hero visual is the mid layer (+25 with a slight scale-down 1 → 0.92). The headline is fast and fades (+45, opacity → 0). Project pills and the intro are fixed to the content layer. |
| 2 | **`ParallaxGrid`** | Columns 1 and 3 move at `-12%` and column 2 at `+12%` across the section's scroll, so the middle column drifts against the outer ones. |
| 3 | **Inner image parallax** | Images inside `DescriptionRows` frames and `DragRow` cards are 115% tall inside an `overflow: hidden` frame. The image moves about 15% slower than its frame. |
| 4 | **Footer curtain** | The footer is fixed beneath the page and revealed as the last section scrolls up, so the page appears to sit above it. |

## Page structure (home)

Copy comes from `resume.txt`. The builder drafts headlines in Rohan's voice; the examples are suggestions.

1. **Hero** (dark, full viewport, depth #1).
   - Background: a `dark-purple` → black radial gradient with a purple glow, plus `public/art/hero.(mp4|webm|webp)` if present.
   - Headline in `display-xl` with Metalab's staggered indent, e.g. "Product-minded / engineer". The second line is indented about 2 columns.
   - Top-right: a short intro ("2+ years shipping production platforms for enterprise and government users — now moving into product.").
   - Left column: project pills (Tazmify, KRIA, Synthify, Daadi's, Urbanvana, … "All work"). Hovering one swaps the hero visual to that project's image, cross-faded. Clicking scrolls to the project or follows its link.
2. **Intro statement.** A `display-l` serif paragraph from the summary using `MaskText`, with a mono label "About".
3. **Numbers** (`StatRows`):
   - 15+ client projects delivered end to end
   - 90% faster API, 39s → 3s (Darkmap)
   - 800 attendees · 150 concurrent users with zero critical failures (Flipkart, Intuit)
   - 2nd of 500 cybersecurity startups (Kanad S.H.I.E.L.D. 2026)
4. **Experience** (`DescriptionRows`, depth #3). One row per role:
   - Arohance, *Product-Oriented Full Stack Engineer*, Apr 2025 – Present
   - Workplay Studio, *Full Stack Engineering Intern*, Sep 2024 – Apr 2025
   - Darkmap, *Founding Engineer*, Apr – Oct 2024

   Each row has a serif statement (e.g. "Own delivery of 15+ client projects, end to end") and resume bullets condensed to two or three sentences.
   - Darkmap and Gujarat Police are named, as in the resume.
   - Row media uses a related project screenshot if one exists, otherwise a `bg-subtle` panel with a large mono index.
5. **Selected work** (`WorkList` plus `ParallaxGrid`, depth #2).
   - The list holds the featured projects, Tazmify, KRIA and Synthify, then the 7 client sites.
   - Below it, the `ParallaxGrid` shows every available screenshot.
6. **Client work** (`DragRow`). The 7 client sites as draggable cards, with their existing screenshots in `public/projects/`.
7. **Ticker.** `LargeTicker` reading "Platforms · Integrations · Marketplaces ·".
8. **Capabilities** (`ListColumns`, `data-theme="invert"` light section). Product / Technical / Collaboration skills from the resume, with Education (MCA 2024–2026, BCA 2021–2024) in a final row.
9. **Footer** (depth #4).

### Blog

- **`/blog`** (dark): a `display-l` "Writing" heading and an `ArticleCard` list.
- **`/blog/[slug]`** (`data-theme="invert"`, light, for reading):
  - Title in serif, a mono date, and a 680px measure.
  - `@tailwindcss/typography` restyled to the new tokens: serif headings and Inter body.
  - `rehype-pretty-code` stays, with a light theme only.

The header, menu, cursor and footer show on blog pages.

## Assets

### Already in the repo

- 7 client screenshots in `public/projects/`
- `public/Synthify.png`
- `public/profile-pic.jpg`

### Optional, from Rohan

The site works without any of these; each just drops in by filename.

| File | What | Spec |
|---|---|---|
| `public/art/hero.mp4` + `hero.webm` | Looping hero visual: a 3D render or abstract object on a dark background, purple and chrome tones fit the palette | 6–10s seamless loop, 1920×1080, under 4MB, no audio. A `hero.webp` still (2560×1440) also works. |
| `public/projects/tazmify.png` | App screens | ~1600×1000 |
| `public/projects/kria.png` | Platform screens | ~1600×1000 |
| `public/projects/<slug>.mp4` | Optional short screen-recording loop per project, used in hover previews instead of the still | 3–6s, under 2MB, muted |

A small server-side helper resolves "video, else still, else placeholder" per slot at build or request time, so adding a file needs no code change.

## Dependencies

| Change | Packages |
|---|---|
| Add | `gsap` (≥3.13: ScrollTrigger, SplitText, Draggable, InertiaPlugin, Observer, all free), `@gsap/react`, `lenis` |
| Remove | `framer-motion`, `next-themes`, `@radix-ui/react-avatar`, `@radix-ui/react-separator`, `@radix-ui/react-tooltip`, `@radix-ui/react-slot`, `class-variance-authority`, `tailwindcss-animate` |
| Remove if unused after the rewrite | `@radix-ui/react-icons`, `lucide-react` |
| Keep | `clsx`, `tailwind-merge`, `@tailwindcss/typography`, the blog pipeline (`gray-matter`, `unified`, `remark-*`, `rehype-*`, `shiki`), `react-markdown` (only if still used) |

Keep `package-lock.json` (npm is what installed the current `node_modules`) and delete `pnpm-lock.yaml`, unless the builder finds evidence pnpm is the one in use.

## Data

Rewrite `src/data/resume.tsx` from `resume.txt`:

- **Name and headline.**
- **Summary.**
- **Stats:** the 4 above.
- **Work:** 3 roles, each with title, company, dates, location, a one-line statement and bullets.
- **Featured projects:** Tazmify (CTO, ongoing), KRIA Sports (Founding Engineer, ongoing), Synthify (keep its existing live and GitHub links).
- **Client projects:** the existing 7, kept as they are.
- **Skills:** 3 groups.
- **Education:** MCA and BCA. Drop high school, which is not on the resume.
- **Contact:** email, LinkedIn, GitHub and X. **The phone number is not published.**
- **Cleanup:**
  - Fix template leftovers: `url: "https://dillion.io"`, the San Francisco `locationLink`, and wrong `href`s (Breathing AI → nvidia.com, education → uwaterloo.ca, buildspace.so).
  - Remove roles not on the resume (Breathing AI, Jain IT).
  - Update the `<meta>` description to the new positioning.
- **Template images:** delete those in `public/` that nothing references after the rewrite (`atomic.png`, `buildspace.jpg`, `ib.png`, `laurier.png`, `lime.svg`, `mitremedia.png`, `nvidia.png`, `shopify.svg`, `splunk.svg`, `waterloo.png`, `CrowdFunding.png`, `RocketSleeves.png`, `NomadsLane.png`, `me.png`). Check each with a grep first.

## Calls made by Claude, not Rohan (check these)

- **Free fonts:** Newsreader, Inter and JetBrains Mono in place of Metalab's paid fonts.
- **Subtle grey text** is lightened (`#938F94`) so it is readable, which is a deliberate change from Metalab.
- **The phone number is not published.**
- **Client work goes in the draggable row,** since there are no testimonials to fill it.
- **No case-study pages, no testimonials and no WebGL shader** in this version.
- **Page transitions are entry-only.**
- **The hero falls back to a CSS gradient** when there is no hero video or image.
- **Unused template images are deleted,** and `pnpm-lock.yaml` is dropped in favour of npm.
- **Depth goes in 4 places:** hero layers, the parallax image grid, image drift inside frames, and the footer reveal.

## Build staging

The build has review points rather than one pass:

1. Tokens, fonts and the shell (header, menu, cursor, smooth scroll, footer), with the old system deleted.
2. The data rewrite.
3. Home page sections and the depth spots.
4. The blog.

Rohan looks at the running site after stages 1–2 and after stage 3.

## Builder's call

- Exact copy wording, drafted from the resume.
- Breakpoints, prop shapes and file layout within `src/components/`.
- Fine-tuning parallax distances and durations within the stated tokens.
- The hero fallback gradient design.
- Whether `Menu` and `MenuMediaPreview` share the image-preview logic with `HoverRevealImage`.

## Still to come from Rohan (not blocking)

- The site's domain, for `DATA.url`.
- Links for Tazmify and the KRIA case study.
- An optional resume PDF. If present, a "Resume" pill appears in the menu and footer.
- The optional assets in the table above.

## Done means

- `next build` and `next lint` pass, and nothing references removed packages or components.
- On desktop:
  - the preloader runs once per session
  - the cursor states work
  - the menu opens and closes with focus handled correctly
  - mask reveals, hover previews and the drag row work
  - all four depth spots move smoothly
- With reduced motion emulated: no preloader, no smooth scroll, no parallax, no reveals, no custom cursor. Everything is visible and static.
- At 390px wide: no horizontal overflow, the drag row swipes natively, and there is no custom cursor.
- With JS disabled, all text and links are present and readable.
- Dropping a test `public/art/hero.webp` replaces the hero fallback with no code change.
