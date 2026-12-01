"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  Check,
  Layers,
  Palette,
  SquareTerminal,
  Terminal,
  Wand2,
} from "lucide-react";
import { rng, r2 } from "./viz-utils";

const FEATURES = [
  {
    id: "parts",
    title: "See every part",
    desc: "Which component renders where, and what it weighs.",
    icon: Layers,
  },
  {
    id: "tokens",
    title: "Watch every token",
    desc: "What each theme sets, and when it drifts.",
    icon: Palette,
  },
  {
    id: "rules",
    title: "Keep your rules",
    desc: "New parts arrive. Your rules carry over.",
    icon: Wand2,
  },
] as const;

const TABS = ["Parts", "Tokens", "Rules", "Motion", "Themes", "Settings"];

const VIEWS: Record<
  (typeof FEATURES)[number]["id"],
  {
    title: string;
    chartTitle: string;
    side: [string, string][];
    rows: [string, string][];
    seed: number;
  }
> = {
  parts: {
    title: "Parts & Weight",
    chartTitle: "Weight by part",
    side: [
      ["Overview", ""],
      ["Button", "3.1 KB"],
      ["Dialog", "11 KB"],
      ["Select", "6.4 KB"],
      ["Table", "12 KB"],
    ],
    rows: [
      ["Button · primary", "3.1 KB"],
      ["Dialog · modal", "11 KB"],
      ["Select · native", "6.4 KB"],
      ["Table · sortable", "12 KB"],
    ],
    seed: 5,
  },
  tokens: {
    title: "Tokens & Themes",
    chartTitle: "Contrast across themes",
    side: [
      ["Overview", ""],
      ["Light", "AA"],
      ["Dark", "AAA"],
      ["Contrast", "AAA"],
      ["Brand", "Drift"],
    ],
    rows: [
      ["Light · body text", "14.2:1"],
      ["Dark · body text", "17.8:1"],
      ["Contrast · muted", "8.1:1"],
      ["Brand · accent", "4.6:1"],
    ],
    seed: 9,
  },
  rules: {
    title: "Rules",
    chartTitle: "Rules kept over time",
    side: [
      ["Overview", ""],
      ["Overlays", "4 rules"],
      ["Forms", "6 rules"],
      ["Motion", "2 rules"],
      ["Layout", "2 rules"],
    ],
    rows: [
      ["Overlays · focus trap", "Kept"],
      ["Forms · error copy", "Kept"],
      ["Motion · reduced", "Kept"],
      ["Layout · density", "Review"],
    ],
    seed: 17,
  },
};

function seriesPath(seed: number, offset: number) {
  const rand = rng(seed * 31 + offset);
  let y = 30 + offset * 14;
  let d = `M0 ${y}`;
  for (let x = 24; x <= 360; x += 24) {
    y = Math.max(8, Math.min(112, y + (rand() - 0.55) * 26));
    d += ` H${x} V${r2(y)}`;
  }
  return d;
}

export function DevShowcase() {
  const [active, setActive] =
    useState<(typeof FEATURES)[number]["id"]>("parts");
  const [range, setRange] = useState("Week");
  const view = VIEWS[active];
  const activeIndex = FEATURES.findIndex((f) => f.id === active);
  const paths = useMemo(
    () => [0, 1, 2, 3].map((i) => seriesPath(view.seed, i)),
    [view.seed],
  );

  return (
    <section id="developers" className="dv">
      <div className="dv-frame">
        <p className="dv-eyebrow">
          <SquareTerminal size={16} aria-hidden="true" /> For developers
        </p>
        <h2>Components change. Your system doesn&rsquo;t.</h2>
        <p className="dv-sub">
          AP UI is a CLI and a set of copy-in parts. Add the component you need
          to Next.js, Vite, and Astro projects, and keep your tokens and rules
          in one place.
        </p>

        <div className="dv-stage">
          <div className="dv-left">
            <ul role="tablist" aria-label="Features">
              {FEATURES.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active === f.id}
                    data-on={active === f.id}
                    onClick={() => setActive(f.id)}
                    onMouseEnter={() => setActive(f.id)}
                  >
                    <b>{f.title}</b>
                    <span>{f.desc}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="dv-actions">
              <a className="dv-primary" href="#start">
                <Terminal size={16} aria-hidden="true" /> Install the CLI
              </a>
              <a className="dv-ghost" href="#footer">
                Get in touch
              </a>
            </div>
          </div>

          <div
            className="dv-window"
            aria-label="Preview of the AP UI app"
            role="img"
          >
            <div className="dv-win-head">
              <span className="dv-win-title">
                <i aria-hidden="true" />
                <b key={view.title}>{view.title}</b>
                <em>Pro</em>
                <small>4 themes</small>
              </span>
              <span className="dv-tabs" aria-hidden="true">
                {TABS.map((t, i) => (
                  <span key={t} data-on={i === activeIndex}>
                    {t}
                  </span>
                ))}
              </span>
            </div>
            <div className="dv-win-body">
              <ul className="dv-side" aria-hidden="true">
                {view.side.map(([name, meta], i) => (
                  <li key={`${active}-${name}`} data-on={i === 0}>
                    <span className="dv-dot">
                      <Activity size={14} />
                    </span>
                    {name}
                    <small>{meta}</small>
                  </li>
                ))}
              </ul>
              <div className="dv-main" aria-hidden="true">
                <p className="dv-h">Overview</p>
                <p className="dv-chart-title">{view.chartTitle}</p>
                <svg
                  viewBox="0 0 360 120"
                  preserveAspectRatio="none"
                  key={active}
                >
                  {[30, 60, 90].map((y) => (
                    <line key={y} x1={0} x2={360} y1={y} y2={y} />
                  ))}
                  {paths.map((d, i) => (
                    <path key={i} d={d} pathLength={1} data-i={i} />
                  ))}
                </svg>
                <div className="dv-range">
                  {["Day", "Week", "Month"].map((r) => (
                    <span
                      key={r}
                      data-on={r === range}
                      onClick={() => setRange(r)}
                    >
                      {r}
                    </span>
                  ))}
                </div>
                <ul className="dv-rows">
                  {view.rows.map(([name, value]) => (
                    <li key={name}>
                      <span>
                        <Check size={13} /> {name}
                      </span>
                      <b>{value}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
