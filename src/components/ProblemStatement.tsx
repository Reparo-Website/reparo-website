const ITEMS = [
  {
    eyebrow: "6 min ago",
    title: "You lost a sale.",
    body: "While your team was cross-referencing two spreadsheets, a customer on Amazon saw 'Out of Stock' and bought a competitor.",
    metric: "$4,800 · dozens/day",
  },
  {
    eyebrow: "In a warehouse",
    title: "$240K sitting idle.",
    body: "Every overordered unit is cash locked in a warehouse. It gets more expensive to hold every quarter.",
    metric: "carrying cost · 18%/yr",
  },
  {
    eyebrow: "Every Monday",
    title: "Ops team's best tool: Ctrl+F.",
    body: "Five Excel files. Three warehouse portals. One person trying to figure out what to reorder by Thursday.",
    metric: "~8 hrs/week wasted",
  },
];

export default function ProblemStatement() {
  return (
    <section className="v4-sec" style={{ borderTop: "1px solid var(--rule)" }}>
      <div className="v4-g2-64" style={{ marginBottom: 56, alignItems: "end" }}>
        <h2
          className="reveal"
          style={{
            fontSize: "clamp(34px, 4vw, 56px)",
            fontWeight: 440,
            letterSpacing: "-0.027em",
            lineHeight: 1.02,
            margin: 0,
          }}
        >
          Every day without AI is{" "}
          <em style={{ color: "var(--crit)", fontStyle: "italic" }}>costing you.</em>
        </h2>
        <p
          className="reveal"
          style={{
            fontSize: 16,
            color: "var(--ink-3)",
            lineHeight: 1.55,
            margin: 0,
            maxWidth: 460,
          }}
        >
          Most brands scaling across Shopify, Amazon, Q-commerce, and retail run supply chain on human
          intuition and fragile spreadsheets. Here&apos;s what that looks like today.
        </p>
      </div>

      <div className="v4-g3-24">
        {ITEMS.map((it) => (
          <div
            key={it.title}
            className="tile reveal"
            style={{
              background: "var(--cream)",
              border: "1px solid var(--ink)",
              borderRadius: 16,
              padding: 28,
              minHeight: 280,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: 0.06,
                textTransform: "uppercase",
                opacity: 0.7,
              }}
            >
              {it.eyebrow}
            </span>
            <h3
              style={{
                fontSize: 28,
                fontWeight: 460,
                letterSpacing: -0.5,
                margin: "12px 0 14px",
                lineHeight: 1.1,
              }}
            >
              {it.title}
            </h3>
            <p style={{ fontSize: 14.5, lineHeight: 1.5, color: "var(--ink-2)", margin: 0, flex: 1 }}>
              {it.body}
            </p>
            <div
              className="mono"
              style={{
                fontSize: 11.5,
                marginTop: 20,
                padding: "8px 12px",
                background: "rgba(30,30,46,0.08)",
                borderRadius: 6,
                display: "inline-block",
                alignSelf: "flex-start",
              }}
            >
              {it.metric}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
