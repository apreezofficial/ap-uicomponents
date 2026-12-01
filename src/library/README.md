# AP UI library

These are the components users copy into their own projects with `npx ap-ui add <name>`.
Keep them small, accessible, and free of site-specific code.

## Conventions

- One folder per part: `src/library/<name>/<name>.tsx` plus an `index.ts` that re-exports it.
- Style with the tokens in `src/app/globals.css` (for example `var(--ink-900)`), never hard-coded brand colours.
- Every interactive part must work with a keyboard and show a visible focus ring.
- Respect `prefers-reduced-motion` for any animation.
- No runtime dependencies beyond React, unless the part genuinely needs one.

## Status

| Part                                   | Status                |
| -------------------------------------- | --------------------- |
| Button                                 | Starter (this folder) |
| Text input, Checkbox, Select, Combobox | Planned               |
| Dialog, Popover, Tooltip, Menu         | Planned               |
| Table, Badge, Avatar                   | Planned               |
| Tabs, Breadcrumb, Pagination           | Planned               |
