import type { CSSProperties } from "react";

/**
 * Reparo mark — a geometric "R" inside a rounded-square token, with the
 * signature green dot standing in for "agent active".
 */
export function ReparoMark({
  size = 28,
  bg = "var(--ink)",
  fg = "var(--bg)",
  style = {},
}: {
  size?: number;
  bg?: string;
  fg?: string;
  style?: CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={style} aria-label="Reparo">
      <rect x="1" y="1" width="30" height="30" rx="8" fill={bg} />
      <path
        d="M10 8 h8 a5 5 0 0 1 0 10 h-4 l6 6 M10 8 v16 M10 18 h4"
        stroke={fg}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="23.5" cy="23.5" r="2.2" fill="#7ae5a3" />
    </svg>
  );
}

export function ReparoLogo({
  size = 20,
  color = "var(--ink)",
  fg = "var(--bg)",
}: {
  size?: number;
  color?: string;
  fg?: string;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        color,
        fontFamily: "var(--font-sans)",
      }}
    >
      <ReparoMark size={size * 1.25} bg={color} fg={fg} />
      <span style={{ fontSize: size, fontWeight: 500, letterSpacing: -0.3 }}>Reparo</span>
    </span>
  );
}
