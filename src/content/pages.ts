/** Page content for the nav routes. Written in the owner's voice; figures are illustrative. */

export type Section = {
  heading: string;
  body: string[];
  items?: [string, string][];
  code?: string;
};

export type PageContent = {
  title: string;
  eyebrow: string;
  intro: string;
  sections: Section[];
  cta?: string;
};

export const PAGES: Record<string, PageContent> = {
  components: {
    title: "Components",
    eyebrow: "Product",
    intro:
      "Small, accessible parts for Next.js and Tailwind. Copy the ones you need into your repo and own the code.",
    sections: [
      {
        heading: "Inputs",
        body: [
          "Text fields, selects, checkboxes, and comboboxes with keyboard support and visible focus.",
        ],
        items: [
          ["Text input", "Labels, hints, and error states built in."],
          ["Select", "Native-first, with a styled option list."],
          ["Checkbox", "Indeterminate state and group labels."],
          ["Combobox", "Search and select with typeahead."],
        ],
      },
      {
        heading: "Overlays",
        body: [
          "Layers that trap focus, close on Escape, and return focus to where you were.",
        ],
        items: [
          ["Dialog", "Modal with focus trap and scroll lock."],
          ["Popover", "Anchored panel for extra detail."],
          ["Tooltip", "Hover and focus triggered, read by screen readers."],
          ["Menu", "Nested menus with typeahead."],
        ],
      },
      {
        heading: "Data display",
        body: ["Tables, badges, and avatars that stay readable at any size."],
        items: [
          ["Table", "Sortable headers and sticky first column."],
          ["Badge", "Compact status labels."],
          ["Avatar", "Image with an initials fallback."],
        ],
      },
      {
        heading: "Navigation and layout",
        body: ["The structural parts most screens need."],
        items: [
          ["Tabs", "Arrow-key navigation between panels."],
          ["Breadcrumb", "Current page marked for assistive tech."],
          ["Pagination", "Compact range with clear labels."],
          ["Stack and grid", "Spacing from your tokens, nothing more."],
        ],
      },
    ],
    cta: "Copy a part into your project.",
  },

  tokens: {
    title: "Design tokens",
    eyebrow: "Product",
    intro:
      "One place for colour, type, radius, and motion. Every part reads from these, so changing a token changes the whole library.",
    sections: [
      {
        heading: "Colour",
        body: [
          "A paper-and-ink palette with a single accent. Contrast is checked for body text and focus rings.",
        ],
        items: [
          ["Paper", "Page and surface backgrounds."],
          ["Ink", "Text, from primary to muted."],
          ["Accent", "Links, focus, and status."],
        ],
      },
      {
        heading: "Type and spacing",
        body: [
          "A small type scale and a spacing step that every part uses, so pages line up without extra work.",
        ],
      },
      {
        heading: "Motion",
        body: [
          "Three easing curves and short durations. Everything respects reduced-motion settings.",
        ],
      },
      {
        heading: "Example",
        body: [
          "Tokens live in one CSS file. Change a value there and every part follows.",
        ],
        code: `:root {\n  --ink-900: #1a1a1a;\n  --paper-100: #f9f7f2;\n  --radius-control: 14px;\n}`,
      },
    ],
    cta: "Make the palette yours.",
  },

  cli: {
    title: "CLI",
    eyebrow: "Product",
    intro:
      "Add a part to your project with one command. The CLI copies the source into your repo; it doesn't install a black box.",
    sections: [
      {
        heading: "Add a part",
        body: [
          "Pick the part you need. The CLI copies its source and adds any tokens it uses.",
        ],
        code: "npx ap-ui add button",
      },
      {
        heading: "Set up a project",
        body: [
          "Run init once to add the token file and your config. It checks your Next.js or Vite setup first.",
        ],
        code: "npx ap-ui init",
      },
      {
        heading: "See what's installed",
        body: [
          "List the parts in your project and whether any have changed since you copied them.",
        ],
        code: "npx ap-ui list",
      },
    ],
    cta: "Install the CLI in under a minute.",
  },

  startups: {
    title: "For startups",
    eyebrow: "Solutions",
    intro:
      "Ship a polished interface without spending your first month on buttons, dialogs, and focus rings.",
    sections: [
      {
        heading: "Start with the basics",
        body: [
          "Copy the parts your first screens need. They're accessible from the start, so you won't have to retrofit them when customers arrive.",
        ],
      },
      {
        heading: "Stay small",
        body: [
          "You only copy what you use. Nothing ships in your bundle that your product doesn't render.",
        ],
      },
    ],
    cta: "Start with the parts you need.",
  },

  "design-systems": {
    title: "For design systems",
    eyebrow: "Solutions",
    intro:
      "A base you fully own. Tokens and parts live in your repo, so your system can move at your pace.",
    sections: [
      {
        heading: "Own the source",
        body: [
          "Parts are copied into your repo, not installed as a dependency. You can change any line without waiting on a release.",
        ],
      },
      {
        heading: "One set of tokens",
        body: [
          "Your brand lives in one token file. Every part picks it up, and nothing drifts between screens.",
        ],
      },
    ],
    cta: "Build your system on a base you own.",
  },

  agencies: {
    title: "For agencies",
    eyebrow: "Solutions",
    intro:
      "Reuse the same parts across client projects, and keep each client's look in their own tokens.",
    sections: [
      {
        heading: "Reuse without copy-paste",
        body: [
          "Keep one library of parts. Each project copies what it needs and sets its own tokens.",
        ],
      },
      {
        heading: "Handover that makes sense",
        body: [
          "Clients get plain source they can read. No proprietary runtime to maintain after you leave.",
        ],
      },
    ],
    cta: "Use one base across every client.",
  },

  docs: {
    title: "Docs",
    eyebrow: "Resources",
    intro:
      "Get a part into your project, then learn how to change it. Written for working developers.",
    sections: [
      {
        heading: "Getting started",
        body: [
          "Install the CLI, run init, and add your first part. You'll need Node 20 or later.",
        ],
        code: "npx ap-ui init\nnpx ap-ui add button",
      },
      {
        heading: "Frameworks",
        body: [
          "Works with Next.js (App Router), Vite, and Astro. Tailwind 4 is required for the default styles.",
        ],
      },
      {
        heading: "Customising a part",
        body: [
          "Edit the copied file directly. It's your code, so there's no wrapper to fight.",
        ],
      },
    ],
    cta: "Ask a question on GitHub.",
  },

  accessibility: {
    title: "Accessibility",
    eyebrow: "Resources",
    intro:
      "Every part is built to work with a keyboard and a screen reader from the start. Here's what that means in practice.",
    sections: [
      {
        heading: "Keyboard first",
        body: [
          "Every interactive part can be reached and used without a mouse. Focus order follows the visual order.",
        ],
      },
      {
        heading: "Visible focus",
        body: [
          "Focus rings are always visible and use a 3px outline, so you can see where you are on any background.",
        ],
      },
      {
        heading: "Respect your users",
        body: [
          "Motion is shortened when reduced motion is on, and colour contrast is checked for body text and controls.",
        ],
      },
      {
        heading: "Still test it yourself",
        body: [
          "Automated checks catch a lot, but not everything. Test with a real screen reader before you ship.",
        ],
      },
    ],
    cta: "Report an accessibility issue.",
  },

  changelog: {
    title: "Changelog",
    eyebrow: "Resources",
    intro:
      "What changed, release by release. Entries are added as each part ships.",
    sections: [
      {
        heading: "Unreleased",
        body: [
          "The site and first set of parts are in progress. The first tagged release will be listed here.",
        ],
      },
    ],
    cta: "Watch the repo for releases.",
  },

  community: {
    title: "Community",
    eyebrow: "Resources",
    intro:
      "Questions, ideas, and things you've built with AP UI. Come say hello.",
    sections: [
      {
        heading: "GitHub",
        body: [
          "Open an issue for a bug or a part you need, or send a pull request with a fix.",
        ],
      },
      {
        heading: "Say hello",
        body: [
          "Email me or message me on X. I read everything, and I'm happy to hop on a call about what you're building.",
        ],
      },
    ],
    cta: "Tell me what you're building.",
  },
};

export function getPage(slug: string): PageContent | undefined {
  return PAGES[slug];
}
