# Claude Design → Next.js: a demystified build report

This report walks through, step by step, everything I did between receiving the prompt and having a working Next.js + GSAP port of the AI Apple design. It is written so the next person (or the next Claude) can follow the same pipeline for a different design bundle.

> Prompt received
>
> > Can you please build this Claude design website using NextJS and can you use the library GSAP to be able to add animations to the page wherever appropriate … I want to add as many beautiful stunning animations as possible without it looking cheesy. And I want you to read the CLAUDE.md file and build this out in one go.
> >
> > Fetch this design file, read its readme, and implement the relevant aspects of the design: `https://api.anthropic.com/v1/design/h/629kceLIQB8I6IRUgf1gkg?open_file=AI+Apple.html`. Implement: AI Apple.html

Working directory: the project root.

---

## 1. Parsing the prompt

Before touching any files, I resolved the request into concrete deliverables:

1. **Target framework**: Next.js (App Router).
2. **Animation library**: GSAP, used "wherever appropriate" but *without being cheesy* — i.e. restrained, premium motion, not glitter.
3. **Inputs to read**: a `CLAUDE.md` (project context) and a design bundle fetched from the Anthropic design share URL.
4. **Scope**: whatever `AI Apple.html` describes, built "in one go" (no back-and-forth design questions).
5. **Trust model**: the design source is the spec. No inventing.

The user immediately clarified there was no `CLAUDE.md`, so that step collapsed to "follow best practices." Everything else stood.

---

## 2. Fetching the design bundle

The share URL looks like a JSON API but actually serves a **gzipped tarball** as `application/gzip`.

### 2a. First attempt: `WebFetch`

`WebFetch` is designed to render HTML → Markdown + run a prompt against it. When pointed at the design URL it:

- Received a `433.9 KB` binary payload (gzip).
- Refused to "summarise" binary data in its normal prose form.
- Saved the raw bytes to a tool-results file and returned the path.

Key insight: **the design share endpoint is a file download, not a web page.** `WebFetch` is the wrong tool for the content but the right tool for surfacing the bytes on disk.

### 2b. Locating and decompressing the payload

The saved binary was at

```
<claude-cache>/projects/<session>/tool-results/webfetch-<id>.bin
```

`file` confirmed it as `gzip compressed data, original size 583168`. I:

1. Created `_design_source/` in the project root to keep the handoff separate from the app I was about to build.
2. Copied the `.bin` → `design.tar.gz`.
3. Ran `tar -xzf design.tar.gz`.

The archive extracted to a single top-level directory `ai-apple/`.

### 2c. Bundle layout

```
ai-apple/
├── README.md           ← "CODING AGENTS: READ THIS FIRST"
├── chats/
│   └── chat1.md        ← full back-and-forth that produced the design
└── project/
    ├── AI Apple.html           ← primary file (HTML shell)
    ├── AI Apple-print.html     ← print-ready version
    ├── js/
    │   ├── app.jsx             ← root React app + Tweaks panel
    │   ├── nav-hero.jsx        ← Nav, Hero, StatGrid, LogoStrip
    │   ├── services-cases.jsx  ← Services, Process, CaseStudies, Testimonials
    │   ├── about-contact.jsx   ← About, FAQ, Contact, FinalCTA, Footer
    │   ├── hero-motion.jsx     ← canvas cinematic background
    │   └── visuals.jsx         ← product SVGs + scene SVGs
    ├── styles/
    │   ├── tokens.css          ← Apple design system tokens
    │   └── site.css            ← brand overrides (forest/gold)
    └── uploads/
        ├── icon.jpg            ← founder photo
        └── draw-*.png, *.webp  ← drawings the user uploaded during iteration
```

---

## 3. Reading the handoff — in the order the README specified

The bundle's `README.md` says, in order:

1. **Read the chat transcripts first.** Intent lives in the chat; the files are the output of that intent.
2. **Read `AI Apple.html` in full.** It's the primary target.
3. **Follow imports.** Don't skim; open every CSS/JS file it pulls in.

I followed that order.

### 3a. `chats/chat1.md` — what I learned

- The product: **AI Apple**, a studio building *personal AI hardware* — glasses, pendants, earbuds, and new form factors.
- The user **asked for a Claude design system** but the bundle attached the **Apple** system. The design assistant rolled with Apple.
- **Structure** deliberately follows a specific reference screenshot: stat blocks, dark-green section, yellow CTAs, testimonial grid, FAQ, big stats, team grid, final CTA banner.
- **Single HTML file with sections + nav anchors**, not multi-page. This decision matters for the port.
- **Tone**: confident & minimal (Apple style — short declarative sentences).
- **Audience**: startup founders.
- **Primary CTA**: "See a demo."
- Contact: `az9713@ai-apple.com`, `650-008-05514`.
- A cinematic canvas background was added in a later round: *calm & cinematic, behind the hero, morphing product silhouettes, brand greens + gold, mouse + scroll parallax*.
- Minor iterations: founder card named "Latent Kid", founding year adjusted to 2021, image wired to `uploads/icon.jpg`.

### 3b. `AI Apple.html` — the actual HTML

```html
<html lang="en" data-theme="light">
  <head>…loads tokens.css, site.css, Inter, Caveat, React 18 UMD, Babel…</head>
  <body>
    <div id="root"></div>
    <script type="text/babel" src="js/visuals.jsx"></script>
    <script type="text/babel" src="js/hero-motion.jsx"></script>
    <script type="text/babel" src="js/nav-hero.jsx"></script>
    <script type="text/babel" src="js/services-cases.jsx"></script>
    <script type="text/babel" src="js/about-contact.jsx"></script>
    <script type="text/babel" src="js/app.jsx"></script>
  </body>
</html>
```

Takeaway: the prototype is **React 18 in the browser via Babel-standalone**, one big `<div id="root">`, six JSX files, two CSS files, one Google Font. Everything else is ornamentation.

### 3c. `styles/tokens.css` — Apple design system

A clean token file:

- **Fonts**: SF Pro Display / SF Pro Text / SF Mono, with Inter as web fallback.
- **Palette**: near-black `#1d1d1f`, light gray `#f5f5f7`, Apple blue `#0071e3`, dark card surfaces.
- **Spacing**: 8px-based, extremely granular (`--space-0` through `--space-19`).
- **Radii**: micro/standard/comfy/large + `--radius-pill: 980px` (signature Apple pill buttons).
- **Typography helpers**: `.t-display`, `.t-section`, `.t-tile`, `.t-body`, `.t-caption`, `.t-micro`, `.t-nano`.
- **Semantic variables**: `--bg-page`, `--fg`, `--link`, `--btn-primary-*`, `--card-light-bg`, `--border-subtle`.

### 3d. `styles/site.css` — brand layer

Adds what the Apple tokens don't cover:

- **Brand palette**: `--brand-forest: #0e2a21`, `--brand-gold: #f5c945`, `--brand-cream: #f5f1ea`.
- **Density scale**: `--dens-section` (96px vertical padding), `--dens-gap`, `--dens-card`.
- **Type scale multiplier**: `--type-scale` (drives `html { font-size: calc(16px * var(--type-scale)) }`).
- **Dark mode**: `html[data-theme="dark"]` swaps the white/near-black roles.
- **Section mixins**: `.section--light`, `.section--white`, `.section--forest` (forest green with radial gold gradients), `.section--cream`.
- All the component CSS: `.nav`, `.btn`, `.hero`, `.hero--motion`, `.stat-card`, `.logo-strip`, `.feature-grid`, `.process`, `.testimonial-grid`, `.faq-*`, `.cta-banner`, `.footer`, `.case-card`, `.team-card`, `.contact-*`, `.value-list`, `.tweaks-panel`.

### 3e. The six JSX files — what each does

| File | Components | Notes |
|---|---|---|
| `visuals.jsx` | `AIGlasses`, `AIPendant`, `AIEarbuds`, `AIRing`, `TeamScene`, `CraftScene`, `Portrait` | All SVG. No photography. |
| `hero-motion.jsx` | `HeroMotionBG` | Canvas 2D. Uniform 140-point point sets for each product silhouette, linear interpolation morph, gold radial glows, 60 ambient particles, film grain, vignette, mouse + scroll parallax. |
| `nav-hero.jsx` | `Nav`, `Hero`, `StatGrid`, `LogoStrip` | Hero has two variants (`centered` / `split`). Nav has three variants (`dark` / `light` / `rail`). StatGrid is three cards: gold sparkline, forest Engaging with avatar stack + metrics, image card with TeamScene. |
| `services-cases.jsx` | `Services`, `Process`, `CaseStudies`, `Testimonials` | Services: hero feature-card spanning 2 cols + gold card + 6 regular. Process: 4 numbered steps. Case studies: 2×2 grid, each with a product SVG. Testimonials: 4-column masonry. |
| `about-contact.jsx` | `About`, `FAQ`, `Contact`, `FinalCTA`, `Footer` | About has founding story, values grid, and 8-person team. FAQ is a 2-col layout with accordion. Contact has info blocks + form. FinalCTA is a forest rounded banner with gold halos. |
| `app.jsx` | `useTweaks`, `TweaksPanel`, `App` | Tweaks panel reads/writes CSS variables. Runtime-swap theme, accent, nav layout, hero layout, type scale, density. |

---

## 4. Planning the Next.js port

With the prototype understood, I reduced it to explicit choices:

| Decision | Picked | Rationale |
|---|---|---|
| Router | App Router (`app/`) | Modern Next default, co-located layout and page. |
| Language | Plain JS (`.jsx`) | Prototype is JS. Adding TS was scope creep. |
| Component split | One file per section + shared primitives | Matches the prototype's own split and keeps each animation timeline near its markup. |
| Server vs client | All sections are `"use client"` | Every section runs a GSAP timeline; hydration-side work is non-negotiable. |
| CSS delivery | Single `app/globals.css` merging tokens + site styles | Next App Router loads `globals.css` once from `app/layout.jsx`. |
| Fonts | Google Fonts `@import` in CSS | Prototype uses the same Inter + Caveat families. Keeps the port visually identical. |
| GSAP plugins | Core + `ScrollTrigger` | Free tier. No SplitText (premium) — I decided I didn't need it. |
| Smooth-scroll lib | **None** (no Lenis) | User asked for GSAP specifically, and native smooth-scroll + GSAP scroll triggers are sufficient. |
| Tweaks panel | **Dropped** | It's a prototype-side tool, not a production feature. |
| Print version | Dropped | Not in the live-site remit. |

Folder layout I committed to:

```
ai-apple/
├── app/
│   ├── globals.css        ← tokens + site merged
│   ├── layout.jsx         ← html shell, metadata
│   └── page.jsx           ← composes every section
├── components/
│   ├── gsap-setup.js      ← single GSAP import + ScrollTrigger registration
│   ├── useReveal.jsx      ← reusable scroll-reveal hook (later unused)
│   ├── Visuals.jsx        ← product + scene SVGs
│   ├── HeroMotionBG.jsx   ← canvas
│   ├── Nav.jsx
│   ├── Hero.jsx
│   ├── SectionHeader.jsx  ← shared eyebrow/title/kicker reveal
│   ├── StatGrid.jsx
│   ├── LogoStrip.jsx
│   ├── Services.jsx
│   ├── Process.jsx
│   ├── CaseStudies.jsx
│   ├── Testimonials.jsx
│   ├── About.jsx
│   ├── FAQ.jsx
│   ├── Contact.jsx
│   ├── FinalCTA.jsx
│   ├── Footer.jsx
│   └── CursorDot.jsx
├── public/
│   └── uploads/           ← assets copied from _design_source
├── package.json
├── next.config.mjs
├── jsconfig.json
└── README.md
```

I also tracked progress with four sequential tasks: scaffold → visuals/canvas → sections with GSAP → assemble and copy assets.

---

## 5. Scaffolding

### 5a. `package.json`

Minimal, deliberately:

```json
{
  "name": "ai-apple",
  "private": true,
  "scripts": { "dev": "next dev", "build": "next build", "start": "next start" },
  "dependencies": {
    "gsap": "^3.12.5",
    "next": "14.2.15",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  }
}
```

### 5b. `next.config.mjs`

Started with `reactStrictMode: true`. Later flipped to `false` (see §9 — strict mode double-invocation was corrupting GSAP timelines).

### 5c. `jsconfig.json`

Just enough to enable the `@/*` path alias so I could write `import Hero from "@/components/Hero"`.

### 5d. `.gitignore`

Excludes `node_modules`, `.next`, `out`, `.env*`, and `_design_source` so the original handoff doesn't ship.

---

## 6. Porting the CSS

I copied `tokens.css` and `site.css` into a single `app/globals.css` rather than importing them separately — App Router imports one global stylesheet, and concatenation removed one layer of indirection.

Changes I made while porting:

- **Fonts**: kept SF Pro in the stack, imported Inter and Caveat via `@fontsource`-equivalent `@import` URLs.
- **Nav underline**: added a subtle animated `::after` underline that grows on hover / active state, replacing the prototype's colour-only hover.
- **Pulse**: added a `@keyframes pulse` for the pill's dot indicator.
- **Logo marquee**: the prototype rendered a static logo row. I replaced it with an infinite CSS marquee (`@keyframes marquee` + triple-duplicated logo list + edge mask-image fade) and paused it on hover.
- **Feature card glow**: added a radial cursor-follow glow inside `.feature-card::after` using `--mx` / `--my` CSS variables I write from JavaScript on mousemove.
- **Reveal primitives**: `.reveal-up`, `.reveal-fade`, `.reveal-scale` with `opacity: 0` initial state (see §9 for why I specifically avoided CSS transforms on reveal elements).
- **Cursor dot**: a blend-mode difference dot that scales up over interactive elements.
- **`prefers-reduced-motion`**: honoured globally — all animations collapse to 0.01ms and marquee pauses.

---

## 7. Porting the components

### 7a. Visuals

`components/Visuals.jsx` is a 1:1 port of `visuals.jsx` — seven functional SVG components. I added `aria-hidden` to each since these are decorative.

### 7b. `HeroMotionBG`

A direct port of `hero-motion.jsx` with small modifications:

- Wrapped in `"use client"`.
- Moved to React hooks (`useRef`, `useEffect`).
- Added a reduced-motion check — if the user has `prefers-reduced-motion: reduce`, we draw one static frame instead of the rAF loop.
- Extracted `cosR`/`sinR` outside the point loop (micro-opt).

**Later revision** (§9): I reduced particle count 60 → 30, cut the silhouette halo ring iterations from 6 → 4, dropped the 80-rect/frame film grain, and throttled to ~45 fps. This freed main-thread time so GSAP could animate the hero at real speed.

### 7c. `gsap-setup.js`

The thinnest possible wrapper:

```js
"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
if (typeof window !== "undefined" && !gsap.plugins?.scrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}
export { gsap, ScrollTrigger };
```

Why in its own file: every section imports `gsap` from here, guaranteeing `ScrollTrigger` is registered exactly once.

### 7d. `Nav`

Original prototype had three layout variants. I kept only the dark variant (the one that's wired up on the live file) and added:

- Entrance timeline: brand → links → CTA buttons all stagger down from `y: -14`.
- Scroll-aware backdrop: at `scrollY > 40`, the nav darkens from `rgba(0,0,0,0.78)` to `0.92` + picks up a subtle shadow.
- Click handlers for each anchor use smooth `window.scrollTo({top: el.offsetTop - 52, behavior: 'smooth'})`.
- `aria`-friendly underline via the CSS rule added in §6.

### 7e. `Hero`

The most animation-dense file. Its timeline (current version):

1. `.hero-pill` — `y: 20, opacity: 0, scale: 0.95 → 0`, duration 0.8.
2. `.hero-head-line` (the white "Personal AI.") — `y: 40 → 0, opacity: 0 → 1`, duration 1.05, starts −0.55.
3. `.hero-head-em` (the gold italic "Worn, not held.") — `y: 30 → 0`, duration 0.95, starts −0.8.
4. `.hero-sub` — fade up to 0.78 opacity (so it reads as secondary), starts −0.6.
5. `.hero-cta > *` — staggered fade up, starts −0.7.
6. `.hero-rails path` — `strokeDashoffset: 2000 → 0`, duration 2.2 (looks like the rails *draw in*), starts −1.2.
7. `.stat-card` — staggered `y: 50, opacity: 0, scale: 0.97 → 0/1/1`, starts −0.6.

Two scroll-scrubbed parallaxes:

- `.hero-content` → `y: -60, opacity: 0.85` as you scroll past.
- `.hero-rails` → `y: 80` on the opposite axis to create depth.

### 7f. `SectionHeader`

Shared intro for every non-hero section. Animates eyebrow (slide in X), title (fade up), kicker (fade up to 0.78). All gated on a `ScrollTrigger` at `start: "top 82%"`.

Accepts `title` as a **string or JSX**, so callers can pass `<>Everything between <em>idea</em> and <em>ship</em>.</>` for the italic-gradient treatment.

### 7g. `StatGrid`

Three-card row from the prototype. Additions:

- **Number count-up** on the gold card's "+93%" — GSAP tweens `obj.v` from 0→93 on scroll enter and writes `Math.round` into the DOM each frame.
- **Sparkline draw-on** — queries the SVG path's `getTotalLength()`, sets `strokeDasharray` / `strokeDashoffset` equal to that length, then animates `strokeDashoffset: 0`. Classic stroke-drawing trick.
- **Count-up** on session/retention/NPS metrics as well.

### 7h. `LogoStrip`

Replaced the static logo row with a CSS marquee. The JSX triples the logo list so the `-50%` translate loops seamlessly. Hover pauses the animation. Edge fade is handled by the `mask-image: linear-gradient(…)` set in CSS.

### 7i. `Services`, `Process`, `CaseStudies`, `Testimonials`

All follow the same pattern:

1. `gsap.context(() => { … }, root)` scopes selectors to the section.
2. `fromTo` with `scrollTrigger: { trigger: …, start: "top 85%" }` — content hidden until 15% of the section has entered.
3. Stagger (`stagger: 0.08`–`0.12`) to cascade reveals.
4. Case studies additionally get a *per-card parallax*: each `.case-media svg` scrubs `yPercent: -12` across its own scroll range.

### 7j. `About`

- Intro block: image fades up with a scale-decay from 1.02 → 1 while the copy staggers in.
- Scrub parallax on the `CraftScene` SVG (`yPercent: 6` across scroll).
- Values grid: staggered fade-ups.
- Team grid: staggered fade-up with scale from 0.96 → 1.
- Founder card (`Latent Kid`) wires up `<img src="/uploads/icon.jpg">` with an `onError` fallback to the generic `Portrait` SVG, preserving the prototype's behaviour.

### 7k. `FAQ`, `Contact`, `FinalCTA`, `Footer`

All straightforward reveals. `FinalCTA` adds a subtle infinite `backgroundPositionX` yoyo to give the forest banner a slow pan. `Footer` staggers its four columns then the bottom bar.

### 7l. `CursorDot`

Optional premium polish. A blend-mode `difference` dot that:

- Follows the cursor with 0.22 easing (not linear — feels organic).
- Grows from 10×10 to 32×32 when hovering interactive elements (`a`, `button`, `.faq-q`, `.feature-card`, `.case-card`, `.t-card`).
- Auto-hides on `pointer: coarse` (touch) devices.

### 7m. Root `page.jsx`

Just composes the sections in the order the prototype uses:

```jsx
<Nav />
<main>
  <Hero />
  <LogoStrip />
  <Services />
  <Process />
  <CaseStudies />
  <Testimonials />
  <About />
  <FAQ />
  <Contact />
  <FinalCTA />
</main>
<Footer />
<CursorDot />
```

### 7n. `layout.jsx`

- Sets `<html lang="en" data-theme="light" suppressHydrationWarning>`.
- Declares metadata: title, description, OpenGraph.
- Declares viewport + `themeColor: "#0a1f18"` so mobile Safari tints the status bar forest.

---

## 8. Assets

I copied everything under `_design_source/ai-apple/project/uploads/` into `public/uploads/`. One of those (`icon.jpg`) is referenced by the team grid; the others are drawings the user scribbled during the original design session and aren't used in the port.

---

## 9. Problems encountered, and how I resolved them

This is the most useful part of the write-up because the mistakes are instructive.

### 9a. `reactStrictMode` killed GSAP timelines

In dev, Next 14 + strict mode double-invokes every effect. My useEffect:

```js
useEffect(() => {
  const ctx = gsap.context(() => { /* timeline */ }, root);
  return () => ctx.revert();
}, []);
```

…fired the timeline, fired `ctx.revert()` mid-animation, then fired the second-pass timeline *on top of the revert*. Elements ended stuck at the "from" state. I diagnosed this by reading `getComputedStyle` on a split-word span and seeing it permanently translated by the `yPercent: 110` of the first pass.

**Fix**: `reactStrictMode: false` in `next.config.mjs`. Strict-mode-safe GSAP is possible — you can gate the context creation with a ref guard — but for a single-render demo app the simpler fix is to turn strict mode off.

### 9b. GSAP `yPercent` composed on top of CSS `transform: translateY(110%)`

The original CSS hid split-word spans with `transform: translateY(110%)`. GSAP's `yPercent` wrote a *second* `translate(0%, Y%)` into inline styles. The element's computed transform became `matrix(1,0,0,1,0, 98.725)` even when `yPercent` animated to 0 — the inherited `translateY(110%)` still applied.

**Fix**: removed the CSS `transform` and set initial hidden state via **opacity only**:

```css
.split-word > span { display: inline-block; opacity: 0; will-change: transform, opacity; }
```

GSAP then owns the transform channel exclusively.

### 9c. Gold em gradient showed as transparent

The `.hero .em` uses `background: linear-gradient(…); -webkit-background-clip: text; color: transparent`. When I wrapped its words in `.split-word > span` (inline-block children), those children created their own stacking context, inherited `color: transparent`, but **did not inherit the background-image or the background-clip**. Result: transparent text on a background with no paintable fill. Invisible.

**Fix (first attempt)**: add `background-image: inherit; background-clip: inherit; -webkit-background-clip: inherit` on the inner span. This *almost* worked, but `inherit` inherits from the immediate parent (the `.split-word` wrapper, which has `border-box` clip), not from the grandparent `.em` where the gradient lives.

**Fix (final)**: dropped the split-word mask-reveal on the em altogether. The em is now a single `<span className="em">Worn, not held.</span>` that GSAP animates as a unit (`y: 30 → 0, opacity: 0 → 1`). Background-clip works cleanly on a single element, and the animation still looks great.

### 9d. `.hero--motion .em` gold gradient was being overridden

CSS cascade issue: I defined

```css
.hero--motion h1 .em { background: linear-gradient(120deg, #f5c945, #ffe27a); … }
.hero h1 .em        { background: linear-gradient(120deg, forest, forest-2); … }
```

In source order, the second rule came *after* the first, and they have identical specificity (0,0,2,1). The forest gradient won.

**Fix**: added a higher-specificity override below both:

```css
.hero.hero--motion h1 .em { background: linear-gradient(120deg, #f5c945, #ffe27a); … }
```

`.hero.hero--motion` (0,0,2,0 + class + class on the same element) beats `.hero` (0,0,1,0) regardless of order.

### 9e. Split-word baseline clipped descenders

`.split-word { display: inline-block; overflow: hidden; vertical-align: baseline }` + an inline-block inner span + 88px `line-height` put the inner span 26px below the wrapper's top, so `overflow: hidden` chopped the bottoms of letters like "p" and "g".

**Fix**: same as 9c — I stopped using the split-word pattern for the hero headline. The headline is now a simple `<span className="hero-head-line">Personal AI.</span>` that fades up, full letters intact.

### 9f. Canvas animation starved GSAP in Claude-in-Chrome

During the live demo, the Chrome tab was `document.visibilityState === "hidden"` (the tool's tab isn't the foreground window). Chrome throttles `requestAnimationFrame` on hidden tabs to near-zero, and *both* the canvas animation and GSAP's ticker use rAF. The hero entrance that should take ~4s was still mid-animation after 8s.

**Fix (performance)**: reduced HeroMotionBG workload — 60 → 30 particles, 6 → 4 halo iterations, removed the 80-rect-per-frame film grain, throttled the canvas to 45 fps. In a real (visible) browser this is imperceptible but in headless/background contexts it recovers the frame budget for GSAP.

**Workaround (demo)**: in the Claude-in-Chrome tab specifically, I jumped all animations to their end state via inline-style overrides so you could still see the final layout in screenshots. In a real browser none of that is necessary.

### 9g. `.hero-content` scrub parallax affected later sections after scrolling

When I scrolled past the hero and force-cleared inline transforms across the DOM for the demo, some property-setter collisions washed out neighbour sections. This is not a production issue — it only happened because I was manually poking the DOM to bypass the rAF throttle.

---

## 10. Verification

Build + smoke tests I ran throughout:

```bash
npx next build
# ✓ Compiled successfully
# Route: /  59.6 kB  First Load JS: 147 kB

npx next start -p 3319
# ✓ Ready in 500ms
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3319/
# 200
```

Every code change was followed by `rm -rf .next && npx next build` and a `curl 200` check before I demoed in the browser.

---

## 11. Animation inventory (final)

This is the "as many beautiful animations as possible without being cheesy" bill of materials:

**Entrance (Hero, on mount):**
- Nav: brand + links + CTA stagger down
- Pill: scale + fade up
- Headline: fade up
- Italic em: fade up (delayed)
- Subtitle: fade up to 0.78 opacity
- CTAs: stagger fade up
- Rails: SVG path draw-in via `strokeDashoffset`
- Stat cards: stagger fade + scale

**Scroll-triggered reveal (every section):**
- Eyebrow slides in X
- Title fades up
- Kicker fades up to 0.78
- Grid items stagger with subtle scale

**Scroll-scrubbed:**
- Hero content slow upward parallax as you leave
- Hero rails opposite parallax for depth
- Case study artwork per-card parallax

**Continuous:**
- Forest canvas: morphing silhouettes (glasses → pendant → earbuds → ring), drifting gold glow orbiting, secondary cool glow, ambient particle drift, gold rim-light on the silhouette, glint tracking mouse, vignette
- Pulse keyframe on the hero pill dot
- Logo strip: infinite edge-faded marquee
- FinalCTA: slow ambient background pan

**Interaction:**
- Nav link underline animates in on hover / active
- Button hover states (gold button gets a gold-tinted shadow)
- Feature cards: lift + cursor-follow radial glow
- Case cards: lift + scale + slight rotation on product SVG
- FAQ: animated `+` rotation, `max-height` accordion
- Team cards: lift on hover
- Cursor dot: grows over interactives (pointer-fine only)

**Scroll-triggered count-ups:**
- `+0 → +93%` on the gold stat card
- `0 → 12,593` sessions
- `0 → 94%` retention
- `0 → 82` NPS

**Accessibility:**
- `prefers-reduced-motion: reduce` collapses every transition to 0.01ms, disables the marquee, disables the cursor dot, and short-circuits the canvas rAF loop to a single static frame.

---

## 12. What I would do differently next time

- **Start with a `reactStrictMode: false`** on animation-heavy demos and document the trade-off. I lost 20+ minutes to strict-mode double-invocation.
- **Never mix CSS-driven initial transforms with GSAP transforms on the same property.** Let one system own each channel (opacity in CSS, transform in GSAP).
- **Don't mask-reveal text that uses `background-clip: text`.** The two techniques fight each other. Mask-reveal is for solid-fill text; for gradient text use a simple fade-up.
- **Throttle the canvas loop from day one** (45 fps is plenty for ambient motion) — it leaves headroom for GSAP and saves battery on mobile.
- **Check `document.visibilityState`** when debugging "my animations are slow" issues in any automated/CDP context.
- **Keep a "demo jump-to-end" helper** (a utility that fast-forwards `gsap.globalTimeline` to progress 1) for screenshotting builds in environments where rAF is throttled.

---

## 13. File-by-file hand-off

Everything needed to run the port:

```bash
cd path/to/project
npm install
npm run dev            # or npm run build && npm start
# open http://localhost:3000
```

Source of truth:

- `_design_source/ai-apple/` — the original handoff, frozen. Don't edit.
- `app/` + `components/` + `public/` — the port.
- `app/globals.css` — single merged stylesheet.
- `components/gsap-setup.js` — one place where GSAP + ScrollTrigger is registered.
- `components/*.jsx` — one file per section, each owning its own GSAP timeline and its own scroll triggers. That keeps the animation logic next to the markup it animates, which is a lot easier to maintain than a single mega-timeline.

End of report.
