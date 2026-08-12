import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/* ── Icons ─────────────────────────────────────────────────────────── */

export const Arrow = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
    <path
      d="M3 7h8M7 3l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Sparkle = ({
  size = 14,
  color = "currentColor",
}: {
  size?: number;
  color?: string;
}) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
    <path d="M7 1v5M7 8v5M1 7h5M8 7h5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="7" cy="7" r="1.5" fill={color} />
  </svg>
);

/* ── Button ────────────────────────────────────────────────────────── */

type BtnVariant = "primary" | "blue" | "ghost" | "cream" | "ink";
type BtnSize = "sm" | "md" | "lg";

const BTN_SIZES: Record<BtnSize, CSSProperties> = {
  sm: { padding: "8px 14px", fontSize: 13 },
  md: { padding: "11px 20px", fontSize: 14 },
  lg: { padding: "14px 26px", fontSize: 15 },
};

const BTN_VARIANTS: Record<BtnVariant, CSSProperties> = {
  primary: { background: "var(--ink)", color: "var(--bg)", border: "1px solid var(--ink)" },
  blue: { background: "var(--blue)", color: "#fff", border: "1px solid var(--blue)" },
  ghost: { background: "transparent", color: "var(--ink)", border: "1px solid var(--rule-strong)" },
  cream: { background: "var(--cream)", color: "var(--ink)", border: "1px solid var(--ink)" },
  ink: { background: "var(--ink)", color: "var(--bg)", border: "1px solid var(--ink)" },
};

export function Btn({
  children,
  href = "/contact",
  variant = "primary",
  size = "md",
  icon,
  style = {},
}: {
  children: ReactNode;
  href?: string;
  variant?: BtnVariant;
  size?: BtnSize;
  icon?: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <Link
      href={href}
      className="v4-btn"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        fontFamily: "var(--font-sans)",
        fontWeight: 500,
        borderRadius: 999,
        cursor: "pointer",
        whiteSpace: "nowrap",
        ...BTN_SIZES[size],
        ...BTN_VARIANTS[variant],
        ...style,
      }}
    >
      {children}
      {icon && <span style={{ display: "inline-flex" }}>{icon}</span>}
    </Link>
  );
}

/* ── Chip / status dot ─────────────────────────────────────────────── */

export type Tone = "neutral" | "good" | "warn" | "crit" | "blue" | "ink" | "cream";

const CHIP_TONES: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: "var(--rule)", fg: "var(--ink-2)" },
  good: { bg: "#e4f1ea", fg: "#1f6b4f" },
  warn: { bg: "#fdf0d8", fg: "#8a5a14" },
  crit: { bg: "#fbe0d4", fg: "#9a3818" },
  blue: { bg: "var(--blue-soft)", fg: "#2e3bb8" },
  ink: { bg: "var(--ink)", fg: "#fff" },
  cream: { bg: "var(--cream)", fg: "var(--ink)" },
};

export const Chip = ({
  children,
  tone = "neutral",
  size = "md",
}: {
  children: ReactNode;
  tone?: Tone;
  size?: "sm" | "md";
}) => {
  const t = CHIP_TONES[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: t.bg,
        color: t.fg,
        fontFamily: "var(--font-mono)",
        fontWeight: 500,
        borderRadius: 999,
        letterSpacing: 0.01,
        whiteSpace: "nowrap",
        ...(size === "sm" ? { padding: "2px 8px", fontSize: 11 } : { padding: "3px 10px", fontSize: 12 }),
      }}
    >
      {children}
    </span>
  );
};

const DOT_COLORS: Record<string, string> = {
  good: "#2d7a5f",
  warn: "#c68b2e",
  crit: "#b44a2e",
  blue: "var(--blue)",
  neutral: "var(--muted)",
};

export const StatDot = ({ tone = "good" }: { tone?: string }) => (
  <span
    style={{
      display: "inline-block",
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: DOT_COLORS[tone] ?? DOT_COLORS.neutral,
      flexShrink: 0,
    }}
  />
);

/* ── Surfaces ──────────────────────────────────────────────────────── */

export const Card = ({
  children,
  padding = 20,
  style = {},
  elevated = false,
}: {
  children: ReactNode;
  padding?: number;
  style?: CSSProperties;
  elevated?: boolean;
}) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid var(--rule)",
      borderRadius: "var(--r-lg)",
      padding,
      boxShadow: elevated ? "var(--shadow-float)" : "var(--shadow-card)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const WindowFrame = ({
  title,
  children,
  style = {},
}: {
  title: string;
  children: ReactNode;
  style?: CSSProperties;
}) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 14,
      border: "1px solid var(--rule-strong)",
      overflow: "hidden",
      boxShadow: "var(--shadow-float)",
      ...style,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 16px",
        background: "#f6f5f1",
        borderBottom: "1px solid var(--rule)",
      }}
    >
      <div style={{ display: "flex", gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{ width: 10, height: 10, borderRadius: "50%", background: "#e6e4df" }}
          />
        ))}
      </div>
      <div
        className="mono"
        style={{ flex: 1, fontSize: 11, color: "var(--muted)", textAlign: "center" }}
      >
        {title}
      </div>
      <div style={{ width: 36 }} />
    </div>
    {children}
  </div>
);

/* ── Misc ──────────────────────────────────────────────────────────── */

export const ScoreBar = ({ label, value }: { label: string; value: number }) => (
  <div>
    <div
      className="mono"
      style={{
        fontSize: 10.5,
        color: "var(--muted)",
        textTransform: "uppercase",
        letterSpacing: 0.06,
      }}
    >
      {label}
    </div>
    <div style={{ fontSize: 15, fontWeight: 500 }}>{value}%</div>
    <div style={{ height: 3, background: "var(--rule)", borderRadius: 2, marginTop: 4 }}>
      <div
        style={{ width: `${value}%`, height: "100%", background: "var(--good)", borderRadius: 2 }}
      />
    </div>
  </div>
);

const NOTE_TONES: Record<string, string> = {
  lime: "#d4e56c",
  peach: "#ffb68a",
  mint: "#b8e0cc",
  lilac: "#c9c0e8",
  blue: "var(--blue-soft)",
};

export const StickyNote = ({
  children,
  top,
  left,
  right,
  rotate = 0,
  tone = "lime",
}: {
  children: ReactNode;
  top?: number;
  left?: number;
  right?: number;
  rotate?: number;
  tone?: string;
}) => (
  <div
    className="sticky-note"
    style={{
      position: "absolute",
      top,
      left,
      right,
      background: NOTE_TONES[tone] ?? NOTE_TONES.lime,
      padding: "14px 18px",
      border: "1px solid var(--ink)",
      borderRadius: 6,
      transform: `rotate(${rotate}deg)`,
      fontSize: 14,
      fontWeight: 450,
      lineHeight: 1.35,
      boxShadow: "4px 4px 0 var(--ink)",
    }}
  >
    {children}
  </div>
);
