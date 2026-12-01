"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import {
  BarcodeBoard,
  CostBars,
  RaceChart,
  StackStrip,
  StepChart,
  TaskRows,
} from "./story-visuals";

const STEPS = [
  {
    id: "problem",
    title: "The Problem",
    sub: "Rebuilding the same parts, every time",
  },
  {
    id: "library",
    title: "The Library",
    sub: "Small, accessible, copy-in parts",
  },
  {
    id: "details",
    title: "The Details",
    sub: "Tokens, motion and focus built in",
  },
  {
    id: "workflow",
    title: "The Workflow",
    sub: "Fit to your project in minutes",
  },
];

function Panel({
  step,
  children,
  wide = false,
}: {
  step: number;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="st-panel" data-step={step} data-wide={wide}>
      {children}
    </div>
  );
}

function Copy({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="st-copy">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}

export function Story() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const panels = root.querySelectorAll<HTMLElement>(".st-panel");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    panels.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  function go(step: number) {
    const target = rootRef.current?.querySelector<HTMLElement>(
      `.st-panel[data-step="${step}"]`,
    );
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div ref={rootRef} className="st">
      <div className="st-main">
        <Panel step={0} wide>
          <BarcodeBoard />
        </Panel>

        <Panel step={0}>
          <Copy title="Stop rebuilding the same parts.">
            <p className="lead">
              Every project needs the same few dozen components, and every
              project ends up with a slightly different copy of them.{" "}
              <span className="dim">
                Small differences in focus handling, keyboard support, and
                spacing add up to bugs you fix again and again.
              </span>
            </p>
            <p className="lead">
              So what would it look like to build them once?
            </p>
            <p className="dim">
              Big kits give you a rough catalogue, but they ship far more than
              you need and are hard to bend to your design. Copy-in parts stay
              small and fully yours.
            </p>
            <p className="lead">
              That&rsquo;s why AP UI is a set of parts you copy into your repo
              and own. No lock-in, and no waiting on a release.
            </p>
            <p className="small">
              Start with the <a href="#developers">open component list</a>, or
              message me and I&rsquo;ll build the one you need.
            </p>
          </Copy>
        </Panel>

        <Panel step={1} wide>
          <CostBars />
        </Panel>

        <Panel step={2} wide>
          <RaceChart />
        </Panel>

        <Panel step={2}>
          <Copy title="Picked for your screen">
            <p className="lead">
              Describe a screen and you&rsquo;ll see which parts fit it, ranked
              by weight and accessibility.
            </p>
            <p className="dim">
              Every part ships with keyboard support, focus handling, and
              sensible defaults. You compare them against the screen
              you&rsquo;re building, then copy the one that fits into your
              project and make it yours.
            </p>
          </Copy>
        </Panel>

        <Panel step={3} wide>
          <TaskRows />
        </Panel>

        <Panel step={3} wide>
          <StepChart />
          <StackStrip />
        </Panel>

        <Panel step={3}>
          <Copy title="Who I am.">
            <p className="lead">
              I&rsquo;m a solo developer, and I built AP UI because I was tired
              of rebuilding the same components every time a project needed a
              particular one.{" "}
              <span className="dim">
                So I made them once, made them fit, and kept them copy-in so you
                own the code.
              </span>
            </p>
            <p className="dim">
              I care about the small things: focus rings, motion that stays out
              of the way, and parts that never make you start over.
            </p>
            <hr />
            <h3>Say hello.</h3>
            <p className="dim">
              Email me at{" "}
              <a href="mailto:apreezofficial@gmail.com">
                apreezofficial@gmail.com
              </a>
              , or message me on{" "}
              <a
                href="https://x.com/exdeveloper__"
                target="_blank"
                rel="noopener noreferrer"
              >
                X @exdeveloper__
              </a>
              , and tell me a bit about what you&rsquo;re building. I&rsquo;m
              happy to hop on a call.
            </p>
          </Copy>
        </Panel>
      </div>

      <nav className="st-rail" aria-label="Story steps">
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.id} data-active={i === active}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? "step" : undefined}
              >
                <b>{s.title}</b>
                <span>{s.sub}</span>
              </button>
            </li>
          ))}
        </ol>
        <a className="st-apply" href="#start">
          Get the CLI
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </div>
  );
}
