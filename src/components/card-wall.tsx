import type { ReactNode } from "react";
import { rng } from "./rng";
import { ComponentIcon } from "./ui/icons";
import { PillForm } from "./pill-form";

/* A static wall of dashboard cards around the closing call to action. Decorative
   and illustrative: the figures are sample data, so the cards are hidden from
   assistive tech and the real content is the heading, copy, and form. */

function Card({
  title,
  meta,
  className = "",
  children,
}: {
  title?: string;
  meta?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`cw-card ${className}`}>
      {title && (
        <p className="cw-title">
          {title}
          {meta && <span>{meta}</span>}
        </p>
      )}
      {children}
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <Card className="cw-row">
      <span>{label}</span>
      <code>{value}</code>
    </Card>
  );
}

function Big({
  title,
  value,
  unit,
  sub,
}: {
  title: string;
  value: string;
  unit?: string;
  sub?: string;
}) {
  return (
    <Card title={title}>
      <p className="cw-big">
        {value}
        {unit && <small>{unit}</small>}
      </p>
      {sub && <p className="cw-sub">{sub}</p>}
    </Card>
  );
}

function Meter({ rows }: { rows: [string, string, number][] }) {
  return (
    <ul className="cw-meter">
      {rows.map(([label, value, pct]) => (
        <li key={label}>
          <span>{label}</span>
          <b>{value}</b>
          <i style={{ width: `${pct}%` }} />
        </li>
      ))}
    </ul>
  );
}

function Ticks({
  seed,
  n = 18,
  hi = [],
  tone = "cream",
}: {
  seed: number;
  n?: number;
  hi?: number[];
  tone?: string;
}) {
  const rand = rng(seed);
  return (
    <div className="cw-ticks" data-tone={tone}>
      {Array.from({ length: n }, (_, i) => (
        <i
          key={i}
          data-hi={hi.includes(i)}
          style={{ height: `${Math.round(14 + rand() * 70)}%` }}
        />
      ))}
    </div>
  );
}

function StepSpark() {
  return (
    <svg
      className="cw-step"
      viewBox="0 0 200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M2 56 H26 V50 H48 V43 H70 V40 H94 V31 H118 V27 H140 V18 H166 V12 H198 V6" />
    </svg>
  );
}

export function CardWall() {
  return (
    <section id="start" className="cw">
      <div className="cw-block cw-top" aria-hidden="true">
        <div className="cw-col" style={{ width: 300, marginTop: 34 }}>
          <Card title="Time lost to rebuilding">
            <p className="cw-big">
              18%<small>of dev time</small>
            </p>
            <Meter
              rows={[
                ["Same part rebuilt per project", "31%", 82],
                ["Focus bugs fixed again", "24%", 55],
              ]}
            />
          </Card>
          <Card className="cw-ghost" />
        </div>

        <div className="cw-col" style={{ width: 400 }}>
          <StatRow label="Automated checks" value="452 checks" />
          <StatRow label="Manual accessibility reviews" value="48 reviews" />
          <StatRow label="Test runs" value="27,000" />
          <Card title="One part, up close" meta="Dialog" className="cw-chart">
            <Ticks
              seed={3}
              n={20}
              hi={[2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15, 16, 17]}
              tone="gold"
            />
          </Card>
        </div>

        <div className="cw-col" style={{ width: 250 }}>
          <Big title="Parts left out" value="37" sub="ideas, with reasons" />
          <Big title="Worked first try" value="62%" sub="of copy-ins" />
        </div>

        <div className="cw-col" style={{ width: 250 }}>
          <StatRow label="Docs pages" value="34" />
          <Card title="Tokens kept">
            <p className="cw-big">
              9 of 14<small>unchanged</small>
            </p>
            <StepSpark />
          </Card>
        </div>

        <div className="cw-col" style={{ width: 316 }}>
          <Card title="Parts by kind" meta="48 parts">
            <Meter
              rows={[
                ["Inputs", "14", 70],
                ["Overlays", "9", 54],
                ["Data display", "8", 46],
                ["Layout", "6", 40],
              ]}
            />
          </Card>
        </div>

        <div className="cw-col" style={{ width: 300, marginTop: 70 }}>
          <Card title="One part, every project">
            <p className="cw-part">
              <ComponentIcon name="Dialog" /> Dialog
            </p>
            <div className="cw-rainbow" />
          </Card>
          <StatRow label="Projects using it" value="12" />
          <Card title="Parts worth keeping">
            <p className="cw-big">6 of 18</p>
            <ul className="cw-pairs">
              {[
                ["Combobox", "76.4%"],
                ["Select", "70.4%"],
                ["Menu", "52.4%"],
              ].map(([n, v]) => (
                <li key={n}>
                  <span>
                    <ComponentIcon name={n} /> {n}
                  </span>
                  <code>{v}</code>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <div className="cw-center">
        <h2>Start with the parts you need.</h2>
        <p>
          Browse everything in the <a href="#library">component list</a>, or copy
          the CLI command below.
        </p>
        <PillForm command="npx ap-ui init" label="Copy command" />
      </div>

      <div className="cw-block cw-bottom" aria-hidden="true">
        <div className="cw-col" style={{ width: 232, marginTop: 24 }}>
          <StatRow label="Installs" value="1,284" />
          <Card className="cw-chart cw-tall">
            <Ticks seed={11} n={28} hi={[5, 12, 19, 25]} tone="red" />
            <p className="cw-foot">
              <span>focus bugs fixed</span>
              <code>4 this week</code>
            </p>
          </Card>
        </div>

        <div className="cw-col" style={{ width: 232, marginTop: 0 }}>
          <Big title="Meet AAA contrast" value="11 of 18" sub="parts" />
          <Card className="cw-ghost cw-short" />
        </div>

        <div className="cw-col" style={{ width: 316 }}>
          <Card title="Weight by kind">
            <p className="cw-big">
              41%<small>in data parts</small>
            </p>
            <Meter
              rows={[
                ["Data display", "41%", 82],
                ["Overlays", "24%", 50],
                ["Inputs", "19%", 38],
              ]}
            />
          </Card>
          <Card className="cw-ghost cw-short" />
        </div>

        <div className="cw-col" style={{ width: 400 }}>
          <Card title="Token map">
            <div className="cw-rainbow cw-rainbow-lg" />
            <ul className="cw-legend">
              {[
                ["Dialog", "250 installs"],
                ["Popover", "45 installs"],
                ["Table", "37 installs"],
                ["Tabs", "32 installs"],
              ].map(([n, v]) => (
                <li key={n}>
                  <span>{n}</span>
                  <code>{v}</code>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="A token rule" meta="in your config" className="cw-code">
            <dl>
              <div>
                <dt>when</dt>
                <dd>surface is overlay</dd>
              </div>
              <div>
                <dt>and</dt>
                <dd>radius {"\u2264"} 12</dd>
              </div>
              <div>
                <dt>use</dt>
                <dd className="on">Dialog</dd>
              </div>
              <div>
                <dt>else</dt>
                <dd>Popover</dd>
              </div>
            </dl>
          </Card>
        </div>

        <div className="cw-col" style={{ width: 316 }}>
          <StatRow label="Parts in review" value="6 parts" />
          <Card title="Bundle size">
            <ul className="cw-pairs">
              <li>
                <span>A typical UI kit</span>
                <code>184 KB</code>
              </li>
              <li>
                <span>With AP UI parts</span>
                <code className="ok">121 KB</code>
              </li>
            </ul>
          </Card>
          <StatRow label="Parts you restyle" value="31%" />
          <Card title="The hardest part" meta="Combobox" className="cw-chart">
            <Ticks seed={21} n={16} hi={[9, 11]} tone="gold" />
          </Card>
        </div>

        <div className="cw-col" style={{ width: 300, marginTop: 8 }}>
          <Card title="Weight spread">
            <p className="cw-big">
              3.1{"\u00d7"}
              <small>smallest to largest</small>
            </p>
            <Ticks seed={31} n={12} hi={[0]} />
          </Card>
          <Card title="Where time goes" meta="per project">
            <Meter
              rows={[
                ["Rebuilding the same parts", "9 hr", 90],
                ["Hunting for the right one", "6 hr", 62],
                ["Fixing focus bugs", "3 hr", 34],
              ]}
            />
          </Card>
        </div>
      </div>
    </section>
  );
}
