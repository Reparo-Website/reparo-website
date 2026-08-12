import CountUp from "./v4/CountUp";

const STATS: [number, string, string, string][] = [
  [62, "%", "Reduction in stockouts", "−"],
  [8, " hrs", "Saved per team per week", ""],
  [14, "%", "Fill rate improvement", "+"],
  [22, "%", "On-time PO rate", "+"],
];

export default function SocialProof() {
  return (
    <section
      id="customers"
      className="v4-sec"
      style={{ background: "var(--ink)", color: "var(--bg)", scrollMarginTop: 80 }}
    >
      <div className="v4-proof-grid">
        <div>
          <span className="eyebrow" style={{ color: "#a8a8b8" }}>
            Customer · Mokobara
          </span>
          <blockquote
            className="reveal"
            style={{
              fontSize: "clamp(24px, 2.6vw, 36px)",
              lineHeight: 1.15,
              fontWeight: 430,
              letterSpacing: -0.8,
              margin: "24px 0 32px",
            }}
          >
            &ldquo;Honestly the biggest thing is we stopped firefighting. The team isn&apos;t chasing
            Excel files on Monday mornings anymore — Reparo tells us what to do, we check the reasoning,
            and we ship the POs. Our stockouts on Amazon have basically disappeared.&rdquo;
          </blockquote>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "var(--cream)",
                color: "var(--ink)",
                display: "grid",
                placeItems: "center",
                fontWeight: 500,
                flexShrink: 0,
              }}
            >
              M
            </div>
            <div>
              <div style={{ fontWeight: 500 }}>Operations Lead</div>
              <div style={{ fontSize: 13, opacity: 0.6 }}>Mokobara</div>
            </div>
          </div>
        </div>

        <div className="v4-g2-16">
          {STATS.map(([value, unit, label, prefix]) => (
            <div
              key={label}
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: 24,
              }}
            >
              <div
                style={{
                  fontSize: "clamp(34px, 3.2vw, 44px)",
                  fontWeight: 460,
                  letterSpacing: -1.2,
                  color: "var(--blue)",
                  lineHeight: 1,
                }}
              >
                {prefix}
                <CountUp to={value} />
                {unit}
              </div>
              <div style={{ fontSize: 13, opacity: 0.7, marginTop: 8 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
