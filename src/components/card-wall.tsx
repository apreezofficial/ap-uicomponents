import Link from "next/link";
import type { ReactNode } from "react";
import { rng } from "./rng";
import { ComponentIcon } from "./ui/icons";
import { PillForm } from "./pill-form";

/* A full-bleed mosaic of library cards that drifts in alternating directions.
   Every figure is illustrative sample data, so the wall is decorative and
   hidden from assistive tech. The heading and form are the real content. */

const LABELS = [
  "Parts shipped",
  "Installs this week",
  "Focus bugs fixed",
  "Projects using AP UI",
  "Copy-ins per release",
  "Keyboard checks",
  "Tokens in use",
  "Screens built",
];
const PARTS = [
  "Dialog",
  "Combobox",
  "Select",
  "Table",
  "Popover",
  "Menu",
  "Tabs",
  "Tooltip",
  "Badge",
  "Avatar",
];
const FILES = [
  "Button.tsx",
  "dialog.tsx",
  "tokens.css",
  "table.tsx",
  "menu.tsx",
  "theme.ts",
];
type R = () => number;
const PICK = <T,>(arr: T[], r: R) => arr[Math.floor(r() * arr.length)];

function Stat({ r }: { r: R }) {
  const v = Math.round(200 + r() * 9000).toLocaleString("en-US");
  return (
    <div className="w-card">
      <p className="w-title">{PICK(LABELS, r)}</p>
      <p className="w-big">{v}</p>
      <p className="w-sub">this quarter</p>
    </div>
  );
}

function Meter({ r }: { r: R }) {
  const rows = [PICK(PARTS, r), PICK(PARTS, r), PICK(PARTS, r)];
  return (
    <div className="w-card">
      <p className="w-title">Weight by part</p>
      <ul className="w-meter">
        {rows.map((name, i) => (
          <li key={`${name}-${i}`}>
            <span>{name}</span>
            <b>{(1 + r() * 14).toFixed(1)} KB</b>
            <i style={{ width: `${Math.round(30 + r() * 65)}%` }} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Ticks({ r }: { r: R }) {
  const n = 16 + Math.floor(r() * 10);
  const hi = new Set([Math.floor(r() * n), Math.floor(r() * n)]);
  return (
    <div className="w-card">
      <p className="w-title">
        {PICK(PARTS, r)} <span>{PICK(FILES, r)}</span>
      </p>
      <div className="w-ticks">
        {Array.from({ length: n }, (_, i) => (
          <i
            key={i}
            data-hi={hi.has(i)}
            style={{ height: `${20 + Math.round(r() * 76)}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function Spark({ r }: { r: R }) {
  let y = 40;
  let d = "M0 40";
  for (let x = 20; x <= 200; x += 20) {
    y = Math.max(8, Math.min(56, y + (r() - 0.5) * 22));
    d += ` L${x} ${Math.round(y)}`;
  }
  return (
    <div className="w-card">
      <p className="w-title">{PICK(LABELS, r)}</p>
      <svg viewBox="0 0 200 64" preserveAspectRatio="none" className="w-spark">
        <path d={d} />
      </svg>
    </div>
  );
}

function Rows({ r }: { r: R }) {
  return (
    <div className="w-card">
      <p className="w-title">Most used</p>
      <ul className="w-rows">
        {[0, 1, 2, 3].map((i) => (
          <li key={i}>
            <span>
              <ComponentIcon name={PICK(PARTS, r)} />
              {PICK(PARTS, r)}
            </span>
            <code>{Math.round(20 + r() * 480)}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Snippet({ r }: { r: R }) {
  return (
    <div className="w-card w-code">
      <p className="w-title">{PICK(FILES, r)}</p>
      <pre>
        <span className="add">
          + import {PICK(PARTS, r)} from &quot;./parts&quot;
        </span>
        {"\n"}
        <span>{"  "}variant=&quot;primary&quot;</span>
        {"\n"}
        <span className="del">- old local copy</span>
      </pre>
    </div>
  );
}

function Big({ r }: { r: R }) {
  return (
    <div className="w-card">
      <p className="w-title">{PICK(LABELS, r)}</p>
      <p className="w-big">{Math.round(10 + r() * 90)}%</p>
      <span
        className="w-bar"
        style={{ width: `${Math.round(30 + r() * 60)}%` }}
      />
    </div>
  );
}

const TEMPLATES: ((p: { r: R }) => ReactNode)[] = [
  Stat,
  Meter,
  Ticks,
  Spark,
  Rows,
  Snippet,
  Big,
];

function Track({ seed, count }: { seed: number; count: number }) {
  const r = rng(seed);
  const cards: ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const T = TEMPLATES[Math.floor(r() * TEMPLATES.length)];
    cards.push(
      <div className="w-item" key={i}>
        {T({ r })}
      </div>,
    );
  }
  // Two identical halves so translating by -50% loops seamlessly.
  return (
    <div
      className="w-track"
      style={{ ["--dur" as string]: `${28 + Math.round(r() * 22)}s` }}
    >
      <div className="w-half">{cards}</div>
      <div className="w-half" aria-hidden="true">
        {cards}
      </div>
    </div>
  );
}

export function CardWall() {
  const cols = 7;
  return (
    <section id="start" className="w-wall">
      <div className="w-grid" aria-hidden="true">
        {Array.from({ length: cols }, (_, c) => (
          <div
            key={c}
            className="w-col"
            data-rev={c % 2 === 1 ? "true" : "false"}
          >
            <Track seed={101 + c * 17} count={9} />
          </div>
        ))}
      </div>

      <div className="w-center">
        <p className="w-eyebrow">
          Copy-in parts for Next.js and Tailwind.
        </p>
        <h2>Start with the parts you need.</h2>
        <p>
          Browse everything in the{" "}
          <Link href="/components">component list</Link>, or copy the command
          below.
        </p>
        <PillForm command="npx ap-ui init" label="Copy command" />
      </div>
    </section>
  );
}
