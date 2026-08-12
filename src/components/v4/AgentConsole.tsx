"use client";

import { useEffect, useState } from "react";

const LINES = [
  { time: "14:31:52", label: "scan", color: "#b8c0ff", text: "analyzing 847 SKUs across 4 channels" },
  {
    time: "14:31:58",
    label: "signal",
    color: "#ffd79a",
    text: "3 SKUs below safety stock · 2 trending stockout",
  },
  {
    time: "14:32:01",
    label: "reason",
    color: "#e8cfff",
    text: "MOQ check · vendor scorecards · lead time lookup",
  },
  {
    time: "14:32:04",
    label: "draft",
    color: "#a8e5c4",
    text: "split PO · StyleCraft 300 + PackPro 200 · saves 8%",
  },
  { time: "14:32:07", label: "ready", color: "#7ae5a3", text: "awaiting approval" },
];

/** The signature "AI-first" visual — the agent reasoning out loud, line by line. */
export default function TypingAgentConsole() {
  const [shown, setShown] = useState(1);

  useEffect(() => {
    if (shown >= LINES.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div
      style={{
        background: "var(--ink)",
        color: "#e8e8ee",
        borderRadius: 14,
        padding: 20,
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        lineHeight: 1.55,
        border: "1px solid #2a2a3c",
        boxShadow: "var(--shadow-float)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 14,
          paddingBottom: 12,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <span className="dot pulse" style={{ background: "#7ae5a3" }} />
        <span
          style={{
            fontSize: 11,
            letterSpacing: 0.08,
            textTransform: "uppercase",
            color: "#a8a8b8",
          }}
        >
          Reparo Agent · Live
        </span>
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#7a7a88" }}>14:32:07 IST</span>
      </div>
      {LINES.slice(0, shown).map((l, i) => (
        <div
          key={l.time}
          style={{
            display: "grid",
            gridTemplateColumns: "72px 60px 1fr",
            gap: 12,
            marginBottom: 6,
            opacity: i === shown - 1 ? 1 : 0.9,
          }}
        >
          <span style={{ color: "#5a5a68" }}>{l.time}</span>
          <span style={{ color: l.color }}>{l.label}</span>
          <span>
            {l.text}
            {i === shown - 1 && <span className="caret" />}
          </span>
        </div>
      ))}
    </div>
  );
}
