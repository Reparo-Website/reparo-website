"use client";

import { useEffect, useRef, ReactNode } from "react";

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}

export default function AnimateOnScroll({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Set initial hidden state via DOM
    el.style.opacity = "0";
    el.style.transform =
      direction === "left"
        ? "translateX(-20px) translateY(8px)"
        : direction === "right"
          ? "translateX(20px) translateY(8px)"
          : "translateY(24px)";
    el.style.transition =
      "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)";

    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0) translateX(0)";
      }, delay);
    };

    const check = () => {
      if (revealed) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        reveal();
      }
    };

    // Check on mount
    check();

    // Check on scroll
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [delay, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
