const STEPS: [string, string, string][] = [
  ["01", "Connect your data", "Shopify, Amazon, your WMS — we handle the rest."],
  ["02", "Get AI recommendations", "The AI crunches your inventory, demand, and vendor data."],
  ["03", "Execute with one click", "One click to PO, split across vendors, track to delivery."],
];

export default function HowItWorks() {
  return (
    <section className="v4-sec" style={{ borderTop: "1px solid var(--rule)" }}>
      <div style={{ maxWidth: 700, marginBottom: 56 }}>
        <span className="eyebrow">03 · Onboarding</span>
        <h2
          className="reveal"
          style={{
            fontSize: "clamp(34px, 4vw, 56px)",
            fontWeight: 440,
            letterSpacing: "-0.027em",
            margin: "20px 0 0",
            lineHeight: 1.02,
          }}
        >
          Go live in days. <em style={{ fontStyle: "italic", color: "var(--blue)" }}>Not months.</em>
        </h2>
      </div>

      <div className="v4-g3-20">
        {STEPS.map(([n, title, body]) => (
          <div
            key={n}
            className="tile reveal"
            style={{
              background: "var(--cream)",
              border: "1px solid var(--rule-strong)",
              boxShadow: "var(--shadow-card)",
              borderRadius: 16,
              padding: 28,
              minHeight: 220,
            }}
          >
            <div style={{ fontSize: 56, fontWeight: 420, letterSpacing: -2, lineHeight: 1, opacity: 0.3 }}>
              {n}
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 460, margin: "18px 0 10px", letterSpacing: -0.3 }}>
              {title}
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.5, margin: 0, opacity: 0.85 }}>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
