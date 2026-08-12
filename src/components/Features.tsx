import type { ReactNode } from "react";
import { Card, Chip, ScoreBar, StatDot, WindowFrame, type Tone } from "./v4/primitives";
import { AlertFeed, InventoryTable, POPipeline, RecoCard } from "./v4/productUI";

const TILE_BG: Record<string, string> = {
  cream: "var(--cream)",
  lime: "#d4e56c",
  peach: "#ffb68a",
  mint: "#b8e0cc",
  lilac: "#c9c0e8",
  blue: "var(--blue)",
};

function FeatureTile({
  eyebrow,
  title,
  body,
  tone = "cream",
  color = "var(--ink)",
  big,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  tone?: string;
  color?: string;
  big?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`tile reveal${big ? " v4-feat-big" : ""}`}
      style={{
        background: TILE_BG[tone] ?? TILE_BG.cream,
        color,
        border: tone === "blue" ? "1px solid var(--ink)" : "1px solid var(--rule-strong)",
        borderRadius: 18,
        boxShadow: tone === "blue" ? "none" : "var(--shadow-card)",
        padding: 28,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <div>
        <span
          className="mono"
          style={{ fontSize: 11, letterSpacing: 0.06, textTransform: "uppercase", opacity: 0.7 }}
        >
          {eyebrow}
        </span>
        <h3
          style={{
            fontSize: big ? "clamp(27px, 2.6vw, 36px)" : 26,
            fontWeight: 460,
            letterSpacing: -0.7,
            margin: "10px 0 10px",
            lineHeight: 1.05,
          }}
        >
          {title}
        </h3>
        <p style={{ fontSize: 14.5, lineHeight: 1.5, opacity: 0.85, margin: 0, maxWidth: 540 }}>
          {body}
        </p>
      </div>
      {children}
    </div>
  );
}

const PO_ROWS: [string, string, string, string, Tone][] = [
  ["PO-2847", "StyleCraft Co.", "12 SKUs · $54K", "In Transit", "warn"],
  ["PO-2846", "PackPro", "5 SKUs · $21.6K", "Sent", "blue"],
  ["PO-2845", "FastTrack", "3 SKUs · $11.4K", "Delivered", "good"],
];

const VENDORS: [string, number, number, number, number][] = [
  ["StyleCraft Co.", 92, 96, 94, 12],
  ["PackPro Ind.", 78, 82, 88, 18],
];

export default function Features() {
  return (
    <section className="v4-sec" style={{ borderTop: "1px solid var(--rule)" }}>
      <div style={{ maxWidth: 720, marginBottom: 64 }}>
        <span className="eyebrow">02 · The Platform</span>
        <h2
          className="reveal"
          style={{
            fontSize: "clamp(34px, 4vw, 56px)",
            fontWeight: 440,
            letterSpacing: "-0.027em",
            margin: "20px 0 20px",
            lineHeight: 1.02,
          }}
        >
          Everything supply needs.
          <br />
          Nothing it doesn&apos;t.
        </h2>
      </div>

      <div className="v4-feat-grid">
        <FeatureTile
          tone="blue"
          color="#fff"
          big
          eyebrow="Inventory Visibility"
          title="See all your stock. Everywhere. Right now."
          body="Stock across every warehouse, channel, and in-transit PO — one view."
        >
          <WindowFrame title="reparo.app/inventory">
            <div style={{ color: "var(--ink)" }}>
              <InventoryTable />
            </div>
          </WindowFrame>
        </FeatureTile>

        <FeatureTile
          eyebrow="Smart Alerts"
          title="Just tell it what to watch."
          body="'Alert me when any SKU drops below 3 days of cover on Amazon.' That's it."
        >
          <Card padding={18}>
            <div
              className="mono"
              style={{
                background: "var(--cream)",
                border: "1px dashed var(--rule-strong)",
                borderRadius: 10,
                padding: 14,
                fontSize: 13,
                marginBottom: 14,
              }}
            >
              &quot;below <b>3 days of cover</b> on Amazon&quot;
              <span className="caret" />
            </div>
            <AlertFeed />
          </Card>
        </FeatureTile>

        <FeatureTile
          eyebrow="AI Replenishment"
          title="Reordering that writes itself."
          body="Split POs, vendor scorecards, MOQ logic — handled."
        >
          <Card padding={16}>
            <RecoCard
              sku="Classic Backpack — Black"
              reason="4.2d cover · 12d lead"
              vendors="StyleCraft · PackPro"
              action="Order 500"
              urgency="blue"
            />
            <div style={{ height: 10 }} />
            <RecoCard
              sku="Laptop Sleeve — Navy"
              reason="Amazon cover: 2.1d"
              vendors="FastTrack · rush"
              action="Rush 200"
              urgency="crit"
            />
          </Card>
        </FeatureTile>

        <FeatureTile
          eyebrow="Purchase Orders"
          title="POs through the pipeline."
          body="End-to-end lifecycle. Syncs with your WMS."
        >
          <Card padding={16}>
            <POPipeline />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
              {PO_ROWS.map(([id, vendor, meta, status, tone]) => (
                <div
                  key={id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "70px 1fr auto",
                    gap: 12,
                    padding: "10px 12px",
                    background: "var(--bg)",
                    borderRadius: 8,
                    alignItems: "center",
                  }}
                >
                  <span className="mono" style={{ fontSize: 11.5 }}>
                    {id}
                  </span>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{vendor}</div>
                    <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{meta}</div>
                  </div>
                  <Chip tone={tone} size="sm">
                    <StatDot tone={tone} />
                    {status}
                  </Chip>
                </div>
              ))}
            </div>
          </Card>
        </FeatureTile>

        <FeatureTile
          eyebrow="Rebalancing"
          title="Stop overstocking one WH while another runs dry."
          body="AI moves inventory between warehouses before sales force you to."
        >
          <Card padding={18}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div style={{ background: "#fbe0d4", borderRadius: 10, padding: "14px 16px" }}>
                <div className="mono" style={{ fontSize: 10.5, opacity: 0.7 }}>
                  WEST
                </div>
                <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: -0.5 }}>892</div>
                <div style={{ fontSize: 11, color: "var(--crit)" }}>Overstock</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>
                  → 340
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Backpack</div>
              </div>
              <div style={{ background: "#fdf0d8", borderRadius: 10, padding: "14px 16px" }}>
                <div className="mono" style={{ fontSize: 10.5, opacity: 0.7 }}>
                  EAST
                </div>
                <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: -0.5 }}>124</div>
                <div style={{ fontSize: 11, color: "var(--warn)" }}>Low Stock</div>
              </div>
            </div>
            <div
              style={{
                marginTop: 16,
                paddingTop: 14,
                borderTop: "1px solid var(--rule)",
                display: "flex",
                gap: 20,
              }}
            >
              <div>
                <div style={{ fontSize: 22, fontWeight: 500 }}>−40%</div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>Stockout risk</div>
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 500, color: "var(--good)" }}>+12%</div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>Fill rate</div>
              </div>
            </div>
          </Card>
        </FeatureTile>

        <FeatureTile
          eyebrow="Vendor Management"
          title="Know which vendors actually deliver."
          body="Scorecards for every supplier — on-time, fill rate, lead time."
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {VENDORS.map(([name, score, onTime, fill, lead]) => (
              <Card key={name} padding={16}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                    gap: 10,
                  }}
                >
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{name}</div>
                  <Chip tone={score > 85 ? "good" : "warn"}>{score}/100</Chip>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: 8,
                    fontSize: 11.5,
                  }}
                >
                  <ScoreBar label="On-time" value={onTime} />
                  <ScoreBar label="Fill rate" value={fill} />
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
                      Lead
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 500 }}>{lead}d</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </FeatureTile>
      </div>
    </section>
  );
}
