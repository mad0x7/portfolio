# guide.md — how this portfolio works and how to change it

This is the hands-on guide for Madhav's portfolio. Read `context.md` for the
current state and `decisions.md` for the reasons behind each choice. This file
tells you where everything lives and how to edit, remove or extend it.

---

## 1. Quick start

```
npm install        # only needed after a fresh clone or dependency change
npm run dev        # dev server at http://127.0.0.1:5173
npm run typecheck  # type check only
npm run build      # type check + production build into dist/
npm run lint       # oxlint
```

After a change, run `npm run typecheck` and `npm run build`. Open the dev
server and look at the change in the browser before you call it done.

The folder is a local git repository on branch `main` (baseline commit
"Initial portfolio commit"). No remote is connected yet. `.env.local`,
`references/`, `node_modules/`, `dist/`, `.vercel/`, logs, the root
`resume.pdf` copy and verification screenshots are ignored by `.gitignore`.
Never commit `.env.local`.

---

## 2. What this project is

One single scrolling page for Madhav's engineering portfolio. No router, no
backend, no database, no analytics, no tests.

The page order is:

1. Right nav rail (fixed, desktop): INDEX label, four anchors, theme switch.
   On mobile it becomes a small floating menu button.
2. `#home` — banner strip, hero ASCII title, social icon row, introduction,
   featured work links, "currently exploring".
3. `#projects` — four project cards with image, title, subtitle, points, tags
   and a link slot.
4. `#skills` — skills ledger ("What I use, and where"), achievements, interests
   (hidden while the list is empty).
5. `#about` — biography, education, experience, positions, blog placeholder,
   contact links and contact form.
6. Quote — outlined box with one closing quote.
7. Footer — ASCII helix strip, year + name, GitHub / LinkedIn / Resume links.

Behind all of it sits a fixed flow-field canvas.

---

## 3. Folder map

```
index.html                   HTML shell. Theme bootstrap script and
                             the <script> that loads the title piece.
vercel.json                  Production headers: CSP, X-Frame-Options,
                             nosniff, Referrer-Policy, Permissions-Policy;
                             immutable cache for /assets/*.
src/main.tsx                 React entry. Wraps App in ThemeProvider.
src/App.tsx                  Page order: FlowField, NavRail, Home, Projects,
                             Skills, About, Quote, Footer. Owns scroll-spy.
src/index.css                ALL design tokens, @font-face rules, theme
                             rules, hero blend mode, helix fade-in.
src/lib/theme.tsx            Dark/light theme context + localStorage.
src/lib/sections.ts          The four anchors and their nav labels.
src/lib/content.ts           Page text except Section 02. Start here for text edits.
src/data/skills.ts           Section 02 content: skills ledger, achievements,
                             interests and their headings.
src/hooks/useActiveSection.ts Scroll-spy (IntersectionObserver).

src/components/
  Layout/
    Layout.tsx               Page shell. No background colour on purpose.
    NavRail.tsx              Fixed right nav rail + mobile menu button.
    ThemeToggle.tsx          Sun/moon button.
    MainContent.tsx          <main> wrapper; full width, no rail padding.
  background/
    FlowField.tsx            Canvas flow-field background.
  Home/
    Home.tsx                 Hero section shell.
    PixelBanner.tsx          Short banner strip.
    ASCIIName.tsx            Hosts the supplied <ascii-cinema> title piece.
    SocialLinks.tsx          GitHub / LinkedIn / Email / Resume icon row.
    Introduction.tsx         Intro paragraph + three tags.
    FeaturedProjects.tsx     Numbered links to the project cards.
    CurrentlyExploring.tsx   "Currently exploring" chips.
  Projects/
    Projects.tsx             Section shell + heading ("01 Projects").
    ProjectCards.tsx         Project grid (image, title, subtitle, points,
                             tags, link slot).
  Skills/
    Skills.tsx               Section shell + heading ("02 ...").
    TechnicalSkills.tsx      Skills ledger (dl, 26% / 1fr columns).
    Achievements.tsx         Ordered achievement list with Silkscreen indices.
    Interests.tsx            One-line interests; hidden while the list is empty.
  About/
    About.tsx                Section shell + heading ("03 ...").
    Biography.tsx            Bio paragraphs (text is inside the file).
    Education.tsx            Education rows + coursework chips.
    Experience.tsx           Internship entries.
    PositionsAndResponsibilities.tsx  Leadership roles.
    Blog.tsx                 Placeholder ("Coming later").
    Contact.tsx              Links + contact form.
  Quote/
    Quote.tsx                Closing quote box before the footer.
  Footer/
    Footer.tsx               Helix + small links row.
    ASCIIHelix.tsx           2D canvas helix strip.
  ui/
    Container.tsx            Shared content column (width + gutters).
    Section.tsx              Shared section shell (id, padding, divider).
    SectionHeading.tsx       Numbered heading row.
    BrandIcons.tsx           Inline GitHub and LinkedIn SVG marks.
    Placeholder.tsx          Dashed placeholder box.

public/                      Files served at the site root (/...).
  ascii-cinema-two-truths.js Supplied hero title web component.
  banner/type2-dark.webp     Banner image actually used (2172px source).
  banner/type2-dark-*.webp   Banner width variants (768, 1280, 1440, 1728).
  banner/type2-light.webp    Unused (light theme inverts the dark image).
  fonts/*.woff2              Departure Mono, IBM Plex Mono, Silkscreen.
  projects/*.webp            Four project images + width variants
                             (-480, -640, -800, -1200 where smaller
                             than the full image).
  resume.pdf                 Resume download target (/resume.pdf).
  robots.txt                 Allows normal indexing (no sitemap or domain).
  favicon.svg                Custom M monogram favicon (SVG, linked in index.html).
  favicon-16.png, favicon-32.png  PNG favicon fallbacks (16 and 32 px).
  apple-touch-icon.png       Apple touch icon (180 x 180).
  icons.svg                  Unused icon sprite.

scripts/
  prepare-assets.mjs         references/ -> public/ WebP copies.
  convert-fonts.mjs          public/fonts/*.ttf -> *.woff2.

references/                  SOURCE OF TRUTH. READ-ONLY. NEVER TOUCH.
```

---

## 4. How the page works

### Render order

`src/main.tsx` mounts `ThemeProvider` -> `App`.

`App.tsx` renders:

```
<FlowField />                 fixed canvas, z-0, pointer-events-none
<Layout nav={<NavRail />}>    relative shell, no background of its own
  <MainContent>               <main class="relative">
    <Home />                  id="home"
    <Projects />              id="projects"
    <Skills />                id="skills"
    <About />                 id="about"
    <Quote />                 closing quote
    <Footer />
```

The `<body>` and `<html>` carry the page background (`--bg`). That is why the
fixed flow field is visible: nothing above it paints an opaque layer except the
text itself.

### Smooth scrolling and active section

- `html { scroll-behavior: smooth }`, and `NavRail` calls `scrollIntoView` with
  `behavior: "smooth"` unless the user asked for reduced motion.
- `useActiveSection` watches the elements listed in `SECTIONS`
  (`src/lib/sections.ts`) and marks the one covering the middle of the screen.
- `NavRail` reads the same `SECTIONS` list, so the rail and the mobile menu
  always match the anchors.
- Anchor offset: `Home` uses `scroll-mt-0`; `Section` uses `scroll-mt-6` and
  project cards use `scroll-mt-8` (with the card `anchorId` as `id`), so the
  target lands with a small gap from the top edge and is not hidden.

### Theme

- `index.html` has a tiny inline script that reads `localStorage` key
  `portfolio-theme` and sets `<html data-theme="dark|light">` before first
  paint (no flash).
- `src/lib/theme.tsx` keeps the same value in React and writes it back.
- Every colour comes from CSS variables in `src/index.css`. Components use
  Tailwind names backed by those variables (`bg-bg`, `text-fg`, `text-muted`,
  `border-line`, `text-hl`, `bg-bg-2`).
- Theme change fires a `MutationObserver` in `FlowField` and `ASCIIHelix`, so
  canvases pick up the new colours without restarting.

---

## 5. Design system (edit in `src/index.css`)

### Dark palette (final)

| Token | Value | Tailwind | Used for |
| --- | --- | --- | --- |
| `--bg` | `#080808` | `bg-bg` | Page background, cards |
| `--bg-2` | `#111111` | `bg-bg-2` | Image wells, subtle fills |
| `--line` | `#292929` | `border-line` | Borders, dividers |
| `--muted` | `#929292` | `text-muted` | Secondary text, labels |
| `--fg` | `#d8d8d8` | `text-fg` | Body text |
| `--hl` | `#ffffff` | `text-hl` | Headings, highlights |

Light palette = provisional inversion: `#f7f7f7`, `#eeeeee`, `#d6d6d6`,
`#676767`, `#272727`, `#000000`. Light mode is deferred by the user. The light
`--muted` is `#676767` so muted text reaches WCAG AA on `#eeeeee` (4.88:1)
and on `#f7f7f7` (5.28:1). Form placeholders use `placeholder:text-muted`
(full muted, no opacity) so they reach the same contrast in both themes.

### Other tokens

| Token | Dark | Light | Purpose |
| --- | --- | --- | --- |
| `--flow-ink` | `255 255 255` | `40 40 40` | Flow-field line RGB (space separated, no commas) |
| `--flow-alpha` | `0.65` | `0.45` | Flow-field overall opacity multiplier + line width |
| `--banner-filter` | `grayscale(1) brightness(0.82) contrast(0.92)` | `grayscale(1) invert(1) contrast(1.08) brightness(0.94)` | Banner image treatment |

### Layout tokens

| Token | Value | Purpose |
| --- | --- | --- |
| `--rail-w` | `5rem` | Width of the compact floating nav rail (desktop) |
| `--rail-clear` | `7rem` | Minimum outer margin on each side from `lg` up; keeps the rail inside the right margin |
| `--content-max` | `70rem` | Max inner width of the shared content column (1120 px) |
| `--gutter` | `clamp(1.25rem, 4vw, 3rem)` | Outer margin on small screens (20–48 px) |

`Container.tsx` reads these. It sets the max-width to
`calc(var(--content-max) + 2 * side)` and the side padding to `side`, where
`side` is `--gutter` below `lg` and `max(--gutter, --rail-clear)` from `lg` up.
The content is therefore at most `--content-max` wide and stays centered in
the full viewport with equal outer margins. The banner spans the full viewport
because `MainContent` adds no padding. Change these tokens to change the width
or margins of every section at once.

### Fonts

| Family | Token | Used for | File |
| --- | --- | --- | --- |
| Departure Mono | `font-heading` | Headings, name | `public/fonts/DepartureMono-Regular.woff2` |
| IBM Plex Mono | `font-body` | Body text (default) | `public/fonts/IBMPlexMono-Regular.woff2`, `-Medium.woff2` |
| Silkscreen | `font-pixel` | Small labels, nav, numbers | `public/fonts/Silkscreen-Regular.woff2` |

To add a font: put the `.woff2` in `public/fonts/`, add an `@font-face` in
`src/index.css`, add it to `@theme inline`, then use `font-...` classes. To
convert a new TTF, copy it to `public/fonts/` and run `npm run fonts`.

---

## 6. Where the text lives

**Most page text is in `src/lib/content.ts`. Section 02 content is in
`src/data/skills.ts` (see 7R).** Edit the value there and the UI updates. Do not
invent facts, links or dates: only use what Madhav confirmed.

| Export in `content.ts` | Shown in | Notes |
| --- | --- | --- |
| `profile.name` | Footer, title label, biography, `sr-only` h1 | |
| `profile.asciiName` | Hero title piece (`text` attribute) | Lower-case word, e.g. `madhav` |
| `profile.role` | Small line under the hero title | |
| `profile.location` | Biography closing line | |
| `contact.email` | About contact link and hero social row (`mailto:`) | |
| `contact.github`, `contact.linkedin` | About contact links, hero social row, footer links | |
| `contact.resume` | Hero social row, footer Resume link | Currently `/resume.pdf` |
| `introduction`, `introTags` | Home -> Introduction | |
| `projects[]` | Home -> Featured work, Projects -> cards | One object per project, including `anchorId` and `links` (see 7L) |
| `focusNow` | Home -> Currently exploring | |
| `skillRows[]`, `achievements[]`, `interests[]`, Section 02 headings | Skills | Live in `src/data/skills.ts`, not `content.ts` (see 7R) |
| `education[]`, `coursework` | About -> Education | |
| `experience[]` | About -> Experience | `{ org, role, place, period, points[] }` |
| `positions[]` | About -> Positions and responsibilities | `{ role, org }` |

Text that is **not** in `content.ts` (edit the component directly):

| Text | File |
| --- | --- |
| Nav labels (rail and mobile menu) | `src/lib/sections.ts` |
| "INDEX" label, mobile menu labels | `src/components/Layout/NavRail.tsx` |
| Quote text | `src/components/Quote/Quote.tsx` |
| Section headings: "01 Projects", "Four for now", "02 Skills, achievements and interests", "03 About and contact" | `Projects/Projects.tsx`, `Skills/Skills.tsx`, `About/About.tsx` |
| Skills sub-headings ("What I use, and where", "Achievements", "Interests") | `src/data/skills.ts` |
| Sub-headings: "FEATURED WORK", "CURRENTLY EXPLORING", "BIOGRAPHY", "EDUCATION", "EXPERIENCE", "POSITIONS AND RESPONSIBILITIES", "BLOG", "CONTACT" | The matching component file |
| Biography paragraphs | `src/components/About/Biography.tsx` |
| Blog placeholder text | `src/components/About/Blog.tsx` |
| Contact form labels, button, notes | `src/components/About/Contact.tsx` (Web3Forms, key in `.env.local`) |
| Footer credit line | `src/components/Footer/Footer.tsx` |
| `<title>` and meta description | `index.html` |

Note: "Four for now" in `Projects.tsx` is typed by hand. If you add or remove
projects, change that hint too. The featured-work count ("2 projects") updates
itself from the selected featured projects (see 7L).

---

## 7. Common edits — step by step

### A. Edit any text

1. Open `src/lib/content.ts`, `src/data/skills.ts` for Section 02, or the component from the table above.
2. Change the string or object.
3. Run `npm run typecheck`, look at the page.

### B. Remove a whole section

The nav builds itself from `SECTIONS` in `src/lib/sections.ts`, and scroll-spy
uses the same list. So removing a section is two steps plus cleanup.

You can delete or comment out (see 7C for how to comment in JSX and TS).
Commenting out is safer: the code stays for later.

**Remove Projects / Skills / About:**

1. In `src/App.tsx`, delete (or comment out) the import and the JSX tag (e.g. `<Projects />`).
2. In `src/lib/sections.ts`, delete that entry from `SECTIONS` and from the
   `SectionId` type union.
3. Optional: delete the component folder under `src/components/` and its
   unused content exports in `content.ts`.

**Remove Home (hero):**

1. In `src/App.tsx`, delete the `Home` import and `<Home />`.
2. In `src/lib/sections.ts`, delete the `home` entry and remove `"home"` from
   `SectionId`.
3. The nav rail calls `document.getElementById("home")` and returns quietly if
   it is missing, so it does not break.
4. Optional: remove the title `<script>` from `index.html`, delete
   `public/ascii-cinema-two-truths.js`, and remove the `.hero-cinema` rules
   from `src/index.css`.

One gotcha: `App.tsx` types `SECTION_IDS` as `SectionId[]`. Keep `SectionId`
and `SECTIONS` in sync.

### C. Hide or remove parts inside a section

You can delete a part or comment it out. Commenting out is safer: the code
stays in the file and you can turn it back on later.

How to comment:

- **JSX (`.tsx` files):** wrap the tag or block in `{/* ... */}`.
- **Content arrays (`.ts` files):** put `//` at the start of each line of the
  object or string, like the already commented Class XII and Class X rows in
  `education` in `content.ts`.
- **Imports:** `tsconfig.app.json` sets `noUnusedLocals: true`. When you
  comment out a component tag, also comment out its `import` line in the same
  file. If not, `npm run typecheck` fails with "declared but its value is
  never read".
- Run `npm run typecheck` and look at the page after the edit.

Only the visible parts change. The top border of the section stays, and the
`space-y-10` gap closes up, so a hidden block leaves no empty gap. Hiding a
subsection never changes the nav: the nav only has the four top-level anchors
(see 7B).

#### C1. Hide a subsection (Coursework, Experience, etc.)

Each subsection is its own component, placed by the parent section file. So
you hide it in one place: the parent file.

| To hide | Parent file: comment out this tag | Where its text lives |
| --- | --- | --- |
| Banner strip | `Home/Home.tsx`: `<PixelBanner />` | Image is fixed in `Home/PixelBanner.tsx`; see 7F |
| Hero title | `Home/Home.tsx`: `<ASCIIName />` | `profile.asciiName` in `content.ts`; see 7E. Keep an `<h1>` on the page |
| Intro paragraph and tags | `Home/Home.tsx`: `<Introduction />` | `introduction`, `introTags` in `content.ts` |
| Featured work | `Home/Home.tsx`: `<FeaturedProjects />` | `projects` in `content.ts` |
| Currently exploring | `Home/Home.tsx`: `<CurrentlyExploring />` | `focusNow` in `content.ts` |
| Skills ledger | `Skills/Skills.tsx`: `<TechnicalSkills />` | `skillRows` in `data/skills.ts` |
| Achievements | `Skills/Skills.tsx`: `<Achievements />` | `achievements` in `data/skills.ts` |
| Interests | `Skills/Skills.tsx`: `<Interests />` | `interests` in `data/skills.ts` |
| Biography | `About/About.tsx`: `<Biography />` | Paragraphs are inside `About/Biography.tsx` |
| Education rows and heading | `About/About.tsx`: `<Education />` | `education` in `content.ts` |
| Coursework only (keep Education) | `About/Education.tsx`: comment the block, see C2 | `coursework` in `content.ts` |
| Experience | `About/About.tsx`: `<Experience />` | `experience` in `content.ts` |
| Positions and responsibilities | `About/About.tsx`: `<PositionsAndResponsibilities />` | `positions` in `content.ts` |
| Blog placeholder | `About/About.tsx`: `<Blog />` | `About/Blog.tsx` |
| Contact (links and form) | `About/About.tsx`: `<Contact />` | `contact` in `content.ts` + `About/Contact.tsx` |
| Helix strip | `Footer/Footer.tsx`: `<ASCIIHelix />` | Optional: also remove `.helix-canvas` CSS |
| Footer entirely | `App.tsx`: `<Footer />` | `Footer/Footer.tsx` |
| Flow field | `App.tsx`: `<FlowField />` and its import | See 7G |
| Nav rail (desktop and mobile) | `App.tsx`: pass `nav={null}` or remove the `nav` prop | Set `--rail-clear` to `--gutter` (or remove the `lg:` classes in `Container.tsx`) if the rail is gone |
| Theme switch | `Layout/NavRail.tsx`: `<ThemeToggle />` (desktop rail and mobile panel) | See 7I |
| Social links row | `Home/ASCIIName.tsx`: `<SocialLinks />` (in the tagline row) | `contact` in `content.ts` + `Home/SocialLinks.tsx` |
| Quote section | `App.tsx`: `<Quote />` | `Quote/Quote.tsx` |

#### C2. Hide one row inside a subsection

To hide a single entry (one course, job, project, skill row, achievement or
position), do not touch the component. Comment out its object or string in
the matching array in `src/lib/content.ts` (or `src/data/skills.ts` for
Section 02):

| To hide one | Comment out one item in |
| --- | --- |
| Education row | `education` |
| Coursework chip | `coursework` (one string per line) |
| Experience entry | `experience` (one object) |
| Points inside an experience entry | one string in its `points` array |
| Position | `positions` |
| Achievement | `achievements` in `data/skills.ts` |
| Skill row | `skillRows` in `data/skills.ts` |
| Interest row | `interests` in `data/skills.ts` |
| Currently exploring chip | `focusNow` |
| Project | `projects` (the featured link and the project card both go away) |

To hide only the **Coursework** block and keep the Education rows, comment
out the block in `src/components/About/Education.tsx`, from the `<p>` that
says `Coursework` through the closing `</ul>` of its list:

```tsx
      {/* Coursework hidden for now
      <p className="mt-6 mb-3 ...">
        Coursework
      </p>
      <ul className="flex flex-wrap gap-2">
        {coursework.map((course) => (
          ...
        ))}
      </ul>
      */}
```

Do not empty the `coursework` array instead: the "Coursework" heading would
still show above an empty list. If you only want the JSX block gone for good,
delete the block and also delete `coursework` from the `import` line at the
top of `Education.tsx` and the `coursework` export in `content.ts`.

To hide **Experience** (or any other subsection), comment the tag and its
import in the parent file:

```tsx
// import { Experience } from "./Experience";
...
        {/* <Experience /> */}
```

The same pattern works in `Home/Home.tsx` and `Skills/Skills.tsx`. In
`About/About.tsx` and `Skills/Skills.tsx`, the subsections sit inside
`<div className="space-y-10">`; comment the tag only, not the wrapper `div`.

#### C3. Edit the content under each section

After you hide what you do not need, edit the text of what stays. Most text
is in `src/lib/content.ts` (see section 6 for the full list). Sub-headings and
a few blocks are in the component file.

| Section | Text in `content.ts` | Text in the component |
| --- | --- | --- |
| Home | `profile.asciiName`, `profile.role`, `contact`, `introduction`, `introTags`, `projects`, `focusNow` | Headings "FEATURED WORK" and "CURRENTLY EXPLORING" in `FeaturedProjects.tsx` and `CurrentlyExploring.tsx`; social link labels in `SocialLinks.tsx` |
| Projects | `projects[]`: `title`, `subtitle`, `tags`, `points`, `image`, `links` | Heading "01 Projects" and hint "Four for now" in `Projects/Projects.tsx` |
| Skills | `skillRows[]`, `achievements[]`, `interests[]` and headings in `src/data/skills.ts` | Heading "02 ..." in `Skills/Skills.tsx`; ledger, achievement and interests markup in their components |
| About | `profile`, `contact`, `education[]`, `coursework`, `experience[]`, `positions[]` | Heading "03 ..." in `About/About.tsx`; biography paragraphs in `Biography.tsx`; sub-headings in each component; form labels and notes in `Contact.tsx`; blog note in `Blog.tsx` |
| Quote | — | Quote text in `Quote/Quote.tsx` |
| Footer | `profile.name`, `contact.github`, `contact.linkedin`, `contact.resume` | Credit line in `Footer/Footer.tsx` |
| Nav rail | — | Nav labels in `src/lib/sections.ts`; "INDEX" and mobile menu text in `Layout/NavRail.tsx` |

After the edit, run `npm run typecheck` and look at the section in the
browser (see section 9).

### D. Add a new section (anchor)

Example: add `#notes`.

1. `src/lib/sections.ts`: add `"notes"` to `SectionId`, add
   `{ id: "notes", label: "Notes" }` to `SECTIONS` in the
   position you want in the nav.
2. Create `src/components/Notes/Notes.tsx`:

   ```tsx
   import { Section } from "../ui/Section";
   import { SectionHeading } from "../ui/SectionHeading";

   export function Notes() {
     return (
       <Section id="notes">
         <SectionHeading index="04" title="Notes" />
         <p className="text-sm text-fg">Your content.</p>
       </Section>
     );
   }
   ```

3. `src/App.tsx`: import it and place `<Notes />` where it belongs.
4. Renumber the other headings (`index="01"` etc.) if you care about order.

`Section` gives the anchor, the responsive padding, the top border and the
scroll offset. The nav item, smooth scroll and active highlight work without
more code.

### E. Hero title (`Home/ASCIIName.tsx`)

The title is the supplied WebGL web component. `index.html` loads
`/ascii-cinema-two-truths.js` with `defer`, so it does not block first paint;
it registers `<ascii-cinema>` before the React app runs its effects. `ASCIIName`
creates the tag in a `useEffect`, sets its attributes, mounts it, and patches
its `stage`. If the script has not run yet, `ASCIIName` waits for
`customElements.whenDefined("ascii-cinema")` (up to 10 s) instead of failing
at once; after 10 s, or on a missing stage, no WebGL2, an `error` event, a lost
context or a missing ready signal, it shows the plain-text fallback.

Things you can change:

| Want | Where |
| --- | --- |
| The word shown | `profile.asciiName` in `content.ts` (keep it lower-case and short; 5–6 letters fit best) |
| Two different words (front / backwards) | `piece.setAttribute("text", "wordA/wordB")` (the piece splits on `/`) |
| Screen-reader label | `label` attribute in `ASCIIName.tsx` |
| Title box shape | `aspect-[1120/250]` on the wrapper in `ASCIIName.tsx`. The box is 1120 x 250 px at desktop width and keeps that 4.48:1 ratio at every width, so the wordmark keeps its shape |
| Compact grid columns | `COMPACT_COLS = 84` in `ASCIIName.tsx` (used when the box is under 720 px wide; gives 9–10 rows) |
| Width that switches to the desktop cell size | `COMPACT_MAX_WIDTH = NATIVE_CELL_PX * COMPACT_COLS` (720 px) in `ASCIIName.tsx` |
| WebGL fallback | The `failed` state block in `ASCIIName.tsx` (plain pixel-font wordmark inside the same box) |
| Look: tint, bloom, fill, glyphs | `LOOK` constant at the top of `ASCIIName.tsx` |
| Glyph set | `glyphs` in `LOOK`. A preset name (`ascii`, `hex`, ...) or a custom string; the hero uses `"0123456789abcdef"`, so only lowercase hex digits show |
| Glyph weight | Add `weight` (default `600`) to `LOOK` in `ASCIIName.tsx` |
| Glyph font family | Hard-coded in `public/ascii-cinema-two-truths.js`, see below |
| How long the front pose is held | `HOLD_SECONDS = 3.2` in `ASCIIName.tsx` |
| Let the piece swing and loop again | Remove the `stage.onFrame` wrap in `ASCIIName.tsx` |
| Let slow frames coarsen the glyph grid | Remove `stage.autoQuality = false` |

Why those two `stage` lines exist: the piece's own 16 s loop swings the point
cloud to show the word from the side. For a single word that becomes a dense
cloud with huge glyphs and the name stops being readable. Holding `stage.t`
under 3.2 s keeps it in the clear front pose (the piece holds word A for the
first 22% of the loop = 3.52 s). Do not set `HOLD_SECONDS` above ~3.5 or the
swing starts again. `autoQuality = false` stops slow frames from making the
glyph grid coarser.

Responsive grid: the piece sizes its glyph cells from the `cols: 168` in its
own default look (`cellPx = 1440 / 168` CSS px), and its `stage.setCell(px)`
method sets that cell width directly. `ASCIIName` watches its host with a
`ResizeObserver` and calls `stage.setCell(width / cols)` where `cols` is
`COMPACT_COLS` (84) under 720 px of box width, else `round(width / 8.571)`
(the piece's own desktop cell size). The piece then derives rows from the box
aspect, keeps the canvas backing buffer at CSS size x `min(devicePixelRatio,
2)`, and rebuilds the grid only when the size or columns change. The piece's
own `ResizeObserver` handles canvas sizing; do not set a CSS font size or a
transform scale on the canvas.

Fallback: if the script is missing, WebGL2 is unavailable, the piece fires
`error`, the canvas loses its WebGL context, or the piece is not ready after
10 s, `ASCIIName` sets `failed` and shows `madhav` in `font-heading` inside
the same aspect box. The screen-reader `<h1>` stays in both cases.

Glyph font: the WebGL piece draws each character into a glyph atlas with a
font stack that is hard-coded inside `public/ascii-cinema-two-truths.js`:
`"Cascadia Mono","JetBrains Mono","SF Mono",Menlo,Consolas,"DejaVu Sans Mono","Segoe UI Symbol","MS Gothic",monospace`.
There is no `font` look option.

- Weight only: add `weight` to `LOOK` in `ASCIIName.tsx` (default `600`). The
  stack fonts have no real 600 weight, so the browser may fake it.
- Family: edit the font stack in `public/ascii-cinema-two-truths.js` (the
  served copy; leave `references/title/` alone). Pick a font that has
  lowercase and is loaded before the piece builds the atlas (for example a
  `@font-face` in `index.css` for a file in `public/fonts/`, plus waiting for
  `document.fonts.ready`). Silkscreen has no lowercase, so avoid it here.
- The word silhouette (the point cloud) is sampled with `900 "Arial Black"`
  inside the piece. It does not change with the glyph font.

If you edit the `LOOK` JSON: keep valid JSON inside the `look` attribute.
`bloom` and `fill` are 0 because the soft glow lights the whole square canvas
and shows as a box over the flow field.

Blending: the piece draws an opaque black canvas. `.hero-cinema` in
`src/index.css` uses `mix-blend-mode: screen` (dark) and `invert(1)` +
`multiply` (light) so the flow field shows through the dark areas. Do not add
`z-10`, a mask or `overflow` + `transform` on the wrappers between the title
and `<main>`: any ancestor stacking context or backdrop breaks the blend.

Do not edit `references/title/` or `public/ascii-cinema-two-truths.js`. If you
need a clean copy again, copy it from `references/title/`.

To remove the title completely: see 7C, plus remove
`<script src="/ascii-cinema-two-truths.js"></script>` in `index.html`, the
`.hero-cinema` CSS, and (optionally) `public/ascii-cinema-two-truths.js`.

### F. Banner (`Home/PixelBanner.tsx`)

- Image: `/banner/type2-dark.webp`. The light theme inverts the same file via
  `--banner-filter`; `type2-light.webp` exists but is not used.
- Height: `h-[clamp(84px,11vw,132px)]` on the wrapper.
- Framing: `object-[center_46%]` on the image.
- Dissolve: the `mask-image` classes fade the bottom 42% of the strip, and two
  gradient overlays (`to-bg` bottom, `from-bg` sides) blend it into the page.
  Both read `--bg`, so they follow the theme.
- Swap the image: put the new file in `public/banner/`, change the `src`,
  `srcSet` and `sizes="100vw"`, and update `width`/`height` attributes to its
  pixel size.
- Responsive delivery: `srcSet` lists the width variants (`-768`, `-1280`,
  `-1440`, `-1728`, full `2172w`) and `sizes="100vw"` because the strip spans
  the viewport. The browser picks one file for the screen and pixel ratio.

### G. Flow field (`components/background/FlowField.tsx`)

Canvas 2D, fixed behind the page, redraws every frame outside React state.
It follows the pointer (particles speed up near the cursor), pauses when the
tab is hidden, and draws one still frame when the user prefers reduced motion.

| Constant | Value | Effect |
| --- | --- | --- |
| `PARTICLE_LIMIT` | `300` | Max particles on screen |
| density (in `resize`) | `Math.min(300, Math.max(100, Math.round(width*height/4500)))` | Particles per screen area (min `100`) |
| `ALPHA_LEVELS` | `[0.05, 0.08, 0.12, 0.18]` | Brightness of the 4 trail bands (oldest to newest) |
| line width (in `strokeBuckets`) | `1.15 * (0.5 + --flow-alpha / 2)` | Stroke thickness |
| `TRAIL_LENGTH` | `36` | Points kept per trail |
| `MIN_LIFE`, `MAX_LIFE` | `55`, `125` | Particle life in frames |
| `SPEED` | `0.75` | Base speed |
| `ZOOM` | `0.0025` | Size of the flow pattern |
| `CURSOR_RADIUS` | `85` | Pointer influence radius (px) |
| `SPEED_BOOST` | `3.2` | Extra speed near the pointer |
| `FRAME_INTERVAL` | `1000 / 45` | 45 fps cap |
| DPR cap | `1.5` and `sqrt(2_200_000 / area)` | Keeps the canvas cheap on big screens |

Brightness is controlled in two places:

- `--flow-ink` (colour, RGB numbers) and `--flow-alpha` (multiplier) in
  `src/index.css` for each theme.
- `ALPHA_LEVELS` in `FlowField.tsx` for the band curve.

Make it stronger: raise `ALPHA_LEVELS` or `--flow-alpha` (dark is `0.65`). Make it
softer: lower them. Keep it dimmer than body text so it does not fight reading.
If it still competes with content, lower the values; do not add more particles.

To hide the flow field without deleting code: remove `<FlowField />` from
`App.tsx` (see 7C). To pause the animation entirely, set `PARTICLE_LIMIT = 0`
— not recommended; removing the component is cleaner.

### H. Footer and helix (`Footer/Footer.tsx`, `Footer/ASCIIHelix.tsx`)

The helix is a 2D canvas: two binary strands that cross as a wave, with rungs.
The user approved it as is ("keep it as is"), so leave it alone unless asked.

| What | Where |
| --- | --- |
| Strip height | `h-24` (96 px) on the wrapper in `ASCIIHelix.tsx`; the wave uses `AMPLITUDE = 0.34` of that height |
| Cell size / speed / wavelength | `CELL = 8`, `SPEED = 1.5`, `WAVELENGTH = 26`, `FPS = 30` at the top of `ASCIIHelix.tsx` |
| Colours | Read from `--hl` (near strand), `--muted` (far strand), `--line` (rungs); updated on theme change |
| Fade-in and top dissolve | `.helix-canvas` in `src/index.css` (700 ms fade after 600 ms, top mask) |
| Footer links | `contact.github`, `contact.linkedin`, `contact.resume` |
| Credit line | `Footer.tsx`: `{profile.name} — {new Date().getFullYear()}` |

### I. Theme and light mode

- Default theme is set in `index.html` (the fallback `"dark"` in the inline
  script). Change it there if you want light as the default.
- All colours are in `src/index.css` under `:root` and `:root[data-theme="light"]`.
  Change a token and the whole page follows.
- Light mode still needs tuning: palette, flow field weight (`--flow-alpha`
  `0.45`, `--flow-ink` `40 40 40`) and `.hero-cinema` (`invert(1)` +
  `multiply`). It was never reviewed in a browser; treat it as provisional.
- To drop the theme switch: remove `<ThemeToggle />` from `NavRail.tsx` (both
  the desktop rail and the mobile panel) and the inline script in `index.html`
  can stay (it just applies the stored/default theme).

### J. Contact form (`About/Contact.tsx`)

The form sends through Web3Forms (`https://api.web3forms.com/submit`) with
`fetch` and a JSON body. No backend and no new dependency.

- **Access key**: read from `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`. Put
the real key in `.env.local` (ignored by git); `.env.example` holds an empty
placeholder. Vite puts every `VITE_*` variable into the browser bundle, so the
key is visible to visitors. Web3Forms expects this.
- **Payload**: `access_key`, `subject` (`Portfolio enquiry from <name>`),
`from_name` (`Madhav's Portfolio`), `replyto` (visitor email), `name`, `email`,
`message`, `botcheck`.
- **Fields**: `name`, `email`, `message` (all required; email has a format
check; max lengths 100 / 254 / 4000). Hidden inputs carry the key, subject and
`from_name`. The `botcheck` checkbox is the Web3Forms honeypot: it is hidden
from people and never filled by them.
- **States**: `idle`, `submitting` (button disabled, text "Sending...",
duplicate submits blocked), `success` (only after HTTP OK and
`success: true`; form resets), `error` (fields kept; message shows the
problem and the email address). Validation errors focus the bad field.
- **Screen readers**: a polite `role="status"` line for progress and success,
and an assertive `role="alert"` line for errors. No submission data is logged
to the console.
- If the key is missing, the form shows the error state and points to the
email link instead of calling the API.
- To change the design or wording, edit `src/components/About/Contact.tsx`.

### K. Blog (`About/Blog.tsx`)

No posts exist, so the section is a `Placeholder` marked "Coming later". Keep
it that way unless Madhav supplies real posts.

To add posts later:

1. Add an array in `src/lib/content.ts`:

   ```ts
   export const posts = [
     { title: "Post title", date: "2026-12-15", href: "/blog/post-slug" },
   ] as const;
   ```

2. In `Blog.tsx`, map over `posts` and render links (or a placeholder when the
   array is empty).
3. There is no blog route yet. Either link to external posts (Notion, Medium)
   or add pages/routing — that is new scope, see section 12.

### L. Projects (`Projects/ProjectCards.tsx`, `content.ts`)

Each project in `content.ts` is:

```ts
{
  id: "poqu-riscv",              // unique project key
  anchorId: "project-poqu-riscv", // id on the card root; used by anchor links
  title: "PoQu-RISC-V",
  subtitle: "RISC-V SoC with an ML-DSA NTT accelerator",
  image: "/projects/poqu-riscv.webp",
  tags: ["SystemVerilog", "FPGA", "Ibex", "Artix-7"],
  links: [],                     // verified URLs only; empty shows placeholders
  points: ["...", "..."],
}
```

Card layout (`ProjectCards.tsx`): rounded image at the top, then title,
subtitle, description paragraphs, and a bottom row with tags on the left and
links on the right. Each `points` entry renders as a plain `<p>` in a
`space-y-2` block, with no bullet or dot. The bottom row uses `mt-auto`, so
cards in the same row line up even when the text lengths differ. The grid is
two columns from `md` up and one column below that.

- **Featured Work:** the Home block shows only the projects listed in
  `FEATURED_PROJECT_IDS` at the top of `Home/FeaturedProjects.tsx`
  (`"poqu-riscv"` and `"sky-sentinels"`, in that order) and reads the count
  from that selection. The main Projects grid still shows every entry in
  `projects[]` (all four).
- **Add a project:** add an object with a new unique `id` and `anchorId`
  (for example `project-my-project`). The project card grid updates itself.
  Add its `id` to `FEATURED_PROJECT_IDS` if it should also show on Home. If a
  Skills row should link to it, set the same value as `projectAnchor` in
  `src/data/skills.ts`. Update the "Four for now" hint in
  `Projects/Projects.tsx` by hand.
- **Project anchors:** the card root uses `id={project.anchorId}` and
  `scroll-mt-8`. Featured-work links and Skills labels both link to
  `#<anchorId>`. The current ids are `project-poqu-riscv`,
  `project-cmos-tia`, `project-sky-sentinels` and `project-teng-analysis`.
  Keep `anchorId` in `content.ts` and `projectAnchor` in `data/skills.ts` in
  sync when you rename one.
- **Add an image:** put the WebP in `public/projects/`, then add a job to
  `scripts/prepare-assets.mjs` if it comes from `references/` and run
  `npm run assets` (it writes the full image and the smaller width variants).
  Add `imageSrcSet` to the project in `content.ts` listing the variants with
  their `w` widths. Cards use `sizes="(min-width: 1024px) 508px, (min-width:
  768px) calc(50vw - 6rem), calc(100vw - 76px)"` and `loading="lazy"`.
- **Remove a project:** delete the object. Nothing else points at it.
- **Project links:** no project has a verified URL yet, so every `links` array
  is empty and the card shows two muted placeholder icons (GitHub and an
  external-link arrow). When Madhav supplies a real URL, add it to `links`:

  ```ts
  links: [{ label: "GitHub", href: "https://..." }],
  ```

  The card then renders a real icon link in the bottom-right corner. The icon
  is chosen from the label: `GitHub` uses the GitHub mark, labels with
  `doc`, `report` or `paper` use a document icon, and anything else uses an
  arrow. Do not add fake links.

### M. Resume, favicon, meta

- Resume download: `Footer.tsx` links to `contact.resume` = `/resume.pdf`.
  The served file is `public/resume.pdf`. To update it, replace
  `public/resume.pdf` (the root `resume.pdf` is the original copy). Keep the
  same filename or update `contact.resume`.
- Favicon: `index.html` links `/favicon.svg` (SVG), `/favicon-32.png` and
  `/favicon-16.png` (PNG fallbacks), and `/apple-touch-icon.png` (180 x 180
  Apple touch icon). All four files live in `public/`. The SVG is the source
  of truth: near-black rounded square (`#080808`), dark-grey border
  (`#303030`), white M monogram (`#F2F2F2`), 64 x 64 viewBox. The PNGs were
  rendered from the same SVG with the existing `sharp` package, at the same
  1:1 aspect ratio. To change the icon, replace `public/favicon.svg` and
  re-render the three PNGs.
- Page title and meta description: `index.html`.

### N. Navigation rail (`Layout/NavRail.tsx`)

- Desktop (from `lg`, 1024 px): fixed vertical rail on the right, vertically
  centred. Shows the `INDEX` label, the four entries from `SECTIONS`, and the
  theme switch. The active entry is bright with a short line; inactive entries
  are muted and show a small line on hover.
- The rail floats inside the right outer margin. From `lg` up, `Container`
  gives both sides at least `--rail-clear` (112 px), and the rail is 5 rem
  wide with a 12–16 px right offset. No layout column is reserved for it;
  `MainContent` has no padding. If you change `--rail-w`, keep `--rail-clear`
  larger than `--rail-w` plus the right offset.
- Mobile and tablet (below `lg`): the rail is hidden. A small round menu button
  sits at the bottom-right. It opens a panel with the same four entries and
  the theme switch. Keyboard: opening the panel moves focus to its first item.
  `Escape` closes it and returns focus to the menu button. Choosing an item
  closes the panel, returns focus to the menu button and scrolls to the
  section. A click outside closes the panel. Focus outlines use the global
  `:focus-visible` rule.
- To add or rename an entry: edit `SECTIONS` in `src/lib/sections.ts`. The
  rail, the mobile panel and scroll-spy all use that list.
- To change the rail width or spacing: edit `--rail-w` in `src/index.css` and
  the classes in `NavRail.tsx`.

### O. Social links row (`Home/SocialLinks.tsx`)

- Sits directly under the hero title and role line, before the introduction.
- Links come from `contact` in `content.ts`: GitHub, LinkedIn, `mailto:` email
  and the resume file. Do not add a link without a real destination.
- Icons are monochrome and use `currentColor`. GitHub and LinkedIn marks are
  inline SVGs in `ui/BrandIcons.tsx` because lucide has no brand icons (D9);
  email and resume use lucide `Mail` and `FileText`.
- Each link has `aria-label` and `title` with its name, and a 36 px square hit
  area. External links open in a new tab.
- To add or remove a link: edit the `LINKS` array at the top of
  `SocialLinks.tsx`.

### P. Quote section (`Quote/Quote.tsx`)

- Placed in `App.tsx` after `<About />` and before `<Footer />`.
- The text is the `QUOTE` constant at the top of `Quote.tsx`. No author is
  shown; do not add one unless Madhav supplies it.
- Styling: outlined `figure` with `border-line`, `rounded-lg`, padding and an
  italic `blockquote`. It uses the shared `Container`, so it lines up with the
  other sections.
- To remove it: delete the `<Quote />` tag and import in `App.tsx`.

### Q. Content width and margins (`src/index.css`, `ui/Container.tsx`)

- `--content-max: 70rem` (1120 px) is the widest the inner content column gets.
- `--gutter: clamp(1.25rem, 4vw, 3rem)` is the outer margin on small screens:
  20 px on phones, capped at 48 px.
- `--rail-clear: 7rem` (112 px) is the minimum outer margin on each side from
  `lg` up. The rail floats inside the right margin, not in its own column.
- `Container` sets `max-width: calc(var(--content-max) + 2 * side)` and
  `padding-inline: side`, where `side` is `--gutter` below `lg` and
  `max(--gutter, --rail-clear)` from `lg` up. The content stays centered in
  the full viewport with equal margins. At 1440 px: 1120 px content and 152 px
  margins; the 80 px rail sits 16–96 px from the right edge. At 1920 px:
  1120 px content and 392 px margins. Below 1360 px the margins shrink to
  112 px so the rail never overlaps content.
- Every section uses `Container` (directly or through `Section`), so changing
  these tokens changes all sections together. Do not set widths per section.

### R. Skills, achievements and interests (`src/data/skills.ts`)

All Section 02 content lives in `src/data/skills.ts`; the components under
`Skills/` only render it.

- `skillRows: SkillRow[]` — `{ label, items[], projectAnchor?, muted? }`.
  Items render joined with ` · `. `projectAnchor` turns the label into an
  anchor to the matching project card. `muted: true` uses the muted token
  ("Still exploring").
- `achievements: Achievement[]` — `{ title, subtitle, year? }`, rendered in
  array order inside an `<ol>` with Silkscreen indices `01`, `02`, ... `year`
  stays hidden unless supplied; no years are confirmed yet.
- `interests: string[]` — empty by default. While empty, `Interests` renders
  nothing at all (no heading, no container, no gap). Add strings and the
  one-line row list appears automatically.
- `skillsHeading`, `achievementsHeading`, `interestsHeading` — block headings.

Project anchors: cards take `id={project.anchorId}` from `projects[]` in
`content.ts` and use `scroll-mt-8`. The ids are `project-poqu-riscv`,
`project-cmos-tia`, `project-sky-sentinels` and `project-teng-analysis`.
Featured-work links and Skills labels both point at those ids.

---

## 8. Assets and scripts

`references/` holds the original brief, wireframe, banners, screenshots, fonts
and ASCII pieces. **Never modify, rename, move or delete anything inside it.**
Copy out what you need.

- `npm run assets` runs `scripts/prepare-assets.mjs`: reads the banner PNGs and
  project screenshots from `references/`, converts them with `sharp` into WebP
  files in `public/banner/` and `public/projects/`, and writes the smaller
  width variants (`<name>-<width>.webp`) listed in each job's `variants`
  array. All variants use the same quality as the full image. Edit the `jobs`
  array to change sizes, quality (0–100) or add files. Originals stay
  untouched.
- `npm run fonts` runs `scripts/convert-fonts.mjs`: converts any `.ttf` in
  `public/fonts/` to `.woff2` next to it using `wawoff2`. The site loads WOFF2
  only.
- `public/` files are served from the site root. All image and font paths start
  with `/` (for example `/fonts/...`, `/projects/...`, `/resume.pdf`). If the
  site is ever hosted under a subpath (like `example.com/portfolio/`), either
  set `base` in `vite.config.ts` and prefix those paths, or host it at the
  domain root.

---

## 9. Check your work

1. `npm run typecheck` — catches wrong types and typos in content objects.
2. `npm run build` — catches build errors and reports bundle size.
3. Open `http://127.0.0.1:5173` (dev server) and look at the change in the
   browser. Check both a narrow (mobile) width and a desktop width.
4. Check the nav still highlights the right section and the anchors scroll to
   the right place.
5. If you touched the theme, check both themes. Remember light mode is not
   tuned yet.

Things that look broken but are not:

- The flow field is dim on purpose. It sits behind the text and should stay
  weaker than it.
- The hero title does not swing. That is D27 (see 7E).
- The contact form sends through Web3Forms when `VITE_WEB3FORMS_ACCESS_KEY`
  is set in `.env.local`. Without a key it shows an error and points to the
  email link.
- The blog says "Coming later".

---

## 10. Build and deploy

- `npm run build` writes the static site to `dist/` (HTML, CSS, JS, fonts,
  images, the title script, `resume.pdf`).
- Git: local repository on `main`, no remote yet. Ignored by `.gitignore`:
  `.env.local` and other `.env*` files (except `.env.example`), `*.local`,
  `references/`, `node_modules/`, `dist/`, `.vercel/`, logs, coverage,
  `*.tsbuildinfo`, the root `resume.pdf` copy (the served copy is
  `public/resume.pdf`), and the local verification screenshots
  (`flow-preview-*.png`, `preview-*.png`, `stage*.png`).
- Vercel: `vercel.json` in the project root sets the response headers. The
  Content-Security-Policy allows scripts only from this site plus the SHA-256
  hash of the inline theme script in `index.html`. If you edit that inline
  script, recompute the hash and update `vercel.json`:
  `node -e 'const h=require("fs").readFileSync("index.html","utf8").match(/<script>([\s\S]*?)<\/script>/)[1];console.log("sha256-"+require("crypto").createHash("sha256").update(h).digest("base64"))'`.
  It also sets `X-Content-Type-Options: nosniff`, `Referrer-Policy:
  strict-origin-when-cross-origin`, `X-Frame-Options: DENY`,
  `Permissions-Policy` (camera, microphone, geolocation, payment and usb off),
  and `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`
  only (the hashed Vite files). HTML, fonts, images, `robots.txt` and
  `resume.pdf` are not given immutable caching.
- Vercel project settings: framework preset Vite, build command
  `npm run build`, output directory `dist`, and the environment variable
  `VITE_WEB3FORMS_ACCESS_KEY` added in the project settings (read at build
  time). No rewrites or Functions are needed.
- `dist/` and `node_modules/` are ignored by `.gitignore`.

---

## 11. Rules to keep

These came from Madhav during the build:

- Do not change anything in `references/`.
- Dark palette and monochrome look are final. Light mode is deferred.
- Banner is TYPE2 as a short dissolving header strip, with hero content below
  it, never on top.
- Hero title sizing and position stay as they are.
- Footer helix stays as is (2D canvas).
- Do not invent links, dates or content. Unknown project links, blog posts,
  dates and wording wait for Madhav.
- The contact form must not show success unless the service confirms it.
- Flow field should read as white/grey lines with opacity that does not
  interfere with the text.
- Keep `context.md` and `decisions.md` updated when you change the project.

---

## 12. Known gaps and future scope

1. ~~Contact form delivery~~ — connected to Web3Forms (stage 7, D38).
   Live delivery needs a real key in `.env.local`. See 7J.
2. **Light mode** — palette, flow field weight and hero blend are provisional
   and untuned. See 7I.
3. **Project links** — GitHub, demo and report URLs per project are missing.
4. **Blog** — no posts. Placeholder only; a real blog needs content and either
   external links or new pages/routing.
5. **Wording** — biography and summary text come from `resume.pdf`. Madhav
   wants to replace them with his own words later.
6. **Achievement dates** — not stated in the resume, so none are shown.
7. **Interests** — `interests` in `src/data/skills.ts` is empty by design; the
   block stays hidden until Madhav adds entries.
8. **Hero title on real devices** — checked in headless Chrome; frame rate on
   a real GPU and phone was not measured.
9. **Deployment** — local git repository on `main` (no remote yet), no host,
   no domain, no social preview image, no sitemap. `robots.txt` allows normal
   indexing; add a sitemap once the domain is chosen.
10. **Tests** — none. Changes are checked by typecheck, build and looking at the
    page.

---

## 13. Where the history lives

- `context.md` — current state, what works, known issues.
- `decisions.md` — every decision with alternatives and reasons (D1–D35).
- `guide.md` — this file.

When you make a change that alters behaviour or design, add a short note to
`context.md` and a decision entry to `decisions.md`.
