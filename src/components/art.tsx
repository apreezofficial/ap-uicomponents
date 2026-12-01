"use client";
import { useEffect, useRef } from "react";
export function Art({
  kind = 0,
  className = "",
}: {
  kind?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false,
      time = 0,
      width = 0,
      height = 0;
    const pointer = { x: 0, y: 0 };
    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, height);
      const scale = Math.min(width, height) / 580;
      for (let i = 0; i < 2300; i++) {
        const a = i * 2.399963,
          r = Math.sqrt(i / 2300);
        const wave = Math.sin(a * 3 + time * 0.3 + r * 9);
        let x: number, y: number;
        if (kind === 1) {
          x = Math.cos(a) * r * 235;
          y = Math.sin(a) * r * 210 + Math.sin(x / 45 + time * 0.3) * 32;
        } else if (kind === 2) {
          x = ((i % 65) - 32) * 8;
          y =
            (Math.floor(i / 65) - 17) * 8 + Math.sin(x / 65 + time * 0.4) * 65;
        } else if (kind === 3) {
          x = Math.cos(a) * (160 + Math.cos(a * 4) * 35) * r;
          y = Math.sin(a) * (220 + Math.cos(a * 4) * 35) * r;
        } else {
          x = Math.cos(a) * (230 + wave * 25) * r;
          y = Math.sin(a) * (210 + wave * 15) * r;
        }
        ctx.fillStyle = `rgba(30,28,25,${0.12 + r * 0.48})`;
        ctx.beginPath();
        ctx.arc(
          width / 2 + (x + pointer.x * r * 14) * scale,
          height / 2 + (y + pointer.y * r * 14) * scale,
          (0.55 + r * 0.65) * scale,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
    function tick() {
      time += 0.016;
      draw();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      draw();
      if (visible && !motion.matches && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    resize.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    const move = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / rect.width - 0.5;
      pointer.y = (e.clientY - rect.top) / rect.height - 0.5;
    };
    canvas.addEventListener("pointermove", move);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [kind]);
  return (
    <div className={`art ${className}`} aria-hidden="true">
      <svg className="art-fallback" viewBox="0 0 600 600">
        <defs>
          <pattern
            id={`dots-${kind}`}
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="#1e1c19" opacity=".3" />
          </pattern>
        </defs>
        <ellipse
          cx="300"
          cy="300"
          rx="225"
          ry="210"
          fill={`url(#dots-${kind})`}
        />
      </svg>
      <canvas ref={ref} />
    </div>
  );
}
