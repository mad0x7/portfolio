# decisions.md — decision log

Each entry: the decision, the alternatives, why. Newest at the bottom.
Status: **Final** (agreed with the user), **Provisional** (works now, may change),
**Open** (needs the user).

---

## D1. One page instead of the PDF's multiple pages — Final

The PDF wireframe shows separate Home / Projects / Skills / About blocks.
The user decided a single scrolling page reads better.

- Chosen: one page, four anchors `#home`, `#projects`, `#skills`, `#about`.
- Rejected: multi-page structure from the PDF, tabs, or hash routing.
- Reason: user decision; keeps the continuous-scroll feel and matches the
  updated brief.

## D2. Vite + React + TS scaffolded around the existing folder — Final

The folder had `references/`, `resume.pdf` and `.freebuff` only: no code.

- Chosen: scaffold in a temp folder, copy in, keep `references/` untouched.
- Rejected: `npm create vite` inside the folder (it wants to clear a non-empty
  directory) and hand-writing every config file.
- Reason: safe, standard tooling, nothing existing is in danger.

## D3. Tailwind CSS v4 with CSS variables, not a JS theme object — Final

- Chosen: tokens as CSS custom properties in `:root` / `[data-theme="light"]`,
  exposed to Tailwind through `@theme inline`.
- Rejected: Tailwind config-file colours, JS theme objects, styled-components.
- Reason: one source for colour, a light palette can be added by editing CSS
  only, and no component needs to know a colour value.

## D4. Theme switching with `data-theme` on `<html>` — Final

- Chosen: `data-theme` attribute, inline bootstrap script in `index.html`
  before first paint, React context, `localStorage` key `portfolio-theme`.
- Rejected: Tailwind's `dark:` class strategy (needs a second colour set per
  utility), and `prefers-color-scheme` only (the user wants a manual toggle).
- Reason: no flash of the wrong theme, and the palette stays in CSS.

## D5. Light palette = provisional inversion — Provisional

The user said "invert the colours for the light theme", but the brief says the
light palette is not final.

- Chosen: `#080808 -> #F7F7F7`, `#111111 -> #EEEEEE`, `#292929 -> #D6D6D6`,
  `#929292 -> #6D6D6D`, `#D8D8D8 -> #272727`, `#FFFFFF -> #000000`.
- Rejected: inventing a new grey ramp.
- Reason: an honest, reversible placeholder. Needs the user's approval.

## D6. Banner: TYPE2, dark and light files, CSS gradient blend — Final

- Chosen: `TYPE2.png` + `TYPE2_LIGHT.png` converted to WebP, swapped by theme
  in CSS, blended with a bottom mask plus gradient overlays.
- Rejected: TYPE1 (slight colour cast, 1.7 % of pixels), a transparent recut,
  and keeping the PNGs (1.5–1.6 MB each; WebP is ~108 KB).
- Reason: the user chose TYPE2 and the gradient method. The images are opaque
  rectangles, so the blend must come from CSS.

## D7. Banner and project images converted, not edited — Final

- Chosen: `scripts/prepare-assets.mjs` reads from `references/` and writes
  WebP into `public/`. Original PNG/JPEG files are untouched.
- Rejected: committing the large PNGs to the site, or editing the originals.
- Reason: page weight, and `references/` must stay as the source of truth.

## D8. Project images: best single image, no collage — Provisional

The user allowed a collage or the best single image.

- Chosen: DRONE2 (real photo) for the drone, TENG2 (more detailed plot),
  PoQu-RISC-V, TIA as supplied.
- Rejected: collages (extra work, no layout defined yet).
- Reason: one image per card is enough for v1. Same project shows both options
  if the user prefers DRONE1 or TENG1.

## D9. No brand icons for social links — Final (forced)

`lucide-react` v1 no longer exports `Github`/`Linkedin`.

- Chosen: text links with a small ASCII chevron and an arrow icon.
- Rejected: importing an icon pack just for two brands, or drawing fake logos.
- Reason: the type check failed with brand icons; text links fit the
  monochrome style.

## D10. ASCII pieces: patched tag name for the title — Superseded by D16

Both `ascii-cinema-helix.js` and `ascii-cinema-two-truths.js` register the
element `ascii-cinema`, guarded by `customElements.get`. Loading both would
silently keep only the first.

- Chosen: working copy `public/js/ascii-cinema-title.js` with the registered
  name changed to `ascii-cinema-title`; used by `ASCIIName`. The helix keeps
  the original name and is used by `ASCIIHelix`.
- Rejected: a fallback static ASCII wordmark only (user asked to use the
  supplied scripts), and loading both unpatched.
- Reason: both pieces work on one page. `references/` copies stay original.

## D11. Flow field: port `flow-background.html`, not the other two — Final

- Chosen: the newest reference file, which already has area-based particle
  count, DPR caps, a 45 FPS cap, reduced-motion still frame and a hidden-tab
  pause. It lives in `FlowField.tsx`, outside the layout.
- Rejected: `flow.htm` (no DPR, no reduced motion), `gird_flow.htm` (absolute
  Windows path in its header), and a rewrite from scratch.
- Reason: user pointed at `flow-background.html`; the other two are older
  iterations of the same idea.

## D12. Flow field reads its ink colour from a CSS token — Provisional

- Chosen: `--flow-ink`, read at start and on theme change (MutationObserver),
  so canvas colours follow the theme without restarting the loop.
- Rejected: hard-coded `rgba(205,205,205,...)`, or restarting the animation on
  theme change (resets all particles).
- Reason: one place to tune the line contrast in either theme.

## D13. Placeholders instead of content — Final for this stage

- Chosen: dashed `Placeholder` blocks with a short note, plus confirmed
  contact links (email, GitHub, LinkedIn) and the four project names.
- Rejected: pulling resume text into the page now, or inventing descriptions.
- Reason: the brief forbids invented content; real copy needs the user's
  approval.

## D14. Contact form is visual only — Superseded by D38

- Chosen: a real form with labels and `preventDefault`; the status line says it
  is not connected.
- Rejected: a fake "message sent" state, or wiring a service without approval.
- Reason: user asked for the visual form first.

## D15. Motion used sparingly — Final

- Chosen: Motion for React for the sidebar label reveal; CSS transitions
  elsewhere; `prefers-reduced-motion` respected for scroll and the flow field.
- Rejected: heavy scroll-triggered animations, which fight the reading flow.
- Reason: the brief asks for subtle motion only.

## D16. Hero wordmark is static ASCII text, not the title canvas — Superseded by D23, then D25

Tried first: the ASCII Cinema "two truths" piece as the wordmark.

- Result: at hero size (928 x 260 px) it paints a solid white block, not
  readable characters. Tested with two look settings and two cell sizes.
- Chosen: a plain-text ASCII wordmark built from a 5-row glyph map for the
  name. It scales, prints, inherits the theme colour and always renders.
- Rejected: the canvas piece at a larger size (would take the whole hero and
  still risk the white block), and an image of ASCII text (not selectable,
  does not reflow).
- Kept: `public/js/ascii-cinema-title.js` stays in the project, unused, in
  case the piece is wanted later. Its script tag is removed from `index.html`
  so it is not downloaded.

## D17. Helix strip fades in, and is not verified on screen — Provisional

The footer canvas showed a white bar before its first frame.

- Chosen: `opacity: 0` with a 700 ms fade after a 600 ms delay, plus the
  original `scaleY(0.55)` on `::part(canvas)` to flatten the helix into a
  64 px strip.
- Rejected: render the helix at full height (takes too much space), or drop
  the piece (the user asked for it).
- Reason: hides the empty first frames. The fade timing needs a look in a real
  browser; the automated screenshot pauses animations, so the animation could
  not be judged there.
- Side note: the user edited `references/background/flow-background.html`
  during this build (helix `fps` 30 -> 60, `::part(canvas)` rule removed).
  The port keeps `fps="30"` and the scale rule. Confirm which is wanted.

## D18. The supplied ASCII Cinema pieces are replaced by Canvas 2D — Superseded for the title by D25 (footer helix stays 2D)

Both reference pieces (Two Truths for the title, Helix for the footer) are
WebGL. In this browser each one paints a uniform white rectangle instead of
characters.

- Tested: the piece at 260 px, 300 px and 520 px box heights; two look
  settings; two point sizes; the reference `two-truths.html` on its own page.
  All white. The canvas has a live WebGL2 context and a loaded instance, so it
  is the piece's glyph atlas/compositing, not the integration.
- Chosen: two small Canvas 2D pieces in the same style, following the design
  values from the tag files: hex/binary glyphs, monochrome ink from the theme
  tokens, 9 px cells (title) and 8 px cells (helix), 30 fps, reduced-motion
  still frame, hidden-tab pause.
  - `Home/ASCIIName.tsx` cuts the name out of a text mask and turns each cell
    into a glyph from a density ramp, with a slow density wave.
  - `Footer/ASCIIHelix.tsx` draws two binary strands that cross in a wave,
    with rungs between them.
- Rejected: shipping a white box, hiding the pieces, or an image of ASCII.
- Removed: `public/js/ascii-cinema-*.js` (64 KB of unused code) and the
  `<script>` tags. `references/` keeps the originals.
- If the WebGL pieces render for the user in another browser, they can be put
  back: the markup is in the two `tag and prompt.txt` files.

## D19. Sidebar dropped for a single top bar — Superseded by D29

- Chosen: fixed top bar with the name, four anchors and the theme switch. Short
  labels (`Work`) below the `sm` breakpoint. One bar for every screen size.
- Rejected: the expandable desktop sidebar and the separate mobile bottom bar.
  Both components were deleted.
- Reason: user decision; less chrome around a short one-page site.

## D20. Shell must not paint a background — Final

The flow-field canvas sits at `z-0` and the page content at `z-10`. The old
shell had `bg-bg` on a sibling drawn above the canvas, which hid it.

- Chosen: no background on the shell; `<body>` keeps the page colour. Flow-ink
  alphas raised to 0.045–0.2 so the lines read on the dark background.
- Rejected: moving the canvas above the shell with `z-index` (it would cover
  the text), and a `::before` overlay.
- Reason: the user reported the background was invisible.

## D21. Banner is a short header strip — Final (user request)

- Chosen: 84–132 px strip at the top of the hero, bottom mask plus left and
  right gradients, and the hero content starts below it. One image for both
  themes: the light theme inverts it through `--banner-filter`.
- Rejected: the old 200–420 px banner with the wordmark on top of it, and the
  separate light banner file (mean luminance 217, invisible on the light page).
- Reason: user asked for a small header element that dissolves, with content
  below it, not on it.

## D22. Fonts served as WOFF2 only — Final (user: "yes convert those fonts")

- Chosen: `scripts/convert-fonts.mjs` (wawoff2) writes woff2 next to each TTF;
  `@font-face` points at woff2 only; the TTF copies were deleted from
  `public/fonts`. IBM Plex Mono went from 132 KB to 39 KB, Silkscreen from
  31 KB to 9 KB. `references/fonts` is untouched.
- Rejected: keeping the TTF fallbacks (needless weight on every browser).
- Reason: user approved the conversion.

## D23. Hero title is a hand-built 3D point cloud — Superseded by D25

The supplied WebGL piece still paints a white box in this browser (D18), so its
idea is rebuilt with Canvas 2D and no shaders.

- Chosen: one cloud of dots. Each dot's x comes from the ink of `madhav`, its z
  from the ink of `vahdam` (the same letters reversed), its y from the row.
  Turning the cloud about the vertical axis by 90° shows the second word. This
  is exactly the geometry of the reference piece.
- Motion: a 11 s idle swing with a hold on each word, plus pointer control —
  moving across the title turns the object by hand. Depth shows as brightness.
- Fit: the strip is short, so the cloud is measured at resize and pulled in
  during the turn (`turnCap`) so it never crosses the box edges.
- Rejected: the minified WebGL bundle (renders white), a flat masked text
  render (the user said the static ASCII wordmark "looks very bad").
- Reason: user wants the interactive, turning title. If a real 3D build is
  wanted later, three.js can replace this; the geometry is the same.

## D24. Flow field weight comes from tokens — Final

The field was drawn at 0.045–0.2 alpha and the user still could not see it.

- Chosen: `--flow-ink` (240 240 240 dark, 40 40 40 light), `--flow-alpha`
  multiplier (1 dark, 0.4 light), base alphas 0.1–0.4, line width 1.2. Light
  mode gets the same lines at a lower weight because a light page needs less.
- Rejected: a white overlay or a blur (it would sit over the text), and one
  alpha set for both themes.
- Reason: user asked for lines that read without fighting the text.

---

## D25. Hero title is the supplied ASCII Cinema Two Truths piece — Final

The user rejected the Canvas 2D dot cloud (D23) and asked for the supplied
piece from `references/title/`. A fresh standalone test of
`references/title/two-truths.html` rendered correctly in the preview browser,
so the earlier white-box finding (D18) did not hold this time.

- Chosen: copy `references/title/ascii-cinema-two-truths.js` to
  `public/ascii-cinema-two-truths.js`; load it in `index.html`; `ASCIIName`
  mounts `<ascii-cinema look='{"tint":[[0.25,0.25,0.27],[1,1,1]],"bloom":0,"fill":0}' text="madhav">`
  in the same `clamp(140px,19vw,250px)` strip.
- Integration tweaks: `bloom` and `fill` are 0 because the piece's soft glow
  lights its whole square canvas and shows as a box over the flow field. The
  piece draws opaque black; `.hero-cinema` uses `mix-blend-mode: screen` in
  dark (light: `invert(1)` + `multiply`). `z-10` was removed from
  `MainContent` and the Home wrapper, and the wrapper mask was removed, so
  nothing isolates the blend from the fixed flow field.
- Interaction, offscreen pause, reduced motion, FPS cap and quality control
  come from the component itself. `label` is set for screen readers; `h1`
  stays `sr-only`.
- A single word gives the same word on both sides (the piece splits on `/`
  and falls back to word A), so the tag shows `madhav` from both views.
- Known: mid-turn perspective can touch or clip at the strip edges because
  the piece opens wide in a short box. Under software rendering the piece
  lowers its own grid resolution (auto quality).
- Rejected: keeping the Canvas 2D dot cloud, patching the minified bundle,
  or reverting to the 5-row static ASCII wordmark.

## D26. Flow field retuned for visibility — Final

At the D24 values the field was ~1.2% lit pixels at 1440×900 and the user
still could not see it.

- Chosen: `PARTICLE_LIMIT = 560`, density `width*height/2000` (min 170),
  `TRAIL_LENGTH = 64`, `SPEED = 0.75`, alphas `[0.16, 0.27, 0.4, 0.58]`,
  line width `1.5 * (0.5 + --flow-alpha / 2)`. Measured ~135k lit device
  pixels (~6% coverage) in the preview at 1440×900.
- Kept: `--flow-ink` / `--flow-alpha` tokens, light mode multiplier 0.4.
- Rejected: a blur or overlay (it would cover text), keeping the reference's
  0.03–0.16 alphas (invisible on #080808).

## D27. Title stays clear; flow field made clearly visible — Final

User feedback: the ASCII name starts clear, then the characters get bigger and
unreadable while the page stays open; the flow field is present (seen zoomed
in) but still not visible in normal use.

- Title, chosen: hold the piece's clock in its front-word dwell. `ASCIIName`
  sets `stage.onFrame` to wrap `stage.t` at 3.2 s (the piece holds word A for
  the first 22% of its 16 s loop; the swing starts at 3.52 s). Both sides of
  the wrap are the same front pose, so no jump is visible. Pointer interaction
  still turns the cloud on hover.
- Title, chosen: set `stage.autoQuality = false`, so slow frames can no longer
  lower the glyph grid (it had dropped from 108×15 to 89×12 in the headless
  check, making the glyphs bigger and muddier).
- Flow field, chosen: `PARTICLE_LIMIT = 650`, density
  `width*height/1700` (min 200), `ALPHA_LEVELS = [0.28, 0.44, 0.6, 0.8]`,
  line width `2 * (0.5 + --flow-alpha / 2)`, dark `--flow-ink` 255 255 255,
  light `--flow-alpha` 0.45. Checked at 1440×900 in headless Chrome: about
  7.3% of pixels fall in the mid-grey range (30–210); lines are clearly
  readable next to the text and stay dimmer than body text.
- Rejected: editing the bundle in `references/title/` (read-only source) or
  changing the title's size or position.
- Not reviewed: light mode result, real-GPU frame rate.

## D28. Wrap-up: `guide.md` added, documentation updated — Final

The user asked to wrap up the work and have one guide that explains the
project, how to edit or remove sections and features, and what is left for
later.

- Chosen: add `guide.md` at the project root with the folder map, how the
  page renders, tokens and fonts, where each piece of text lives, step-by-step
  recipes (remove a section, add an anchor, edit the title, banner, flow
  field, helix, theme, contact form, blog, projects, assets), checks, deploy
  notes, the rules from the user and the future scope.
- Updated: `context.md` (stage 4 wrap-up, guide in the file map) and this
  entry. No source code changed in this pass.
- Reason: one place to learn the project and make safe changes later without
  reading every component.

## D29. Right-hand vertical navigation rail replaces the top bar — Final

User asked for a fixed right-hand index rail (inspired by the sidebar
reference) instead of the top bar.

- Chosen: `Layout/NavRail.tsx` — fixed right, vertically centred rail in the
  desktop layout (`lg` and up): small `INDEX` label, the four anchors from
  `SECTIONS`, active entry bright with a short indicator line, inactive entries
  muted, theme switch at the bottom. Smooth scroll and scroll-spy are unchanged.
- Space: `--rail-w: 11rem`; `MainContent.tsx` reserves it with
  `lg:pr-[var(--rail-w)]`, so the rail never overlaps content. (Replaced by
  D34 and D35: the rail is compact and floats inside the right outer margin.)
- Mobile/tablet: the rail is hidden. A small round menu button at the bottom
  right opens a panel with the same four anchors and the theme switch. It
  closes on a link click, `Escape`, or a click outside, and it is `aria-expanded`
  controlled. The control stays out of the way of the hero, text and cards.
- Removed: `Layout/TopBar.tsx`. `SECTIONS` no longer has `shortLabel`.
- Rejected: keeping a second top bar (duplicate nav), a tall mobile sidebar,
  and overlaying the rail on the content without reserving space.
- Reason: user request; the rail reads as a quiet index and keeps the page
  heading area clear.

## D30. Project cards: large image, bottom-aligned tags and link slot — Final

User asked for the card structure from the project reference, adapted to the
monochrome style.

- Chosen: `ProjectCards.tsx` renders a rounded image container at the top,
  then title, subtitle, points, and a bottom row with tags on the left and
  links on the right (`mt-auto` keeps the row aligned across cards). Grid is
  two columns from `md` up, one column below. Cards get `rounded-lg`, a subtle
  `border-line` border and consistent padding.
- Links: `projects[]` now has `links: []` (typed as `ProjectLink[]`). No project
  has a verified URL yet, so the card shows muted placeholder icons. When a
  real URL is added, the card renders a real icon link (`GitHub`, document or
  arrow icon based on the label).
- Kept: all four images, titles, subtitles, points and tags; no invented
  links, metrics, statuses or technologies.
- Rejected: copying the reference's colour gradients, status dots or brand
  styling; adding fake link destinations.

## D31. Social/contact icon row under the hero title — Final

- Chosen: `Home/SocialLinks.tsx`, placed right after `<ASCIIName />` and before
  `<Introduction />`: compact monochrome icon links for GitHub, LinkedIn, Email
  (`mailto:`) and Resume, using the verified URLs in `contact`.
- Icons: inline SVG marks in `ui/BrandIcons.tsx` for GitHub and LinkedIn
  (lucide v1 has no brand icons, D9); lucide `Mail` and `FileText` for the
  other two. Each link has an accessible name and a 36 px hit area.
- Rejected: text-only links (user asked for icons where available), a large
  social banner, and any placeholder destination.

## D32. Quote section before the footer — Final

- Chosen: `Quote/Quote.tsx` in `App.tsx` between `<About />` and `<Footer />`.
  Minimal outlined `figure` (subtle border, rounded, comfortable padding) with
  the exact quote in italic type; no attribution and no decoration.
- Uses the shared `Container` so it lines up with the other sections.
- Rejected: adding an author or heading (none was supplied), or styling it as
  another project card.

## D33. Shared layout tokens and wider content column — Final

User asked for the content to use the viewport better and to match the margin
proportions of the profile reference, without relying on per-section widths.

- Chosen: three layout tokens in `src/index.css`:
  `--rail-w: 11rem`, `--content-max: 72rem`, `--gutter: clamp(1.25rem, 4vw, 3.5rem)`.
  `ui/Container.tsx` applies them; `Section`, `Home`, `Footer` and `Quote` all
  use `Container`. `MainContent` reserves the rail on the right. (Tokens and
  rail relationship replaced by D34 and D35.)
- Measured in the preview at 1440 px: the content column is 1152 px wide
  (left edge 48 px, right edge 1200 px), the rail sits at 1304–1425 px, and
  there is no horizontal overflow. Before this pass the column was capped at
  1024 px with 48 px section padding. Gutters are 20 px on phones.
- Rejected: large fixed margins, full-bleed sections, and per-section max-width
  edits.

## D34. Stage 5 refinements: compact rail, centered layout, social row, quote — Final

User asked for a targeted refinement pass on the stage 5 layout.

- Rail: compact floating rail (`--rail-w: 5rem`, right offset 12/16 px, 12 px
  labels, indicator 16 px). `MainContent` no longer reserves a right column, so
  the banner is centered against the full viewport again (D29 space rule
  replaced by this entry).
- Container: `--content-max: 80rem`, `--gutter: clamp(1.25rem, 4vw, 3rem)`,
  plus `--rail-clear: 6.5rem`. On `lg` and up the container uses symmetric
  `px-[max(var(--gutter),var(--rail-clear))]`, so content stays centered in the
  viewport and clears the rail without shifting the page left. (Width and
  margin math revised in D35.)
- Social links: moved into the `ASCIIName` tagline row (`justify-between`,
  wraps on narrow screens); removed from `Home.tsx`. Links, icons and borders
  unchanged.
- Project images: `imageFit` added per project in `content.ts`. PoQu-RISC-V uses
  `object-contain` so the full diagram shows; the other three keep `cover`.
- Quote: centered both ways (`flex items-center justify-center text-center`,
  min height 10/12 rem), top padding removed, bottom padding 12/14 (stage 5
  Quote padding replaced). About keeps its section bottom padding.
- Not changed: FlowField, banner asset/filter, ASCII title, copy, links,
  project-card design, anchors, theme, helix, contact form.

## D35. Stage 6.2: editorial content width, rail inside right margin, new Section 02 — Final

User asked for a site-wide content-width and margin pass, and a typed
restructure of Section 02. This entry replaces the D34 tokens and the old
Section 02 content.

- Layout tokens (`src/index.css`): `--content-max: 72rem` (1152 px inner
  content width), `--gutter: clamp(1.25rem, 4vw, 3rem)`, `--rail-w: 5rem`,
  `--rail-clear: 6.5rem`.
- `Container`: `max-width: calc(var(--content-max) + 2 * side)` and
  `padding-inline: side`, where `side` is `--gutter` below `lg` and
  `max(--gutter, --rail-clear)` from `lg` up. Content is centered in the full
  viewport with equal outer margins. No layout column is reserved for the
  rail: `MainContent` has no padding, and the 80 px rail sits inside the right
  outer margin (at 1440 px the margin is 144 px; the rail is at 16–96 px from
  the right edge). Below 1360 px the margins shrink to 104 px minimum, so the
  rail never overlaps content. The banner stays full-viewport.
- Text distribution: removed `max-w-2xl` from `About/Biography.tsx` so the
  biography uses the full content width. Leadership rows now use the same
  26% / 1fr ledger grid as the skills rows. Hero introduction unchanged.
- Section 02 data: new `src/data/skills.ts` holds typed `skillRows`,
  `achievements`, `interests` (empty array) and the block headings.
  `Skills/TechnicalSkills.tsx` renders a semantic `dl` ledger with 26% / 1fr
  columns (stacked on narrow screens); project labels are anchor links.
  `Skills/Achievements.tsx` renders an `ol` with Silkscreen indices, title,
  subtitle and an optional right-aligned `year`. New `Skills/Interests.tsx`
  returns `null` while `interests` is empty. `AreasOfInterest.tsx` was deleted;
  `skillGroups` and `achievements` were removed from `src/lib/content.ts`.
- Project anchors: each project in `content.ts` has `anchorId`:
  `project-poqu-riscv`, `project-cmos-tia`, `project-sky-sentinels`,
  `project-teng-analysis`. Cards use it as the root `id` with `scroll-mt-8`;
  featured-work links and Skills labels point at the same ids.
- Motion: global `prefers-reduced-motion` rule in `index.css` sets scroll,
  animation and transition durations to near zero.
- Not changed: FlowField, banner asset/filter, ASCII title, social links and
  destinations, project copy/metrics/card layout, About biography text,
  contact form, helix, palette, fonts, rail design.
- Content note: `"ROS 2"` is kept in the Everyday row as written in the brief.
  `resume.pdf` lists only Linux, Git and Docker and mentions no ROS version,
  so this needs the user's confirmation.

---

## D36. Stage 6.3: hex hero glyphs, paragraph descriptions, wider margins, larger chips, two featured projects — Final

User asked for four small refinements plus a two-project Home selection.

- Hero title glyphs: `LOOK` in `Home/ASCIIName.tsx` now sets
  `glyphs: "0123456789abcdef"`. The supplied piece already accepts a custom
  glyph string in `look.glyphs`: values that are not a named preset are
  passed through its own sanitizer (`Et`) and get a leading space for empty
  cells. No edit to `public/ascii-cinema-two-truths.js` or `references/` was
  needed. The preset `"hex"` was not used because it is
  `" .:0123456789ABCDEF"` and includes a colon and uppercase letters. Shape,
  box size, hold logic, pointer control and monochrome tint are unchanged.
- Project descriptions: `ProjectCards.tsx` replaces the `ul`/`li` dot list
  with a `div.space-y-2` of plain `<p>` elements. Wording, tags, images,
  links and card layout are unchanged.
- Layout tokens: `--content-max` 72rem -> 70rem (1152 -> 1120 px) and
  `--rail-clear` 6.5rem -> 7rem (104 -> 112 px); `--gutter` is unchanged.
  At 1440 px the outer margins grow from ~136 px to ~152 px; at 1920 px from
  ~376 px to ~392 px. The rail still sits inside the right margin. On phones
  the 20 px gutter and 320 px content at 375 px are unchanged.
- Currently Exploring chips: `px-3 py-1.5 text-[12px]` -> `px-3.5 py-2
  text-[13px]`. Heading, gap, borders, colours and topic names are unchanged.
- Featured Work: `Home/FeaturedProjects.tsx` selects projects by stable id
  through `FEATURED_PROJECT_IDS = ["poqu-riscv", "sky-sentinels"]` and shows
  "2 projects". The main Projects grid still renders all four projects from
  `projects[]`.
- Not changed: rail design/position, social links, hero introduction,
  tagline, banner, FlowField, project copy/metrics, Skills/Achievements,
  About/Education, contact form, quote, theme/palette, footer helix, fonts,
  dependencies.

---

## D37. Stage 6.4: responsive ASCII hero title — Final

The ASCII wordmark broke on phones: the box stayed at least 140 px tall while
the width fell to 320 px, so the aspect ratio changed and the 37 x 8 grid
blurred the letters. The fix keeps the supplied WebGL piece at every size.

- Box: `aspect-[1120/250]` replaces the fixed height, so the title keeps the
  desktop 4.48:1 shape at every width. At 1440/1920 px the box is still
  1120 x 250.
- Grid: the piece's own `stage.setCell(px)` sets the cell width. A host
  `ResizeObserver` calls `stage.setCell(width / cols)`, where cols is 84
  below 720 px of box width and `round(width / (1440 / 168))` above it. The
  piece derives rows from the box aspect and sizes the canvas buffer with
  `min(devicePixelRatio, 2)`. Desktop grids are unchanged (131 x 15 at 1440
  and 1920 px); narrow screens use 84 x 9. No 108-column cap and no Canvas 2D
  fallback were needed.
- Fallback for missing WebGL/script or load failure: plain `madhav` in the
  heading font inside the same box; the `<h1>` screen-reader text stays.
- Not changed: LOOK (hex glyphs, tint, bloom 0, fill 0), hold logic, pointer
  interaction, reduced-motion behaviour of the piece, tagline, social links,
  banner, FlowField, other sections, theme, dependencies, references/.

## D38. Contact form sends through Web3Forms — Final for stage 7

- Chosen: `fetch` JSON POST to `https://api.web3forms.com/submit`. The access
  key comes from `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` (real value in
  `.env.local`, ignored by git; `.env.example` has an empty placeholder).
  The key is visible in the browser bundle by design; it is not a secret.
- Payload: `access_key`, `subject` (`Portfolio enquiry from <name>`),
  `from_name` (`Madhav's Portfolio`), `replyto` (visitor email), `name`,
  `email`, `message`, `botcheck` (honeypot checkbox `botcheck`).
- States: `idle`, `submitting` (button disabled, "Sending...", duplicate
  submits blocked), `success` (only after HTTP OK and `success: true`; form
  resets), `error` (message shown, fields kept).
- Validation: all fields required, email format check, max lengths 100 / 254 /
  4000, native validation re-enabled. Polite `role="status"` and assertive
  `role="alert"` live regions. No console logging of form data.
- Design unchanged: same layout, classes, tokens, spacing and links. The old
  "Form is a visual draft" and "Not connected to any delivery service yet."
  messages are replaced by "Messages go to my inbox" and "All fields are
  required."
- Not changed: no custom backend, no new dependency, no other section.
- Live check: a real test submission from the preview returned HTTP 200 and
  `success: true`. Madhav confirmed the email arrived at the verified inbox.

---

## D39. Git baseline and Vercel security headers — Final for stage 10

- Chosen: local git repository on `main`, no remote yet. `.gitignore` ignores
  `.env`/`.env.*` (except `.env.example`), `*.local`, `references/`,
  `node_modules/`, `dist/`, `.vercel/`, logs, coverage, `*.tsbuildinfo`, the
  redundant root `resume.pdf` (served copy is `public/resume.pdf`), local
  verification screenshots and the supplied `public/madhav-favicon*` working
  files. Baseline commit message: "Initial portfolio commit".
- `vercel.json`: headers on `/(.*)` — enforced `Content-Security-Policy`
  (`default-src 'self'; script-src 'self' 'sha256-<inline theme script
  hash>'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;
  font-src 'self'; connect-src 'self' https://api.web3forms.com;
  object-src 'none'; base-uri 'self'; form-action 'self';
  frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`,
  `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(),
  usb=()`.
- The inline theme script hash must be recomputed if that script changes
  (see `guide.md` section 10). `script-src` has no `'unsafe-inline'`.
- Caching: `Cache-Control: public, max-age=31536000, immutable` only on
  `/assets/(.*)` (Vite content-hashed bundles). HTML, fonts, images,
  `resume.pdf` and other unversioned files are not immutable.
- Rejected: `Content-Security-Policy-Report-Only` in the committed config
  (report-only testing showed zero violations, so the policy is enforced);
  broad `'unsafe-inline'` for scripts; `frame-ancestors` via
  `X-Frame-Options` alone; immutable caching for all paths.
- Verification: production build tested in headless Chrome through a local
  server that applies the `vercel.json` headers — no CSP violations, no
  console errors, WebGL/Canvas animations render, dark and light themes
  work, fonts and images load, `/resume.pdf` returns 200, Web3Forms origin is
  allowed by `connect-src`. No site content, components, tokens or assets
  were changed.

## D40. Responsive images and deferred title script — Final for stage 11

- Chosen: generate smaller WebP width variants with the existing `sharp`
  script at the same quality as the full image (no quality reduction);
  banner `srcSet` 768/1280/1440/1728/2172 with `sizes="100vw"`; project
  cards `srcSet` 480/640/800(/1200) with `sizes="(min-width: 1024px)
  508px, (min-width: 768px) calc(50vw - 6rem), calc(100vw - 76px)"`.
  Full-size files stay byte-identical.
- ASCII Cinema script loads with `defer`. `ASCIIName` waits for
  `customElements.whenDefined("ascii-cinema")` (10 s limit) before showing
  the fallback, so a late script no longer triggers an immediate fallback.
  The WebGL look, hold logic, grid and responsive sizing are unchanged.
- Verification: production build with enforced CSP; zero CSP violations,
  no console errors; delayed-script test passes. Lighthouse mobile perf
  51 -> 56, LCP 4.7 -> 4.0 s; desktop perf 95 -> 92, LCP 0.9 -> 0.8 s,
  TBT 160 -> 230 ms (deferred script evaluates after first paint).
- Rejected: lowering image quality to satisfy the audit; changing the
  FlowField algorithm or tuning; editing the supplied minified title script
  to silence lint warnings; changing the CSP.

## D41. Accessibility, budget cleanup and robots — Final for stage 11

- Headings: FEATURED WORK and CURRENTLY EXPLORING changed from `h3` to `h2`
  with the same classes. They are real subsections of the page, so the order
  is h1 -> h2 -> h3. Visual style unchanged.
- Contrast: light `--muted` `#6d6d6d` -> `#676767` (4.88:1 on `#eeeeee`).
  No new colour family; dark palette untouched. Placeholders use
  `placeholder:text-muted` instead of `text-muted/70` (6.44:1 dark on
  `#080808`, 5.28:1 light on `#f7f7f7`).
- Mobile INDEX menu: focus moves to the first item on open; Escape and item
  clicks return focus to the trigger. Outside click still closes without
  moving focus. Design unchanged.
- SEO: `public/robots.txt` with `User-agent: *` and `Allow: /`. No sitemap
  or canonical URL because no domain is chosen yet.
- Dependencies: removed `motion` (unused, never imported) and moved `sharp`
  to devDependencies (only `scripts/prepare-assets.mjs` uses it).
  package-lock.json updated with `npm install`; no package versions upgraded.
- Rejected: removing React/lucide usage or code splitting to chase the
  unused-JS number; lowering image quality; changing the FlowField or the
  ASCII title; changing the CSP.

## Open questions for the user

1. ~~Light palette~~ — approved as an inversion (D5).
2. **Content**: the page now uses resume.pdf. The user will send their own
   wording later; biography copy is a plain summary of resume facts.
3. **Project links**: GitHub/demo/report URLs per project. None exist yet.
4. **Blog**: any existing posts, or start empty?
5. ~~Contact form~~ — Web3Forms, client-side key in `.env.local` (D38).
6. **Drone and TENG images**: confirm DRONE2 and TENG2 (see D8).
7. ~~Fonts~~ — WOFF2 only (D22).
8. **Resume**: is `resume.pdf` final? It must be copied to `public/` to be
   served at `/resume.pdf`.
9. **Helix**: 48 px visual height (96 px strip), 30 fps, cell 8. Change the
   constants at the top of `Footer/ASCIIHelix.tsx` if the 60 fps reference
   setting is wanted.
10. **Hero title**: the tag now uses the supplied piece with `text="madhav"`.
    Look values live in `Home/ASCIIName.tsx`. For two different words, pass
    `wordA/wordB` to the `text` attribute.
11. **Light mode**: still provisional. The flow field and title have theme
    rules (`--flow-alpha`, `invert(1)` + `multiply`) but the palette is not
    tuned; the user said "some other time".
12. **ROS 2**: the Skills "Everyday" row lists ROS 2 as requested, but
    `resume.pdf` mentions no ROS version. Confirm ROS 2 or ROS.
13. **Interests**: `interests` in `src/data/skills.ts` is empty; add entries
    when the list is final.
14. **Hero glyph density**: the title now uses only `0123456789abcdef` as
    requested. The shape reads clearly at 1440 and 1920 px in the preview;
    ask if you want a denser or lighter ramp.
