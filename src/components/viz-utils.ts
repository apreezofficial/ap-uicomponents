"use client";

import { useEffect, useRef, useState } from "react";

export { rng, r2 } from "./rng";

/** True once the element has scrolled into view (latches, so animations play once). */
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/** Live in-view flag (not latched), for loops that should pause off screen. */
export function useIsVisible<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold,
    });
    io.observe(node);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, visible] as const;
}
