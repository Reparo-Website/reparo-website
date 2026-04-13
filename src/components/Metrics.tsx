"use client";

import { useEffect, useRef, useState, useCallback } from "react";

function useCountUp(target: number, trigger: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    const duration = 1500;
    const startTime = performance.now();
    let frame: number;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target, trigger]);

  return count;
}

function MetricCard({
  target,
  suffix,
  label,
  description,
  delay,
  direction,
}: {
  target: number;
  suffix: string;
  label: string;
  description: string;
  delay: number;
  direction: "left" | "right" | "up";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(target, visible);

  const check = useCallback(() => {
    const el = ref.current;
    if (!el || visible) return false;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60) {
      setTimeout(() => setVisible(true), delay);
      return true;
    }
    return false;
  }, [delay, visible]);

  useEffect(() => {
    if (visible) return;
    if (check()) return;
    const onScroll = () => check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [check, visible]);

  const hiddenTransform =
    direction === "left"
      ? "translateX(-20px) translateY(8px)"
      : direction === "right"
        ? "translateX(20px) translateY(8px)"
        : "translateY(24px)";

  return (
    <div
      ref={ref}
      className="relative text-center p-8 rounded-xl border border-gray-200 bg-white hover:-translate-y-0.5 hover:shadow-md hover:border-gray-300 transition-all duration-200"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) translateX(0)" : hiddenTransform,
        transition:
          "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s, border-color 0.2s",
      }}
    >
      <p className="text-4xl md:text-5xl font-bold tracking-tight text-accent">
        {count}
        {suffix}
      </p>

      <p className="mt-4 text-lg font-semibold text-gray-900">{label}</p>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
}

export default function Metrics() {
  const cards = [
    {
      target: 20,
      suffix: "%",
      label: "Reduction in stockout rate",
      description: "Fewer missed sales from out-of-stock situations across all channels.",
      direction: "left" as const,
    },
    {
      target: 8,
      suffix: " hrs/week",
      label: "Saved on manual replenishment",
      description: "Time reclaimed from manual PO creation and vendor allocation.",
      direction: "up" as const,
    },
    {
      target: 95,
      suffix: "%+",
      label: "Fill rate improvement",
      description: "Higher order fulfillment rates with AI-optimized stock levels.",
      direction: "right" as const,
    },
  ];

  return (
    <section className="py-16 md:py-24 px-6">
      <div className="mx-auto max-w-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((m, i) => (
            <MetricCard key={m.label} {...m} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
