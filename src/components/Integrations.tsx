const LOGOS = [
  "Shopify",
  "Amazon",
  "Google Sheets",
  "EasyEcom",
  "Unicommerce",
  "WooCommerce",
  "Faire",
  "NetSuite",
  "POS Systems",
];

export default function Integrations() {
  return (
    <section className="v4-sec" style={{ borderTop: "1px solid var(--rule)" }}>
      <div className="v4-int-grid">
        <div>
          <span className="eyebrow">04 · Integrations</span>
          <h2
            className="reveal"
            style={{
              fontSize: "clamp(30px, 3.1vw, 44px)",
              fontWeight: 440,
              letterSpacing: "-0.025em",
              margin: "20px 0 16px",
              lineHeight: 1.05,
            }}
          >
            Connects to everything you already use.
          </h2>
          <p style={{ fontSize: 15, color: "var(--ink-3)", lineHeight: 1.55, margin: 0 }}>
            Plug into your existing stack in minutes. More integrations added every month.
          </p>
        </div>
        <div className="v4-g3-10">
          {LOGOS.map((l) => (
            <div
              key={l}
              className="tile"
              style={{
                background: "#fff",
                border: "1px solid var(--rule-strong)",
                borderRadius: 10,
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span
                className="mono"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: "var(--cream)",
                  border: "1px solid var(--rule-strong)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 11,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {l[0]}
              </span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
