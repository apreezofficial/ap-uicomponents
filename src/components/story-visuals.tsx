"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlignJustify,
  ArrowRight,
  ArrowUp,
  FolderGit2,
  LayoutTemplate,
} from "lucide-react";
import { ComponentIcon } from "@/components/ui/icons";
import { r2, rng, useInView, useIsVisible } from "./viz-utils";

/* -------------------------------------------------------------------------
   1. Barcode board: every component, scored on one screen
   ------------------------------------------------------------------------- */
const BOARD: { name: string; score: number; lit?: boolean; ok?: boolean }[] = [
  { name: "Combobox", score: 76.4, lit: true },
  { name: "Calendar", score: 76.2 },
  { name: "Select", score: 73.4, lit: true },
  { name: "Command", score: 73.4 },
  { name: "Table", score: 72.6 },
  { name: "Dialog", score: 72.4, lit: true },
  { name: "Menu", score: 70.4 },
  { name: "Popover", score: 67.8 },
  { name: "Tabs", score: 64.4 },
  { name: "Tooltip", score: 63.4 },
  { name: "Badge", score: 63.2, lit: true, ok: true },
  { name: "Avatar", score: 60.8 },
  { name: "Checkbox", score: 59.6 },
  { name: "Pagination", score: 58.6, lit: true },
  { name: "Breadcrumb", score: 57.4 },
  { name: "Progress", score: 52.4 },
  { name: "Toast", score: 51.8 },
  { name: "Slider", score: 50.0 },
];

function barcodePath(seed: number, score: number) {
  const rand = rng(seed * 977 + 13);
  const dense = Math.round((0.27 + (score - 50) * 0.0152) * 700);
  let d = "";
  let skip = 0;
  for (let x = 0; x < dense; x += 5) {
    if (skip > 0) {
      skip--;
      continue;
    }
    if (rand() < 0.035) skip = 2 + Math.floor(rand() * 3);
    else if (rand() < 0.05) continue;
    d += `M${x} 0v22`;
  }
  let x = dense + 8;
  while (x < 700) {
    x += Math.round(6 + rand() * 36);
    if (x >= 700) break;
    const h = rand() < 0.4 ? 22 : 12 + Math.floor(rand() * 6);
    d += `M${x} ${(22 - h) / 2}v${h}`;
  }
  return d;
}

export function BarcodeBoard() {
  const [ref, seen] = useInView<HTMLDivElement>(0.2);
  const paths = useMemo(
    () => BOARD.map((r, i) => barcodePath(i + 1, r.score)),
    [],
  );
  return (
    <div ref={ref} className="st-board" data-in={seen}>
      <div className="st-board-head">
        <span>Component</span>
        <span className="st-board-mid">
          Accessibility score · 18 parts · lightest is Badge at 0.7 KB
        </span>
        <span className="st-board-end">
          <AlignJustify size={14} aria-hidden="true" /> Score
        </span>
      </div>
      <ul className="st-board-list">
        {BOARD.map((row, i) => (
          <li
            key={row.name}
            className="st-row"
            data-lit={row.lit ? "true" : "false"}
            data-ok={row.ok ? "true" : "false"}
            style={{ ["--i" as string]: String(i) }}
          >
            <span className="st-name">
              <ComponentIcon name={row.name} />
              {row.name}
            </span>
            <span className="st-bar">
              <svg
                viewBox="0 0 700 22"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d={paths[i]} />
              </svg>
            </span>
            <span className="st-val">{row.score.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------------------------------------------------------------
   2. Cost bars: what each shipped screen weighed over thirty days
   ------------------------------------------------------------------------- */
const N_BARS = 112;
const PEAKS: { i: number; h: number; value: string; label: string }[] = [
  { i: 21, h: 250, value: "26 KB", label: "Calendar: dates, ranges, keyboard" },
  { i: 57, h: 165, value: "15 KB", label: "Combobox: search and select" },
  { i: 89, h: 100, value: "7.5 KB", label: "Menu: nested, with typeahead" },
];

export function CostBars() {
  const [ref, seen] = useInView<HTMLDivElement>(0.25);
  const bars = useMemo(() => {
    const rand = rng(41);
    return Array.from({ length: N_BARS }, (_, i) => {
      const peak = PEAKS.find((p) => p.i === i);
      const base = 6 + Math.pow(rand(), 2.2) * 130;
      const taper = i < 8 ? 0.35 : 1;
      return {
        x: r2(8 + (i * 984) / (N_BARS - 1)),
        h: peak ? peak.h : Math.round(base * taper),
        peak: !!peak,
      };
    });
  }, []);
  return (
    <figure ref={ref} className="st-cost" data-in={seen}>
      <div className="st-cost-plot">
        <svg
          viewBox="0 0 1000 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {bars.map((b, i) => (
            <line
              key={i}
              className="st-cbar"
              data-peak={b.peak}
              x1={b.x}
              x2={b.x}
              y1={300}
              y2={300 - b.h}
              style={{ ["--i" as string]: String(i) }}
            />
          ))}
          <line className="st-axis" x1={0} x2={1000} y1={312} y2={312} />
        </svg>
        {PEAKS.map((p, k) => (
          <div
            key={p.i}
            className="st-cost-label"
            style={{
              left: `${r2(bars[p.i].x / 10)}%`,
              top: `${r2(((300 - p.h) / 320) * 100)}%`,
              ["--k" as string]: String(k),
            }}
          >
            <b>{p.value}</b>
            <span>{p.label}</span>
          </div>
        ))}
      </div>
      <div className="st-cost-axis">
        <span>First release</span>
        <span>Latest release</span>
      </div>
      <figcaption>
        Example: the weight of each part across releases. A few heavy parts
        stand out, and most stay tiny.
      </figcaption>
    </figure>
  );
}

/* -------------------------------------------------------------------------
   3. Race: which part fits one screen
   ------------------------------------------------------------------------- */
const LANES = [
  "Slider",
  "Checkbox",
  "Tooltip",
  "Badge",
  "Avatar",
  "Toast",
  "Tabs",
  "Select",
  "Menu",
  "Dialog",
  "Combobox",
  "Popover",
  "Table",
  "Calendar",
  "Command",
  "Pagination",
  "Breadcrumb",
  "Progress",
];
const SCENARIOS = [
  {
    fail: 10,
    pass: 11,
    text: [
      "2 of 18",
      " parts fit. The lightest was ",
      "Popover at 3.8 KB",
      ".",
    ],
  },
  {
    fail: 7,
    pass: 3,
    text: ["1 of 18", " parts fit. The lightest was ", "Badge at 0.7 KB", "."],
  },
  {
    fail: 13,
    pass: 9,
    text: ["3 of 18", " parts fit. The lightest was ", "Menu at 7.5 KB", "."],
  },
  {
    fail: 14,
    pass: 15,
    text: [
      "2 of 18",
      " parts fit. The lightest was ",
      "Pagination at 4.5 KB",
      ".",
    ],
  },
  {
    fail: 12,
    pass: 6,
    text: ["4 of 18", " parts fit. The lightest was ", "Tabs at 2.6 KB", "."],
  },
];

export function RaceChart() {
  const [ref, visible] = useIsVisible<HTMLDivElement>(0.3);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(
      () => setStep((s) => (s + 1) % SCENARIOS.length),
      3400,
    );
    return () => clearTimeout(t);
  }, [visible, step]);
  const sc = SCENARIOS[step];
  return (
    <div ref={ref} className="st-race">
      <div className="st-race-head">
        <span className="st-repo">
          <FolderGit2 size={18} aria-hidden="true" /> your-app
        </span>
        <span className="st-pr">
          <LayoutTemplate size={16} aria-hidden="true" /> Screen: settings
          dialog
        </span>
        <code className="st-chip">dialog</code>
        <span className="st-dashes" role="tablist" aria-label="Examples">
          {SCENARIOS.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === step}
              aria-label={`Example ${i + 1}`}
              data-on={i === step}
              onClick={() => setStep(i)}
            />
          ))}
        </span>
      </div>
      <h3 className="st-race-title">Pick a part for the settings dialog</h3>
      <div className="st-lanes">
        {LANES.map((name, i) => (
          <div
            key={name}
            className="st-lane"
            data-state={
              i === sc.pass ? "pass" : i === sc.fail ? "fail" : "idle"
            }
          >
            <i />
            <ComponentIcon name={name} />
          </div>
        ))}
      </div>
      <p className="st-race-result" key={step} aria-live="polite">
        <b>{sc.text[0]}</b>
        {sc.text[1]}
        <strong>{sc.text[2]}</strong>
        {sc.text[3]}
      </p>
      <p className="st-note">
        Example: pick a screen and see which parts fit it, lightest first.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------
   4. Task rows: the lightest part within four points of the best
   ------------------------------------------------------------------------- */
const ROWS: {
  kind: string;
  part: string;
  kb: string;
  lit: [number, string][];
}[] = [
  {
    kind: "Forms and inputs",
    part: "Text input",
    kb: "3.2 KB",
    lit: [
      [1, "#6a5cff"],
      [10, "#f6f3ec"],
    ],
  },
  {
    kind: "Overlays and menus",
    part: "Popover",
    kb: "3.8 KB",
    lit: [[5, "#ffd23f"]],
  },
  { kind: "Navigation", part: "Tabs", kb: "2.6 KB", lit: [[5, "#ffd23f"]] },
  { kind: "Data tables", part: "Table", kb: "12 KB", lit: [[10, "#ff6a3d"]] },
  {
    kind: "Feedback and toasts",
    part: "Toast",
    kb: "3.1 KB",
    lit: [[10, "#ff6a3d"]],
  },
  {
    kind: "Layout and spacing",
    part: "Badge",
    kb: "0.7 KB",
    lit: [
      [9, "#ff6a3d"],
      [12, "#f6f3ec"],
    ],
  },
];

export function TaskRows() {
  const [ref, seen] = useInView<HTMLDivElement>(0.25);
  const ticks = useMemo(
    () =>
      ROWS.map((_, r) => {
        const rand = rng(100 + r);
        return Array.from({ length: 18 }, (_, i) => {
          const falloff = 1 - r * 0.11;
          return (
            Math.round((22 + rand() * 26) * falloff * (i === 0 ? 0.9 : 1)) + 6
          );
        });
      }),
    [],
  );
  return (
    <div ref={ref} className="st-tasks" data-in={seen}>
      <ul>
        {ROWS.map((row, r) => (
          <li key={row.kind} style={{ ["--r" as string]: String(r) }}>
            <span className="st-kind">{row.kind}</span>
            <span className="st-ticks" aria-hidden="true">
              {ticks[r].map((h, i) => {
                const hit = row.lit.find(([idx]) => idx === i);
                return (
                  <i
                    key={i}
                    style={{
                      ["--h" as string]: `${h}px`,
                      ["--d" as string]: `${i * 28 + r * 70}ms`,
                      ...(hit ? { ["--c" as string]: hit[1] } : {}),
                    }}
                    data-hit={!!hit}
                  />
                );
              })}
            </span>
            <span className="st-best">
              <ComponentIcon name={row.part} />
              {row.part}
            </span>
            <span className="st-kb">{row.kb}</span>
          </li>
        ))}
      </ul>
      <div className="st-rainbow" aria-hidden="true" />
      <p className="st-note">
        Example: for each kind of UI, the lightest part within four points of
        the best accessibility score. Below, the whole library at a glance.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------
   5. Step chart: accessibility score over releases
   ------------------------------------------------------------------------- */
const SCORES = [52, 55, 55, 61, 64, 64, 58, 66, 71, 74, 74, 79];

export function StepChart() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const W = 1000;
  const H = 360;
  const x = (i: number) => r2(60 + (i * (W - 100)) / (SCORES.length - 1));
  const y = (s: number) => r2(H - 40 - ((s - 40) / 50) * (H - 90));
  const path = SCORES.map((s, i) =>
    i === 0 ? `M${x(0)} ${y(s)}` : `H${x(i)} V${y(s)}`,
  ).join(" ");
  return (
    <div ref={ref} className="st-steps" data-in={seen}>
      <div className="st-steps-head">
        <span>Accessibility score by release</span>
        <span className="st-steps-miss">
          Shipped in small steps
          <em>Every release measured</em>
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Accessibility score rising over twelve releases, dipping once at release seven"
      >
        {[50, 60, 70, 80].map((g) => (
          <g key={g}>
            <line className="st-grid" x1={40} x2={W} y1={y(g)} y2={y(g)} />
            <text className="st-ytick" x={0} y={y(g) + 4}>
              {g}
            </text>
          </g>
        ))}
        <line className="st-target" x1={40} x2={W} y1={y(85)} y2={y(85)} />
        <text className="st-ytick" x={W - 4} y={y(85) - 8} textAnchor="end">
          Goal 85
        </text>
        <line className="st-dip" x1={x(6)} x2={x(6)} y1={y(58)} y2={H - 40} />
        <circle className="st-dipdot" cx={x(6)} cy={y(58)} r={5} />
        <text className="st-dipnote" x={x(6) + 14} y={y(58) + 4}>
          Fixed in the next release
        </text>
        <path className="st-line" d={path} pathLength={1} />
      </svg>
      <div className="st-steps-axis">
        <span>
          Accessibility score <ArrowUp size={12} aria-hidden="true" />
        </span>
        <span>
          Releases <ArrowRight size={12} aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

const STACK = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "TypeScript",
  "Vite",
  "Storybook",
];
export function StackStrip() {
  return (
    <div className="st-stack">
      <ul>
        {STACK.map((name) => (
          <li key={name}>
            <span aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
      <p className="st-note">Made to fit the tools you already use.</p>
    </div>
  );
}
