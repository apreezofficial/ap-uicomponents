"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Plus } from "lucide-react";
import { ComponentIcon } from "@/components/ui/icons";

type Group = "Inputs" | "Overlays" | "Data" | "Navigation";
type Point = { name: string; kb: number; score: number; group: Group };

// Illustrative data: gzip size (KB) against accessibility score (%).
const POINTS: Point[] = [
  { name: "Checkbox", kb: 1.0, score: 58, group: "Inputs" },
  { name: "Text input", kb: 3.2, score: 70, group: "Inputs" },
  { name: "Select", kb: 6.4, score: 77, group: "Inputs" },
  { name: "Combobox", kb: 15, score: 83, group: "Inputs" },
  { name: "Tooltip", kb: 1.3, score: 50, group: "Overlays" },
  { name: "Popover", kb: 3.8, score: 62, group: "Overlays" },
  { name: "Menu", kb: 7.5, score: 68, group: "Overlays" },
  { name: "Dialog", kb: 11, score: 74, group: "Overlays" },
  { name: "Badge", kb: 0.7, score: 54, group: "Data" },
  { name: "Avatar", kb: 1.6, score: 60, group: "Data" },
  { name: "Table", kb: 12, score: 66, group: "Data" },
  { name: "Calendar", kb: 26, score: 72, group: "Data" },
  { name: "Breadcrumb", kb: 0.9, score: 64, group: "Navigation" },
  { name: "Tabs", kb: 2.6, score: 66, group: "Navigation" },
  { name: "Pagination", kb: 4.5, score: 72, group: "Navigation" },
  { name: "Command", kb: 22, score: 80, group: "Navigation" },
];

const PHASES: { group: Group | "All"; title: string }[] = [
  { group: "All", title: "Every component, by weight and accessibility" },
  { group: "Inputs", title: "Inputs: forms that stay out of your way" },
  { group: "Overlays", title: "Overlays: layers that manage focus" },
  { group: "Navigation", title: "Navigation: clear paths, keyboard first" },
];

const PHASE_MS = 3250;
const W = 743;
const H = 558;
const X0 = 70;
const X1 = 700;
const Y_AXIS = 508;
const Y40 = 500;
const STEP = 8.25;
const TICKS = [0.5, 2, 8, 32];
const GRID = [40, 50, 60, 70, 80];

// Rounded so server and client render identical attribute strings (no hydration drift).
const round = (n: number, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
const xOf = (kb: number) =>
  round(X0 + (Math.log(kb / 0.5) / Math.log(64)) * (X1 - X0));
const yOf = (score: number) => round(Y40 - (score - 40) * STEP);

/** Points that beat every smaller component: the "best score for the weight" frontier. */
function frontier(points: Point[]) {
  const sorted = [...points].sort((a, b) => a.kb - b.kb);
  const out: Point[] = [];
  let best = -Infinity;
  for (const p of sorted) {
    if (p.score > best) {
      out.push(p);
      best = p.score;
    }
  }
  return out;
}

/** Catmull-Rom to cubic Bezier so the frontier reads as one smooth curve. */
function smoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () => window.matchMedia(REDUCED_QUERY).matches;

export function BenchChart() {
  const [phase, setPhase] = useState(0);
  const [inView, setInView] = useState(true);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    getReduced,
    () => false,
  );
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return;
    const t = setTimeout(
      () => setPhase((p) => (p + 1) % PHASES.length),
      PHASE_MS,
    );
    return () => clearTimeout(t);
  }, [phase, inView, reduced]);

  const active = PHASES[phase];
  const lit = useMemo(
    () =>
      POINTS.filter((p) => active.group === "All" || p.group === active.group),
    [active.group],
  );
  const front = useMemo(() => frontier(lit), [lit]);
  const frontNames = useMemo(() => new Set(front.map((p) => p.name)), [front]);
  const litNames = useMemo(() => new Set(lit.map((p) => p.name)), [lit]);
  const path = useMemo(
    () => smoothPath(front.map((p) => ({ x: xOf(p.kb), y: yOf(p.score) }))),
    [front],
  );

  return (
    <div
      ref={rootRef}
      className="hx-stage"
      data-reduced={reduced ? "true" : "false"}
      role="group"
      aria-label="Chart: accessibility score against bundle size for each component"
    >
      <header className="hx-stage-head">
        <span className="hx-plus" aria-hidden="true">
          <Plus size={16} strokeWidth={1.6} />
        </span>
        <div className="hx-stage-title">
          <p className="hx-name">
            AP<span>Parts</span>
          </p>
          <p className="hx-sub" key={phase} aria-live="polite">
            {active.title}
          </p>
        </div>
        <div className="hx-dashes" role="tablist" aria-label="Chart views">
          {PHASES.map((p, i) => (
            <button
              key={p.group}
              type="button"
              role="tab"
              aria-selected={i === phase}
              aria-label={`Show ${p.group === "All" ? "all components" : p.group.toLowerCase()}`}
              className="hx-dash"
              data-state={i < phase ? "done" : i === phase ? "active" : "todo"}
              onClick={() => setPhase(i)}
            >
              <i key={i === phase ? `a-${phase}` : `s-${i}`} />
            </button>
          ))}
        </div>
      </header>

      <div className="hx-plot">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          className="hx-svg"
          aria-hidden="true"
        >
          <defs>
            <filter id="hx-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g className="hx-grid">
            {GRID.map((g, i) => (
              <g key={g} style={{ ["--i" as string]: String(i) }}>
                <line x1={44} x2={725} y1={yOf(g)} y2={yOf(g)} />
                <text x={0} y={yOf(g) + 4}>
                  {g}%
                </text>
              </g>
            ))}
          </g>

          <g className="hx-axis">
            <line x1={44} x2={725} y1={Y_AXIS} y2={Y_AXIS} />
            {TICKS.map((t) => (
              <g key={t}>
                <line x1={xOf(t)} x2={xOf(t)} y1={Y_AXIS} y2={Y_AXIS + 8} />
                <text x={xOf(t)} y={Y_AXIS + 26} textAnchor="middle">
                  {t} KB
                </text>
              </g>
            ))}
          </g>

          <g className="hx-stems">
            {POINTS.map((p, i) => (
              <line
                key={p.name}
                className="hx-stem"
                data-front={frontNames.has(p.name) ? "true" : "false"}
                data-lit={litNames.has(p.name) ? "true" : "false"}
                x1={xOf(p.kb)}
                x2={xOf(p.kb)}
                y1={Y_AXIS}
                y2={yOf(p.score)}
                style={{ ["--i" as string]: String(i) }}
              />
            ))}
          </g>

          {path && (
            <path
              key={`front-${phase}`}
              className="hx-front"
              d={path}
              pathLength={1}
              filter="url(#hx-glow)"
            />
          )}
        </svg>

        {POINTS.map((p, i) => {
          const left = round((xOf(p.kb) / W) * 100, 2);
          const top = round((yOf(p.score) / H) * 100, 2);
          const isFront = frontNames.has(p.name);
          return (
            <div
              key={p.name}
              className="hx-pt"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                ["--i" as string]: String(i),
              }}
              data-flip={left > 70 ? "true" : "false"}
            >
              <div
                className="hx-pt-inner"
                data-lit={litNames.has(p.name) ? "true" : "false"}
                data-front={isFront ? "true" : "false"}
              >
                <i className="hx-dot" />
                <span className="hx-label">
                  <ComponentIcon name={p.name} />
                  {p.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
