"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/* ── Chat Messages ── */

interface ChatMsg {
  role: "user" | "agent";
  text: string;
  data?: React.ReactNode;
}

const conversation: ChatMsg[] = [
  {
    role: "user",
    text: "Which of my SKUs will be understocked in June?",
  },
  {
    role: "agent",
    text: "3 SKUs will be understocked in June based on current sell-through:",
    data: (
      <div className="mt-2 space-y-1 text-[12px]">
        {[
          { sku: "CB-BLK-01", days: "8 days left", risk: "text-amber-300" },
          { sku: "DB-OLV-L", days: "5 days left", risk: "text-red-300" },
          { sku: "WT-TAN-M", days: "12 days left", risk: "text-yellow-300" },
        ].map((r) => (
          <div key={r.sku} className="flex items-center justify-between">
            <span className="font-mono text-white/70">{r.sku}</span>
            <span className={`font-medium ${r.risk}`}>{r.days}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    role: "agent",
    text: "Want me to create a replenishment plan?",
  },
  {
    role: "user",
    text: "Yes please! Optimise for prices.",
  },
  {
    role: "agent",
    text: "Here\u2019s the vendor split for best pricing:",
    data: (
      <div className="mt-2 space-y-1 text-[12px]">
        {[
          { vendor: "StyleCraft Co.", units: "700", save: "\u221212%" },
          { vendor: "PackPro Ind.", units: "350", save: "\u22128%" },
          { vendor: "FastTrack Inc.", units: "200", save: "\u22125%" },
        ].map((r) => (
          <div key={r.vendor} className="flex items-center justify-between">
            <span className="text-white/70">{r.vendor}</span>
            <span className="text-emerald-300 font-medium">{r.save}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    role: "agent",
    text: "Want me to create the purchase orders?",
  },
  {
    role: "user",
    text: "Yes, that would be awesome!",
  },
  {
    role: "agent",
    text: "\u2705 3 POs created and sent to vendors. Tracking started.",
  },
];

/* ── Floating Chat ── */

function FloatingChat() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showTyping, setShowTyping] = useState(true);

  useEffect(() => {
    if (visibleCount >= conversation.length) {
      const t = setTimeout(() => {
        setVisibleCount(0);
        setShowTyping(true);
      }, 5000);
      return () => clearTimeout(t);
    }

    setShowTyping(true);
    const nextMsg = conversation[visibleCount];
    const delay = nextMsg.role === "agent"
      ? (nextMsg.data ? 3500 : 2800)
      : 1800;

    const t = setTimeout(() => {
      setShowTyping(false);
      setVisibleCount((c) => c + 1);
    }, delay);

    return () => clearTimeout(t);
  }, [visibleCount]);

  return (
    <div className="relative h-[340px] md:h-[400px]">
      {/* Top fade mask */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 30%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 30%)",
        }}
      >
        <div className="flex flex-col justify-end gap-3 h-full overflow-hidden">
          {/* All messages up to visibleCount */}
          {conversation.slice(0, visibleCount).map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              style={{
                animation: i === visibleCount - 1 ? "chat-slide-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both" : "none",
              }}
            >
              <div
                className={`max-w-[300px] md:max-w-[340px] px-4 py-3 text-[13px] leading-relaxed ${
                  msg.role === "user"
                    ? "bg-accent/70 backdrop-blur-xl text-white border border-white/10"
                    : "glass-bubble text-white/90"
                }`}
              >
                {msg.role === "agent" && (
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <svg className="w-3 h-3 text-accent-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                    <span className="text-[11px] font-medium text-white/40">Reparo AI</span>
                  </div>
                )}
                {msg.text}
                {msg.data}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {showTyping && visibleCount < conversation.length && (
            <div
              className="flex justify-start"
              style={{ animation: "chat-slide-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both" }}
            >
              <div className="glass-bubble px-4 py-3 flex items-center gap-1">
                {[0, 1, 2].map((j) => (
                  <div
                    key={j}
                    className="w-1.5 h-1.5 rounded-full bg-white/30"
                    style={{
                      animation: "typing-dot 1.6s ease-in-out infinite",
                      animationDelay: `${j * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Hero Section ── */

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallaxY = Math.min(scrollY * 0.08, 60);

  return (
    <section className="hero-dark min-h-screen md:min-h-[90vh]">
      <div className="hero-mesh" />
      <div className="hero-dots" />
      <div className="grid-lines" />

      <div className="relative pt-20 md:pt-[120px] pb-16 md:pb-24 px-6">
        <div className="max-w-container mx-auto">
          {/* Two-column: text left, chat right */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:gap-12 xl:gap-16">
            {/* Left: Text content */}
            <div className="flex-1 lg:pb-8 lg:pl-6">
              <div className="hero-animate">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-medium text-white/80 bg-white/[0.08] border border-white/[0.12] backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-muted animate-pulse" />
                  Built for CPG brands scaling across channels
                </span>
              </div>

              <h1 className="hero-animate hero-animate-delay-1 mt-8 text-[40px] leading-[1.15] md:text-[56px] lg:text-[64px] font-bold tracking-[-0.03em] text-white whitespace-pre-line">
                {"Smarter Supply\nChains. "}
                <span className="italic font-light text-accent-muted inline-block hero-text-reveal tracking-[-0.02em]">
                  Built on Reparo.
                </span>
              </h1>

              <p className="hero-animate hero-animate-delay-2 mt-6 text-lg md:text-xl text-white/50 max-w-xl leading-relaxed">
                AI-driven replenishment, automated POs, and real-time
                visibility — across every warehouse and channel.
              </p>

              <div className="hero-animate hero-animate-delay-3 mt-10 flex flex-col sm:flex-row items-start gap-3">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 bg-white text-gray-900 text-[15px] font-medium hover:bg-white/90 transition-all duration-200 hover:scale-[1.02]"
                >
                  Book a 30-minute demo
                </Link>
                <Link
                  href="/product"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium text-white/80 border border-white/20 hover:bg-white/5 hover:border-white/30 transition-all"
                >
                  See how it works
                </Link>
              </div>
            </div>

            {/* Right: Floating conversation */}
            <div
              className="hero-animate hero-animate-delay-4 mt-12 lg:mt-0 w-full lg:w-[460px] xl:w-[500px] flex-shrink-0"
              style={{
                transform: `translateY(${-parallaxY}px)`,
                willChange: "transform",
              }}
            >
              <FloatingChat />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
