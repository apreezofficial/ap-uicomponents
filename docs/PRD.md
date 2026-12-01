# PRD: AP UI Components site (Next.js)

Hand this file to Codex as the single source of truth. Every number below was measured from the live reference page (https://ora.ai/) at a 1440x900 viewport using computed styles, so match them exactly. Where a value is a token, use the token.

## 1. Goal

Build a marketing and documentation site for a UI component library, in Next.js 16 (App Router, TypeScript, Tailwind 4). The site must look and move like the reference: warm paper background, black ink, very tight type, hairline borders, 16px-radius cards, and subtle generative canvas art.

**Do not copy** the reference's logo, name, photos, proprietary fonts, or marketing copy. Use the copy in section 7, our own wordmark, and our own artwork.

Existing repo state: Next 16.1.6, Tailwind 4, TypeScript, `src/` directory, alias `@/*`. A first landing page already exists on branch `main-app` (PR #2). **This PRD supersedes it**: replace its styling, because it used the wrong fonts, radii, and layout. Reuse the file structure if convenient.

## 2. Design tokens (exact)

### Color
| Token | Value | Use |
|---|---|---|
| `--page` | `#f2f0e8` (rgb 242,240,232) | body / hero background |
| `--paper` | `#f4f2eb` | card surface (beige-100) |
| `--paper-app` | `#f9f7f2` | app background (lower use) |
| `--surface-muted` | `#ede9dd` | hover fill on rows |
| `--border` | `rgba(0,0,0,0.07)` | all hairlines (cards use this, rails use 75% of it) |
| `--ink` | `rgba(0,0,0,0.92)` | body text |
| `--foreground` | `#000` | headings |
| `--ink-secondary` | `rgba(0,0,0,0.698)` | hover text, secondary |
| `--ink-tertiary` | `rgba(0,0,0,0.6)` | paragraphs, nav links, captions |
| `--ink-quaternary` | `rgba(0,0,0,0.36)` | input placeholder |
| `--button` | `rgba(0,0,0,0.92)` | primary button fill |
| `--button-fg` | `rgba(255,255,255,0.91)` | primary button text |
| `--button-soft` | `rgba(0,0,0,0.05)` | secondary button fill |
| `--button-soft-fg` | `rgba(0,0,0,0.84)` | secondary button text |
| `--eyebrow` | `#5bafef` (blue-500) | section eyebrow label |
| `--blue-700/800/900` | `#3c87be / #3671a0 / #2e5c82` | score/grade accents |
| `--orange-600/700/800` | `#ec6244 / #d34e37 / #b34031` | bad/low accents |
| `--green` | `#22c55e` | live/ok dot |

Dark rail color for terminal-style panels: `#1e1c19` with text `#f7f5ef`.

### Typography
Reference fonts are licensed (`alteHaas`, `wagram`) so substitute:
- **Display / intro / headings:** Inter Tight (Google Fonts), weight 400.
- **UI / body:** Inter, weights 400 and 500.
- **Mono (code, CLI):** Geist Mono.

Type scale (name, size / line-height, letter-spacing, weight, font):
| Class | Size / LH | Tracking | Weight | Font | Color |
|---|---|---|---|---|---|
| `type-display` | 56 / 56 px | -1.68px (-0.03em) | 400 | display | #000 |
| `type-h2` | 40 / 48 px | -1.2px (-0.03em) | 400 | display | #000 |
| `type-lead` | 22 / 26.4 px | -0.66px | 400 | display | ink, tabular-nums |
| `type-h3` | 20 / 24 px | -0.6px | 400 | display | #000, hover ink-secondary |
| `type-intro` | 18 / 23.4 px | -0.54px | 400 | display | ink-tertiary |
| `type-eyebrow` | 16 / 16 px | -0.48px | 400 | display | #5bafef |
| `type-body-lg` | 16 / 22.4 px | -0.16px | 400 | ui | ink-tertiary |
| `type-body` / `type-caption` | 14 / 19.6 px | -0.14px | 400 | ui | ink-tertiary |
| `type-label` | 14 / 19.6 px | -0.14px | 500 | ui | #000 |
| button text | 14 / 19.6 px | -0.16px | 500 | ui | per button |
| `type-annotation` | 14 / 19.6 px | -0.14px | 400 | ui | ink-tertiary |
| `type-annotation-sm` | 11 / 15.4 px | normal | 400 | ui | ink-secondary |
| `type-nano` | 12 / 16.8 px | -0.12px | 400 | ui | ink-tertiary |

Headings use `text-wrap: balance`; intro paragraphs use `text-wrap: pretty`. Body base: 16 / 24 px, tracking -0.16px.

### Radius, shadow, spacing
- Card radius **16px**. Primary/secondary small button **14px**. Large button **17px**. Input field container **21px**. List-row/chip radius **4px**. Media (canvas/photo) **16px**. Pills (nav links) **9999px**.
- Page horizontal padding 24px; section padding inside cards `112px 80px` (lg), `80px 40px` (md), `80px 24px` (base).
- Floating shadow for the sticky pill: `0 1px 2px rgba(0,0,0,0.06)` family, same as `--shadow-brand-raised`: `0 1px 2px #0000000f, 0 2px 6px -2px #0000000d, 0 0 0 1px #00000012`.
- Card shadow (where needed): `0 1px 3px #1a181514, 0 8px 24px -12px #1a18151f`. Popover: `0 28px 70px -12px #1a181538`.

### Motion
- Easings: `--ease-out: cubic-bezier(.22,1,.36,1)`, `--ease-standard: cubic-bezier(.4,0,.2,1)`, `--ease-spring: cubic-bezier(.34,1.56,.64,1)`.
- Durations: fast .15s, base .2s, slow .3s, slower .5s.
- All buttons, links, rows: `transition: color/background-color/border-color .15s var(--ease-standard)`.
- Sticky CTA pill: `opacity` and `translate` over **.5s var(--ease-out)**.
- Keyframes to implement: `hero-in` (opacity 0→1, translateY 24px→0, slight blur 6px→0), `hero-in-soft`, `fade-in-up` (16px), `fade-in`, `scroll-left` (marquee), `shimmer`, `blink`, `ping`, `pulse`, `spin`, `accordion-down/up`.
- Respect `prefers-reduced-motion` (disable all of the above and canvas animation).

## 3. Page frame

- Viewport 1440: a centered **rail frame** 1280px wide at x=80, with `border-left` and `border-right` 1px `rgba(0,0,0,0.0529)` (border/75). Rails run the full page height behind all sections after the hero. Max site width **1680px** (`max-w-site`), centered.
- Sections after the hero are **cards**: `x=88`, width 1264 at 1440, `border: 1px solid var(--border)`, `background: #f4f2eb`, radius 16, padding `112px 80px`. Cards sit 8px inside the rails.
- Body background `#f2f0e8`.

## 4. Components

### 4.1 Nav (sticky, height 56px)
- `max-w-site`, flex, `justify-between`, padding `0 24px` (content inset to x=88 at 1440 via container).
- Left: wordmark (our own, 43x16 svg at x=88, y≈12).
- Right cluster: links `Leaderboard`-style items. Each link: `type-caption` 14/19.6, height **32px**, padding `0 12px`, margin `0 -12px`, radius full, color ink-tertiary, hover ink-secondary. A dropdown item (`Company`) with a small chevron, 4px gap.
- Primary small button at far right: **h32, px12, radius 14**, bg `--button`, text `--button-fg`, 14/500, gap 6, margin-left 4px.
- Mobile: links collapse to a Menu button (soft button, h32 px16 radius 14) opening a full panel with Close.

### 4.2 Buttons
| Variant | Height | Padding-x | Radius | Fill | Text |
|---|---|---|---|---|---|
| default-sm (nav) | 32 | 12 | 14 | `--button` | `--button-fg` |
| default (inline) | 36 | 16 | 14 | `--button` | `--button-fg` |
| lg (hero/cards) | **44** | **32** | **17** | `--button` | `--button-fg` |
| soft lg | 44 | 32 | 17 | `--button-soft` | `--button-soft-fg` |
| ghost | 36 | 12 (left 10) | 14 | transparent | ink-secondary |
All: inline-flex, centered, gap 6 (sm) or 8 (lg), 1px transparent border, `cursor:pointer`, 14/500, tracking -0.16px, transition .15s standard. Focus-visible: 3px ring in `--ring` (`#1a1a1a`).

### 4.3 Hero scan field
- Container width **500px**, centered. Field is a single rounded pill row: soft fill `rgba(0,0,0,0.05)` container, radius 21, padding 4px; input flex-1, `padding-left 16px`, font 14/19.6 (16px on mobile), placeholder ink-quaternary, no outline; button lg (44h, 149w) at the right.
- Below the field: annotation line `mt 16px`, `min-height 20px`, centered, `type-annotation`.
- Total form block ≈ 88px tall.

### 4.4 Stat line (under hero)
Row centered, `gap-x 16px`, wraps. Number in `type-lead` (22/26.4, tabular-nums), label in `type-body-lg`, separated by a `·`.

### 4.5 Ranked list column (leaderboard)
- Grid: 3 columns, each **304px wide**, gap **48px** (column x at 216 / 568 / 920 in a 1264 card). Two rows, row pitch ≈ **201px**.
- Column title `type-h3` (20/24, -0.6px).
- Each row: `type-body` 14/19.6, height **28px**, `padding 4px 8px`, `margin 0 -8px`, flex `justify-between`, gap 16, radius **4px**, hover bg `--surface-muted`. Left: rank number then 16px favicon-size icon then name; right: score (tabular).
- Footer link below the grid: ghost button `View the full ...`, centered.

### 4.6 Feature section (two columns)
- Each feature is a full-height panel (min-height 900px at 1440). Left column: eyebrow (`type-eyebrow`), `h2` `mt 16px` (`type-h2`, max ~3 lines, balanced), paragraph `type-body-lg`/`type-intro` color ink-tertiary, then a lg button. Right column: media canvas ~947px wide, full panel height, `touch-action: pan-y`, no border.

### 4.7 Paired cards (Research / API)
Two cards side by side, each **531px** wide with ~104px gap (x=137 and x=772 at 1440): `h2` (`mt 16px`), soft lg button, and a 531x482 media block with radius 16 beneath/beside.

### 4.8 Photo + text row (Careers-style)
Left: `h2` + short paragraph + text link with arrow. Right: two photo tiles, radius 16, large one ~2/3 width, small ~1/3, equal height ≈ 190px at 0.55 scale (~345px at 1440).

### 4.9 Latest posts
- 12-col grid: `h2` ("Latest") in cols 1-3 with `-mt 10px`; list in cols 4-12.
- Featured post: flex column, image radius 16, then title (`type-h3`-ish 20/24), excerpt `type-body`, meta line (`Nov 13, 2026 · 5 min`) in `type-body`.
- Compact posts: `padding 16px 12px`, gap 8, radius 4, hover bg `--surface-muted`, divider hairlines between.
- Bottom: `View all` link.

### 4.10 Sticky CTA pill
Fixed, `bottom 24px`, centered, `z-40`, inset-x 0 with `px-4`. Button default (h36 px16 radius 14, black). Hidden while hero is in view; fades/translates in after scrolling past the hero (.5s ease-out); hidden again near the footer.

### 4.11 Final CTA card
Card as in section 3, content centered: `type-display` heading (56/56), `type-intro` paragraph, field (same as 4.3) with an arrow button, annotation underneath.

### 4.12 Footer
- `max-w-site`, padding `240px 128px 48px` (lg), `min-height 868px`, flex column.
- Big centered wordmark (130x48) above the columns.
- Four columns (Product, Resources, Company, Contact): column title `type-label`, links `type-body` ink-tertiary hover ink-secondary, row pitch **32px**.
- Bottom row: `© year Name` left, small note right, `type-body`.

## 5. Page layout (top to bottom, 1440 reference y-positions)

| y | Section |
|---|---|
| 0 | Nav (sticky, h56) |
| 0-900 | Hero: full-bleed canvas background, `min-height max(40rem,100svh)`, centered stack: `type-display` h1 (max 500 wide), `type-intro` `mt 24px`, scan field `mt` ~ 32px, stats line near bottom (y≈841) |
| 907 | Card: eyebrow, h2, intro, two buttons, 3x2 ranked lists, ghost link (card height ≈ 965) |
| 2100-3000 | Feature 1 (research) |
| 3000-3900 | Feature 2 (journey) |
| 3900-4600 | Feature 3 |
| 4674 | Paired cards (media + CLI) |
| 5670 | Careers-style row |
| 6271 | Latest posts |
| 7519 | Final CTA card |
| 7900 | Footer (868 tall) |
Total document height ≈ 8768px at 1440.

## 6. Responsive
- `lg` 1024+: as above. `md` 768-1023: card padding `80px 40px`, leaderboard 2 columns, features stack (text then media). `<768`: card padding `80px 24px`, single column, h1 clamps to 40px / 40px, h2 32 / 36, button lg full width, nav collapses, fields 16px font.
- Rails hide below `md`; cards go edge to edge with 16px side margins.

## 7. Copy (ours, replaces the reference text)
- Nav wordmark: **AP UI**. Links: Components, Docs, Templates, Changelog, GitHub. Primary: **Get started**.
- Hero h1: **Interface parts, ready to ship.**
- Hero intro: **Accessible, themeable React components built for Next.js and Tailwind.**
- Hero field placeholder: `npx ap-ui add button` (button label **Copy**). Annotation: *Copies the install command.*
- Stats line: **48** components · **100%** TypeScript · **0** runtime dependencies.
- Card eyebrow **Components**, h2 **Everything your product needs.** Intro **Browse by category, copy the code, ship.** Buttons **Browse all**, **Read docs**.
- Ranked-list columns (replace score with item count): Inputs, Buttons, Layout, Feedback, Navigation, Data display, each listing 3 component names and a count.
- Feature 1 eyebrow **Design tokens**, h2 **One palette, every component.** Feature 2 eyebrow **Motion**, h2 **Animation that stays out of the way.** Feature 3 eyebrow **Accessibility**, h2 **Keyboard and screen-reader ready.**
- Paired cards: **Own the code. Copy it into your repo.** / **Add anything from your terminal.**
- Careers-style row becomes **Community**: *Join the people building with AP UI.* with a link **Join the discussion**.
- Latest: three placeholder posts.
- Final CTA h2 **Start building with AP UI.** Field `npx ap-ui init`. Footer: Product (Components, Templates, Changelog), Resources (Docs, Guides, Accessibility), Company (About, Contact, Privacy), Contact (GitHub, X, Email).

## 8. Assets
- Wordmark: simple text/SVG of our own.
- Generative art (hero background, feature media): the reference uses WebGL/Canvas particle scenes (point clouds, isometric blocks). Build our own with `<canvas>` (2D) or `three`/`@react-three/fiber`, monochrome particles in ink on the paper background, slow idle drift, pointer-parallax, paused when off-screen and under reduced motion. Provide a static SVG/PNG fallback.
- Photos: use placeholders (own or licensed).

## 9. Tasks for Codex (in order)
1. **Tokens and fonts:** rewrite `src/app/globals.css` with section 2; load Inter, Inter Tight, Geist Mono via `next/font`; define the `type-*` utility classes exactly as in the table.
2. **Primitives:** `Button` (all variants), `Field` (scan input), `Card`, `RankedList`, `Eyebrow`, `Rails` frame, using `src/components/ui/`.
3. **Shell:** Nav (sticky, mobile menu), Footer, sticky CTA pill (IntersectionObserver driven).
4. **Sections** in the order of section 5.
5. **Canvas art:** hero background + 3 feature visuals, with fallbacks and reduced-motion handling.
6. **Motion:** hero entrance, scroll reveals, hover/transition timings from section 2.
7. **Responsive** behavior from section 6.
8. **QA** (below).

## 10. Acceptance criteria
- At 1440x900 the measured values in sections 2-5 match within 1px (check with devtools computed styles): h1 56/56/-1.68px, h2 40/48/-1.2px, lg button 44h/32px padding/17px radius, nav 56h, card padding 112/80 and radius 16, list rows 28h with 4px radius, rails 1280 wide at x=80.
- No horizontal scroll at 375, 768, 1024, 1440, 1920.
- `npm run lint` and `npm run build` pass; no console errors.
- Lighthouse accessibility ≥ 95; all interactive elements keyboard-reachable with visible focus; contrast of ink-tertiary text on `#f2f0e8` checked for AA at body sizes.
- Animations honor `prefers-reduced-motion`; canvases pause off-screen.
- No ora.ai logo, name, copy, photos, or fonts appear anywhere.
