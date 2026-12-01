import { BenchChart } from "./bench-chart";
import { PillForm } from "./pill-form";

export function Hero() {
  return (
    <section id="hero" className="hx">
      <div className="hx-grid-wrap">
        <div className="hx-copy">
          <h1 className="hx-rise" style={{ ["--d" as string]: "0ms" }}>
            Interface parts, ready to ship.
          </h1>
          <p className="hx-lede hx-rise" style={{ ["--d" as string]: "90ms" }}>
            A library of accessible, themeable React components for Next.js and
            Tailwind. Copy a part into your project, own the code, and stop
            rebuilding the same button, dialog, and table every time.
          </p>
          <p className="hx-lede hx-rise" style={{ ["--d" as string]: "160ms" }}>
            No package to fight. Just the parts you need.
          </p>
          <div className="hx-rise" style={{ ["--d" as string]: "240ms" }}>
            <PillForm command="npx ap-ui add button" label="Copy command" />
          </div>
        </div>

        <div
          className="hx-chart hx-rise"
          style={{ ["--d" as string]: "200ms" }}
        >
          <BenchChart />
        </div>
      </div>
    </section>
  );
}
