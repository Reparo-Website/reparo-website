"use client";

import { useEffect, useRef, useState } from "react";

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

function MetricItem({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const count = useCountUp(target, triggered);

  useEffect(() => {
    const el = ref.current;
    if (!el || triggered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggered]);

  return (
    <div ref={ref}>
      <p className="text-3xl md:text-4xl font-bold tracking-tight text-accent">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-gray-500">{label}</p>
    </div>
  );
}

export default function SocialProof() {
  return (
    <section className="py-20 md:py-28 px-6 bg-surface border-t border-gray-200">
      <div className="mx-auto max-w-container">
        {/* Testimonial block */}
        <div className="max-w-3xl mx-auto text-center">
          {/* Large decorative quotation mark */}
          <svg
            className="w-14 h-14 md:w-20 md:h-20 text-accent/15 mx-auto mb-6 md:mb-8"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>

          {/* Quote — large, bold, sans-serif */}
          <blockquote className="text-2xl md:text-[32px] md:leading-[42px] lg:text-[36px] lg:leading-[48px] font-bold tracking-tight text-gray-900">
            We used to start every Monday pulling data from five different
            places just to figure out what to reorder. Now I open Reparo,
            approve the AI&apos;s recommendations, and I&apos;m done before my
            coffee gets cold.
          </blockquote>

          {/* Attribution */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-accent/10 flex items-center justify-center">
              <span className="text-sm font-bold text-accent">M</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">
                Operations Lead
              </p>
              <p className="text-sm text-gray-500">Mokobara</p>
            </div>
          </div>
        </div>

        {/* Metrics row */}
        <div className="mt-16 pt-10 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 text-center">
            <MetricItem
              target={20}
              suffix="%"
              label="Reduction in stockouts"
            />
            <MetricItem target={8} suffix=" hrs/week" label="Saved per team" />
            <MetricItem
              target={95}
              suffix="%+"
              label="Fill rate improvement"
            />
            <div>
              <p className="text-3xl md:text-4xl font-bold tracking-tight text-accent">
                &lt; 1 week
              </p>
              <p className="mt-2 text-sm text-gray-500">Time to go live</p>
            </div>
          </div>
        </div>

        {/* Trusted by */}
        <div className="mt-10 pt-8 border-t border-gray-200 flex flex-wrap items-center justify-center gap-8">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            Trusted by
          </span>
          {["Mokobara", "Koparo"].map((name) => (
            <span
              key={name}
              className="text-xl font-bold text-gray-300 tracking-tight"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
