import TypingAgentConsole from "./v4/AgentConsole";
import { Card, Chip, Sparkle } from "./v4/primitives";
import { RecoCard } from "./v4/productUI";

const CAPABILITIES = [
  "Reads demand signals across Shopify, Amazon, retail POS",
  "Suggests split POs on MOQ + price + history",
  "Flags stockouts days before they happen",
  "Writes, sends, tracks POs end-to-end",
];

export default function ProductOverview() {
  return (
    <section
      className="v4-sec"
      style={{ background: "var(--cream)", borderTop: "1px solid var(--rule)" }}
    >
      <div className="v4-g2-80" style={{ alignItems: "start" }}>
        <div className="v4-sticky">
          <span className="eyebrow">01 · The Agent</span>
          <h2
            className="reveal"
            style={{
              fontSize: "clamp(34px, 4vw, 56px)",
              fontWeight: 440,
              letterSpacing: "-0.027em",
              margin: "20px 0 24px",
              lineHeight: 1.02,
            }}
          >
            One operator.
            <br />
            <em style={{ fontStyle: "italic", color: "var(--blue)" }}>Infinite attention.</em>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.55, color: "var(--ink-3)", maxWidth: 440 }}>
            The Reparo agent watches every SKU, every channel, every vendor — continuously. It reasons
            over inventory, lead times, MOQs, and vendor scorecards, then drafts the next best action.
          </p>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              marginTop: 28,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {CAPABILITIES.map((t) => (
              <li
                key={t}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  fontSize: 14.5,
                  lineHeight: 1.5,
                }}
              >
                <span style={{ color: "var(--blue)", marginTop: 2 }}>→</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <TypingAgentConsole />
          <Card padding={0} style={{ overflow: "hidden" }}>
            <div
              style={{
                padding: "14px 20px",
                borderBottom: "1px solid var(--rule)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <Chip tone="blue" size="sm">
                <Sparkle size={10} /> 3 recommendations
              </Chip>
              <span
                className="mono"
                style={{ fontSize: 12, color: "var(--muted)", marginLeft: "auto" }}
              >
                updated 2 min ago
              </span>
            </div>
            <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
              <RecoCard
                sku="Classic Backpack — Black"
                reason="4.2 days cover. Lead time: 12 days."
                vendors="StyleCraft: 300 · PackPro: 200"
                action="Order 500"
                urgency="blue"
              />
              <RecoCard
                sku="Weekender Tote — Tan"
                reason="MOQ met with 2-vendor split. 8% cheaper."
                vendors="Vendor A: 400 · Vendor B: 250"
                action="Create split PO"
                urgency="warn"
              />
              <RecoCard
                sku="Laptop Sleeve — Navy"
                reason="Amazon cover: 2.1 days. Stockout risk."
                vendors="FastTrack Inc. · rush lane"
                action="Rush 200"
                urgency="crit"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
