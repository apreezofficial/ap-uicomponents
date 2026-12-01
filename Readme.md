# AP UI

A Next.js 16 marketing and documentation site for AP UI, built from [the PRD](docs/PRD.md). Uses React 19, TypeScript, Tailwind 4, Inter, Inter Tight, and Geist Mono.

```sh
npm install
npm run dev
```

Visit http://localhost:3000. Run `npm run lint` and `npm run build` before shipping.

The site includes responsive component categories, inline guides and sample journal posts, clipboard install commands, a mobile menu, an observer-driven sticky CTA, and original canvas artwork with static SVG fallbacks. Canvas animation pauses off-screen, when the tab is hidden, and for reduced-motion preferences.

The CLI commands, package counts, journal posts, and external community/contact destinations are illustrative product content from the brief; this repository implements the site, not the published component package or CLI.

## Validation

Validated in headless Chrome at widths 375, 768, 1024, 1440, and 1920 with no horizontal overflow. At 1440×900: rails x=80 / width=1280, cards x=88 / width=1264, padding 112px 80px, radius 16px, h1 56/56/-1.68px, h2 40/48/-1.2px, large buttons 44px high / 32px horizontal padding / radius 17px, navigation 56px high, and ranked rows 28px high / radius 4px. Desktop document height is approximately 8754px.

Lighthouse accessibility: **100**. Clipboard copy, mobile menu and Escape, expandable documentation destinations, sticky CTA visibility, and static reduced-motion canvas rendering were checked in Chrome. Automated accessibility checks do not replace manual screen-reader testing.

The PRD's #5bafef eyebrow token is preserved; rendered eyebrow text uses the specified #3671a0 shade to meet AA contrast on paper. Community imagery is original CSS artwork, rather than third-party photography. Sample guides live in expandable sections below the final CTA so navigation has usable destinations.
