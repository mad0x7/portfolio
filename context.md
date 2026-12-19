# context.md — portfolio project state

Updated: 2026-12-18 (stage 6.3: hero glyphs, project paragraphs, margins, chips, featured selection). Read this before you change anything.
`guide.md` explains how the project works and how to edit, remove or extend
any part of it.

## What this project is

A single-page, continuously scrolling engineering portfolio for **Madhav**
(Electronics and Communication Engineering student). One page, four anchors:
`#home`, `#projects`, `#skills`, `#about`. No separate pages in v1.

Detailed project pages and blog posts are out of scope for now. Blog is a
subsection inside About.

## Source of truth

- `references/` — **read-only**. Never modify, rename, move or delete anything
  inside it. Copy what you need into `public/`.
- `references/inspirations_updated.txt` — the current brief.
- `references/PORTFOLIO SITE (Home page).pdf` — the original wireframe.
- `references/title/tag and prompt.txt` and `references/footer/tag and
  prompt.txt` — the ASCII Cinema pieces: markup, look values, controls.
- `resume.pdf` (project root) — content source. Stage 2 fills the page from it.
- `decisions.md` — every design and engineering decision, with the reason.

## Stack

React 19, Vite 8, TypeScript, Tailwind CSS v4 (via `@tailwindcss/vite`),
Lucide React, Canvas 2D, and the supplied ASCII Cinema WebGL web component
for the hero title. `sharp` converts images, `wawoff2` converts fonts. Both
are build-time devDependencies. Motion was removed (never imported after the
sidebar was dropped).

## Commands

```
npm run dev        # dev server on http://127.0.0.1:5173
npm run build      # tsc -b && vite build
npm run typecheck  # tsc -b --noEmit
npm run assets     # rebuild WebP copies in public/ from references/
npm run fonts      # convert public/fonts/*.ttf to *.woff2
npm run lint       # oxlint
```

## Layout of the code

```
index.html                 theme bootstrap only
src/main.tsx               React entry, ThemeProvider
src/App.tsx                composes the page, owns scroll-spy
src/index.css              tokens, @font-face, banner filter, helix fade
src/lib/theme.tsx          Theme context (dark | light), persistence
src/lib/sections.ts        the four anchors
src/lib/content.ts         page content except Section 02, from resume.pdf
src/data/skills.ts         Section 02 content: skills ledger, achievements, interests
src/hooks/useActiveSection.ts   IntersectionObserver scroll-spy
src/components/
  Layout/       Layout (transparent shell), NavRail (right rail + mobile menu),
                ThemeToggle, MainContent (full width, no rail padding)
  background/   FlowField (canvas flow field, fixed behind the page)
  Home/         Home, PixelBanner, ASCIIName (hosts the ASCII Cinema
                Two Truths piece), SocialLinks, Introduction, FeaturedProjects,
                CurrentlyExploring
  Projects/     Projects, ProjectCards (image, title, subtitle, points, tags,
                link slot)
  Skills/       Skills, TechnicalSkills (ledger), Achievements (ordered list),
                Interests (hidden while empty)
  About/        About, Biography, Education, Experience,
                PositionsAndResponsibilities, Blog, Contact
  Quote/        Quote (closing quote box before the footer)
  Footer/       Footer, ASCIIHelix (canvas helix strip)
  ui/           Container (shared width + gutters), Section, SectionHeading,
                BrandIcons, Placeholder
scripts/prepare-assets.mjs  references/ -> public/ WebP
scripts/convert-fonts.mjs   TTF -> WOFF2
guide.md                   how to edit, remove or extend anything
context.md                 this file: current state
decisions.md               decision log (D1-D37)
```

## Assets in public/ (working copies)

- `public/ascii-cinema-two-truths.js` — copy of the supplied piece from
  `references/title/`, loaded by `index.html` for the hero title
- `public/fonts/` — DepartureMono-Regular.woff2, IBMPlexMono-Regular.woff2,
  IBMPlexMono-Medium.woff2, Silkscreen-Regular.woff2
- `public/banner/` — type2-dark.webp (used), type2-light.webp (no longer used)
- `public/projects/` — poqu-riscv.webp, cmos-tia.webp, sky-sentinels.webp,
  teng.webp
- `resume.pdf` is linked as `/resume.pdf`; copy it into `public/` before deploy.
- Favicon set (custom M monogram, supplied SVG): `public/favicon.svg`
  (SVG source, linked in `index.html`), `public/favicon-16.png`,
  `public/favicon-32.png`, `public/apple-touch-icon.png` (180 x 180). The PNGs
  are rendered from the SVG with `sharp`; no favicon 404 remains.

## Run it

```
npm run dev        # then open http://127.0.0.1:5173
```

For any edit, start with `guide.md` section 7 (common edits).

## Progress

Stage 1: scaffold, tokens, fonts, layout, placeholders, flow field, build.

Stage 2: top bar, short banner strip, content from resume.pdf, WOFF2 fonts,
Canvas 2D footer helix, flow-field tokens.

Stage 3 (this pass):

- Hero title is the supplied ASCII Cinema "Two Truths" piece again:
  `public/ascii-cinema-two-truths.js` is loaded in `index.html`, and
  `ASCIIName` mounts the `<ascii-cinema>` tag in the same 140–250 px strip.
  The piece runs in WebGL, follows the pointer, loops on its own, pauses
  offscreen and honours reduced motion. The earlier Canvas 2D dot cloud
  (`madhav` to `vahdam`) was removed after user feedback.
- Integration: `bloom` and `fill` are 0, and `.hero-cinema` uses
  `mix-blend-mode: screen` (light: `invert(1)` + `multiply`) so the flow field
  shows through the canvas. `z-10` was removed from `MainContent` and the Home
  wrapper, and the title mask was removed, so the blend reaches the fixed
  flow field (D25).
- Flow field retuned for visibility: longer trails, more particles, stronger
  alphas (D26). Measured ~135k lit device pixels (~6% coverage) at 1440×900.
- Stage 3 follow-up: the title no longer swings or coarsens over time. The
  piece's 16 s loop is held in the clear front-word dwell (3.2 s) and auto
  quality is turned off (D27).
- Flow field brightened again: 650 particles max, line width 2 px, alphas
  `[0.28, 0.44, 0.6, 0.8]`, ink 255; ~7.3% mid-tone pixels in the headless
  Chrome check at 1440×900, and lines are visible next to the text (D27).
- Footer helix untouched (user approved the 2D version from the start).
- All fonts are WOFF2 only; real content from resume.pdf stays in place.
- Build and typecheck pass after this pass; preview checked at 1440×900 in
  dark theme (title rest frame reads `madhav`). Light mode was not reviewed
  because the preview window paused drawing; light mode is deferred (D5).

Stage 4 (wrap-up):

- `guide.md` added: project map, how the page works, design tokens, text
  sources, and step-by-step edits for removing or adding a section, editing
  the title, banner, flow field, helix, theme, contact form, blog, projects
  and assets, plus checks, deploy notes, rules and future scope.
- `decisions.md` ends at D28. No code or behaviour changed in this pass.
- Final state: one page, four anchors, dark theme in use, title held clear,
  flow field visible, 2D helix untouched, typecheck and build pass.

Stage 5 (visual refinement, 2026-12-18):

- Right-hand vertical nav rail (desktop) and compact floating menu (mobile /
  tablet) replace the top bar. `TopBar.tsx` removed (D29).
- Project cards redesigned: rounded image, title, subtitle, points, tags and a
  bottom-right link slot. Cards show muted placeholder link icons until real
  URLs are added (D30).
- Social/contact icon row added below the hero title (D31).
- Quote section added between About and the footer (D32).
- Shared layout tokens added: `--rail-w` 5rem, `--rail-clear` 6.5rem,
  `--content-max` 80rem, `--gutter` clamp(1.25rem, 4vw, 3rem). All sections use
  `Container` (D33, D34).
- Refinement pass (D34): rail compact and floating, main column centered on the
  full viewport, banner centered again, social icons on the tagline row,
  PoQu-RISC-V image `object-contain`, quote centered with reduced top gap.
- Hero title, banner, flow field, helix, dark palette and fonts were not
  changed in this stage.
- Typecheck, lint and build pass. Preview inspected at 1440x900 (home rail,
  project grid, quote) and 390x844 (mobile menu).

Stage 6.2 (content layout and Section 02, 2026-12-18):

- Layout (D35): `--content-max: 72rem` (1152 px inner content width),
  `--gutter: clamp(1.25rem, 4vw, 3rem)`, `--rail-clear: 6.5rem`. `Container`
  adds the side margins to the max-width, so content stays centered in the
  full viewport. The fixed INDEX rail floats inside the right outer margin;
  no separate layout column is reserved.
- Biography no longer has `max-w-2xl`; leadership rows use the 26% / 1fr
  ledger grid. Hero introduction, project copy and all other protected
  sections are unchanged.
- Section 02 moved to `src/data/skills.ts` with typed `skillRows`,
  `achievements` and `interests` (empty). `TechnicalSkills` is a `dl` ledger
  with project links; `Achievements` is an `ol` with Silkscreen indices;
  `Interests` renders nothing while empty. `AreasOfInterest.tsx` removed.
- Project cards now carry `anchorId` values `project-poqu-riscv`,
  `project-cmos-tia`, `project-sky-sentinels`, `project-teng-analysis`.
  Featured-work links and Skills labels use those ids.
- Typecheck, lint and production build pass. Preview measured at 1440, 1920
  and 375 px (see below).

Stage 6.3 (final hero, project and layout refinements, 2026-12-18):

- Hero title: `LOOK` in `Home/ASCIIName.tsx` sets
  `glyphs: "0123456789abcdef"`. The supplied piece supports custom glyph
  strings in `look.glyphs`; no bundle patch was needed. Only lowercase hex
  digits render (plus the piece's blank space cell).
- Project descriptions: `ProjectCards.tsx` renders each `points` entry as a
  plain `<p>` inside a `space-y-2` block; no bullets or dots.
- Layout tokens (D36): `--content-max: 70rem` (1120 px) and `--rail-clear:
  7rem` (112 px). At 1440 px: 1120 px content, 152 px margins, rail inside
  the right margin. At 1920 px: 392 px margins. At 375 px: 20 px gutters.
- Currently Exploring chips: `px-3.5 py-2 text-[13px]`; heading unchanged.
- Featured Work: `Home/FeaturedProjects.tsx` selects `poqu-riscv` and
  `sky-sentinels` by stable id via `FEATURED_PROJECT_IDS` and shows
  "2 projects". The main Projects grid still shows all four projects.
- Typecheck, lint and production build pass. Preview checked at 1440, 1920
  and 375 px (DOM measurements; screenshots in `stage63-*.png`).

Stage 6.4 (responsive ASCII hero title, 2026-12-19):

- Box: the wrapper in `Home/ASCIIName.tsx` uses `aspect-[1120/250]` instead
  of `h-[clamp(140px,19vw,250px)]`. Desktop is unchanged (1120 x 250 at 1440
  and 1920 px); narrow screens get a proportional height (265 x 59 at 320,
  335 x 75 at 390, 691 x 154 at 768, 785 x 175 at 1024).
- Grid: a `ResizeObserver` on the host calls `stage.setCell(width / cols)`.
  Below 720 px of box width the grid holds 84 columns (9–10 rows); above it
  the piece's own cell width (1440 / 168 = 8.57 px) is used, so 1440 and
  1920 px render the same 131 x 15 grid as before. Measured grids: 84 x 9 at
  320–430 px, 84 x 9 at 768 px, 92 x 10 at 1024 px, 131 x 15 at 1440 and
  1920 px, 85 x 9 at 812 x 375 landscape, 84 x 9 at 568 x 320 landscape.
  The canvas buffer is CSS size x min(dpr, 2) (handled by the piece).
- Still the WebGL piece at all sizes; no Canvas 2D fallback was needed. Only
  `0123456789abcdef` appear in the grid at every tested size.
- Fallback: missing script, no WebGL2, `error` event, lost context, or not
  ready in 10 s shows `madhav` in the heading font inside the same box.
- Checked in preview at 320, 360, 375, 390, 430, 768, 1024, 1440, 1920,
  812 x 375 and 568 x 320: aspect 4.48, no page overflow, tagline gap 8 px.
  Screenshots: `stage64-desktop-1440.png`, `stage64-tablet-768.png`,
  `stage64-mobile-390.png`, `stage64-mobile-320.png`.
- Typecheck, lint and production build pass (D37).

Stage 8–10 (favicon, git and security hardening, 2026-12-19):

- Favicon: custom M monogram SVG at `public/favicon.svg`, PNG fallbacks
  `public/favicon-16.png`, `public/favicon-32.png` and
  `public/apple-touch-icon.png` (180 x 180), all linked in `index.html`.
- Git: repository initialised on branch `main`; baseline commit
  "Initial portfolio commit". `.env.local`, other `.env*` files (except
  `.env.example`), `references/`, `node_modules/`, `dist/`, `.vercel/`, logs,
  `*.tsbuildinfo`, the root `resume.pdf` copy, verification screenshots and
  the supplied `public/madhav-favicon*` working files are ignored. No remote.
- `vercel.json` added (D39): enforced Content-Security-Policy (inline theme
  script allowed by its SHA-256 hash), `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`,
  `Permissions-Policy`, and immutable caching for `/assets/*` only.
- Tested in headless Chrome against the production build with the
  `vercel.json` headers applied: no CSP violations, ASCII Cinema renders
  (WebGL canvas 1120 x 250), FlowField and helix canvases render, fonts and
  all images load, dark/light toggle works, `/resume.pdf` returns 200, and
  `connect-src` allows `https://api.web3forms.com`. Typecheck, lint and
  build pass.

Stage 11 (post-Stage-10 hardening and performance, 2026-12-19):

- Lint warnings classified (87 total, 0 errors): 85 are in the supplied
  minified `public/ascii-cinema-two-truths.js` (83 `no-unused-expressions`,
  2 `no-unused-vars`; third-party piece, not edited); 1 `react(purity)` in
  `Footer.tsx` (`new Date().getFullYear()` during render, harmless, no SSR);
  1 `react(only-export-components)` in `src/lib/theme.tsx` (fast-refresh
  development hint only). None affect correctness, accessibility or
  production behaviour; no code changes made for them.
- Responsive images: `scripts/prepare-assets.mjs` now writes width variants
  at the same quality: banner 768/1280/1440/1728 plus 2172; projects 480/640/
  800 (and 1200 where smaller than the full file). `PixelBanner` has `srcSet`
  + `sizes="100vw"`; `ProjectCards` uses `imageSrcSet` from `content.ts` +
  `sizes`. Full-size files are byte-identical to before.
- ASCII Cinema: script tag is `defer`; `ASCIIName` waits for
  `customElements.whenDefined("ascii-cinema")` with the existing 10 s timeout
  before showing the fallback. Tested with a 3 s delayed script: the WebGL
  canvas still renders.
- CSP unchanged and retested on the production build: zero violations, no
  console errors; favicon paths `/favicon.svg`, `/favicon-16.png`,
  `/favicon-32.png`, `/apple-touch-icon.png` all return 200; fonts, images,
  `/resume.pdf`, dark/light themes, ASCII Cinema, FlowField and helix work.
- Lighthouse (local server applying `vercel.json` headers; no gzip, so
  text-compression and HTML cache audits are server artifacts): mobile
  51 -> 56 perf, FCP 3.2 -> 3.1 s, LCP 4.7 -> 4.0 s, TTI 6.9 -> 5.7 s,
  TBT 1360 -> 1380 ms; desktop 95 -> 92 perf, LCP 0.9 -> 0.8 s, TTI 1.5 ->
  1.3 s, TBT 160 -> 230 ms (the deferred title script now evaluates inside
  the TBT window). A11y 98, BP 100, SEO 100 on both.

Stage 11 final pass (production optimization and accessibility, 2026-12-19):

- Heading hierarchy fixed: FEATURED WORK and CURRENTLY EXPLORING are now `h2`
  (same classes, same look), so order is h1 -> h2 -> h3 everywhere.
- Contrast: light `--muted` changed `#6d6d6d` -> `#676767` (4.88:1 on
  `#eeeeee`, 5.28:1 on `#f7f7f7`); dark stays `#929292`. Form placeholders
  use `placeholder:text-muted` (full muted). Lighthouse colour-contrast
  passes; accessibility score is 100 on mobile and desktop.
- Mobile menu: opening moves focus to the first item; Escape and item clicks
  close the panel and return focus to the menu button.
- `public/robots.txt` added (`User-agent: *` / `Allow: /`); no domain or
  sitemap invented.
- Dependencies: removed unused `motion` (with `framer-motion`, `motion-dom`,
  `motion-utils` from the lock file) and moved `sharp` to devDependencies.
  Lock file updated by npm install; no other package changed. `npm audit`:
  0 vulnerabilities. The shipped JS bundle is unchanged in content (motion
  was never imported); it is 264.3 kB raw / 83.1 kB gzip because of the new
  strings and handlers.
- Project images now carry explicit `width`/`height` attributes (intrinsic
  pixel sizes) in addition to the `aspect-[16/10]` box; CLS stays 0 / 0.001.
- Lighthouse (local server with `vercel.json` headers; mobile emulated): perf
  59, a11y 100, BP 100, SEO 100; FCP 3.0 s, LCP 3.9 s, TBT 1200 ms, CLS 0,
  SI 3.0 s, TTI 5.3 s. Desktop: perf 93, a11y 100, BP 100, SEO 100; FCP
  0.6 s, LCP 0.8 s, TBT 200 ms, CLS 0.001, SI 0.8 s, TTI 1.2 s. Stage 9
  baseline (different environment): mobile perf 62, LCP 3.4 s, TBT 1690 ms;
  desktop perf 99, LCP 0.7 s, TBT 90 ms; a11y 98, BP 96, SEO 92 on both.
- Remaining Lighthouse notes: CSS is the only render-blocking resource; the
  unused-JS estimate (~121 kB) is from the React bundle; small image waste
  remains on two project images and the desktop banner. Text-compression and
  HTML-cache findings come from the local test server (no gzip), not the site.
- Verified production preview at 1440, 390 and 320 px in dark and light:
  ASCII Cinema, FlowField, fonts, images, resume, favicons, robots.txt and the
  mobile menu all work with the enforced CSP and no console errors.

## Known issues / notes

- `resume.pdf` was copied to `public/resume.pdf`, so `/resume.pdf` now works.
- Contact form sends through Web3Forms (stage 7, D38). The key is read from
  `VITE_WEB3FORMS_ACCESS_KEY`; the real key sits in `.env.local` (ignored by
  git) and `.env.example` has an empty placeholder. The key is exposed to the
  browser by design. The old "visual draft" and "not connected" messages are
  gone. Live delivery was tested with the configured key: a real test
  submission returned `success: true`, and Madhav confirmed the email
  arrived in the inbox (stage 7).
- Stage 7 states: `idle`, `submitting` (button disabled, "Sending..."),
  `success` (only after API `success: true`; form resets), `error` (fields
  kept, alert shown). Honeypot field `botcheck`. No console logging of form
  data.
- Blog stays a placeholder: no posts exist.
- Project cards have no outbound links. The resume has no URLs. Each project
  has `links: []`, and the card shows muted placeholder icons until real URLs
  are added (D30).
- Section order is home, projects, skills, about (per the brief).
- Contact form wording and error text can change without touching layout.
- ROS 2 is shown in the Skills "Everyday" row as requested in the stage 6.2
  brief, but `resume.pdf` does not mention ROS at all. Confirm ROS versus ROS 2
  before this is final (decisions D35, open question 12).
- `interests` in `src/data/skills.ts` is empty by design; the Interests block
  renders nothing until entries are added.
- Hero title checked in the preview at 1440×900: the look attribute is set
  to `glyphs: "0123456789abcdef"`; the piece's sanitizer maps it to the
  atlas `" 0123456789abcdef"`. The screenshot shows only hex glyphs and the
  word shape reads clearly. Hold logic, auto quality off and flow-line
  visibility are unchanged from D27.
- Light mode is deferred; `.hero-cinema` has `invert(1)` + `multiply` and the
  flow field keeps its 0.45 multiplier, but the result was not reviewed.
- Light mode is not tuned (D5, open question 11).
- Screenshots of the preview browser can be cropped by the capture tool; the
  DOM measurements, not the crop, are the reliable check for layout.
