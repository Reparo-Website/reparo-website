import { Arrow, Btn } from "./v4/primitives";

export default function FinalCTA() {
  return (
    <section
      className="v4-sec v4-sec--cta"
      style={{
        borderTop: "1px solid var(--rule)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.35 }}
      >
        <svg viewBox="0 0 1200 400" style={{ width: "100%", height: "100%" }}>
          <circle cx="200" cy="200" r="80" fill="var(--blue-soft)">
            <animate attributeName="r" values="80;90;80" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="1000" cy="150" r="60" fill="var(--cream)">
            <animate attributeName="r" values="60;70;60" dur="5s" repeatCount="indefinite" />
          </circle>
          <circle cx="900" cy="300" r="40" fill="var(--blue-soft)" />
          <circle cx="150" cy="350" r="50" fill="var(--cream)" />
        </svg>
      </div>

      <div style={{ position: "relative", maxWidth: 800, margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "clamp(36px, 5vw, 72px)",
            fontWeight: 430,
            letterSpacing: "-0.028em",
            lineHeight: 1,
            margin: 0,
          }}
        >
          Your competitors are
          <br />
          already <em style={{ fontStyle: "italic", color: "var(--blue)" }}>automating.</em>
        </h2>
        <p style={{ fontSize: 17, color: "var(--ink-3)", marginTop: 24 }}>
          30 minutes. We&apos;ll show you what your supply chain looks like on autopilot.
        </p>
        <div style={{ marginTop: 36 }}>
          <Btn variant="ink" size="lg" icon={<Arrow size={16} />} href="/contact">
            Book a 30-minute demo
          </Btn>
        </div>
        <div className="mono" style={{ marginTop: 20, fontSize: 12, color: "var(--muted)" }}>
          No credit card · 30-min call · Free walkthrough
        </div>
      </div>
    </section>
  );
}
