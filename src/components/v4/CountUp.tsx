"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `to` the first time it scrolls into view. Non-numeric values
 * (e.g. "8 hrs") render as-is so the same component can label any stat.
 */
export default function CountUp({
  to,
  duration = 1200,
}: {
  to: number | string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number | string>(typeof to === "number" ? 0 : to);

  useEffect(() => {
    if (typeof to !== "number") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setValue(to);
      return;
    }

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.disconnect();
    });

    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to, duration]);

  return <span ref={ref}>{typeof value === "number" ? value.toLocaleString() : value}</span>;
}
