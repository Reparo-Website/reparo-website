import { Card, Chip, ScoreBar, StatDot, WindowFrame, type Tone } from "../v4/primitives";
import { AlertFeed, POPipeline } from "../v4/productUI";

/* Shared bits ──────────────────────────────────────────────────────── */

const label: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 10.5,
  textTransform: "uppercase",
  letterSpacing: 0.06,
  color: "var(--muted)",
};

const Meter = ({ value, tone = "var(--good)" }: { value: number; tone?: string }) => (
  <div className="v4-meter">
    <span style={{ width: `${Math.min(100, value)}%`, background: tone }} />
  </div>
);

/* 01 · Mission control ─────────────────────────────────────────────── */

const KPIS: [string, string, string, Tone][] = [
  ["Days on hand", "18", "+2", "blue"],
  ["Daily run rate", "1,240", "+8%", "good"],
  ["In-transit", "340", "", "neutral"],
  ["Open orders", "27", "", "warn"],
];

const SPOTLIGHT: [string, string, Tone][] = [
  ["3 SKUs at stockout risk", "Amazon · under 3 days cover", "crit"],
  ["Inventory pile-up: 5 SKUs", "WH Mumbai · 90+ days cover", "warn"],
  ["2 vendors behind on lead time", "PackPro, FastTrack · +4 days", "warn"],
];

export const MockMissionControl = () => (
  <WindowFrame title="reparo.app/mission-control">
    <div style={{ padding: 18, background: "var(--bg)" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 10,
          marginBottom: 18,
        }}
      >
        {KPIS.map(([name, value, trend, tone]) => (
          <div
            key={name}
            style={{
              background: "#fff",
              border: "1px solid var(--rule)",
              borderRadius: 10,
              padding: "12px 14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <StatDot tone={tone} />
              <span style={label}>{name}</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ fontSize: 24, fontWeight: 500, letterSpacing: -0.5 }}>{value}</span>
              {trend && (
                <span className="mono" style={{ fontSize: 11, color: "var(--good)" }}>
                  {trend}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <Chip tone="blue" size="sm">
          AI spotlight
        </Chip>
        <span className="mono" style={{ fontSize: 10.5, color: "var(--muted)", marginLeft: "auto" }}>
          evaluated 4 min ago
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {SPOTLIGHT.map(([title, sub, tone]) => (
          <div
            key={title}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "#fff",
              border: "1px solid var(--rule)",
              borderLeft: `2px solid ${
                tone === "crit" ? "var(--crit)" : tone === "warn" ? "var(--warn)" : "var(--blue)"
              }`,
              borderRadius: "0 10px 10px 0",
              padding: "12px 14px",
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>{title}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                {sub}
              </div>
            </div>
            <span
              style={{
                background: "var(--ink)",
                color: "#fff",
                borderRadius: 999,
                padding: "6px 12px",
                fontSize: 11.5,
                fontWeight: 500,
                whiteSpace: "nowrap",
              }}
            >
              Review →
            </span>
          </div>
        ))}
      </div>
    </div>
  </WindowFrame>
);

/* 02 · Inventory ───────────────────────────────────────────────────── */

const STOCK_COLS = "1.6fr 56px 56px 56px 72px 74px";

const STOCK_ROWS: [string, number, number, number, number, string, Tone][] = [
  ["Classic Backpack", 587, 342, 156, 89, "18d", "good"],
  ["Weekender Tote", 304, 89, 203, 12, "6d", "warn"],
  ["Laptop Sleeve", 822, 521, 67, 234, "24d", "good"],
  ["Duffle Bag", 76, 45, 23, 8, "2d", "crit"],
  ["Travel Pouch", 284, 128, 92, 64, "11d", "good"],
];

export const MockInventory = () => (
  <WindowFrame title="reparo.app/inventory">
    <div className="v4-scroll-x">
      <div style={{ fontSize: 13 }}>
        <div
          style={{
            display: "flex",
            gap: 16,
            padding: "10px 18px",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <Chip tone="blue" size="sm">
            Positions
          </Chip>
          <Chip tone="neutral" size="sm">
            Projections
          </Chip>
        </div>
        <div
          className="mono"
          style={{
            display: "grid",
            gridTemplateColumns: STOCK_COLS,
            columnGap: 14,
            padding: "10px 18px",
            fontSize: 10.5,
            color: "var(--muted)",
            letterSpacing: 0.06,
            textTransform: "uppercase",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <span>SKU</span>
          <span style={{ textAlign: "right" }}>Total</span>
          <span style={{ textAlign: "right" }}>WH-1</span>
          <span style={{ textAlign: "right" }}>WH-2</span>
          <span style={{ textAlign: "right" }}>In-transit</span>
          <span style={{ textAlign: "right" }}>DoH</span>
        </div>
        {STOCK_ROWS.map(([name, total, w1, w2, transit, doh, tone], i) => (
          <div
            key={name}
            style={{
              display: "grid",
              gridTemplateColumns: STOCK_COLS,
              columnGap: 14,
              padding: "12px 18px",
              alignItems: "center",
              borderBottom: i < STOCK_ROWS.length - 1 ? "1px solid var(--rule)" : "none",
            }}
          >
            <span style={{ fontWeight: 500 }}>{name}</span>
            {[total, w1, w2].map((n, j) => (
              <span
                key={j}
                style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}
              >
                {n}
              </span>
            ))}
            <span
              className="mono"
              style={{ textAlign: "right", fontSize: 12, color: "var(--blue)" }}
            >
              +{transit}
            </span>
            <span style={{ textAlign: "right" }}>
              <Chip tone={tone} size="sm">
                {doh}
              </Chip>
            </span>
          </div>
        ))}
      </div>
    </div>
  </WindowFrame>
);

/* 03 · AI replenishment ────────────────────────────────────────────── */

export const MockReplenishment = () => (
  <WindowFrame title="reparo.app/replenishment">
    <div style={{ padding: 18, background: "var(--bg)" }}>
      <div
        style={{
          background: "var(--cream)",
          border: "1px solid var(--rule-strong)",
          borderRadius: "12px 12px 12px 4px",
          padding: "12px 14px",
          fontSize: 13,
          lineHeight: 1.5,
          marginBottom: 12,
          maxWidth: "88%",
        }}
      >
        &quot;Cover Amazon and Shopify for 30 days. Use last 14 days of velocity, keep
        7 days of safety stock.&quot;
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <span className="dot pulse" style={{ background: "var(--blue)" }} />
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
          plan generated · 41 SKUs · 3 vendors
        </span>
      </div>

      <Card padding={0} style={{ overflow: "hidden" }}>
        {[
          ["Classic Backpack", "500 units", "StyleCraft 300 · PackPro 200", "blue"],
          ["Weekender Tote", "650 units", "MOQ met via 2-vendor split · −8%", "warn"],
          ["Duffle Bag", "200 units", "FastTrack · rush lane", "crit"],
        ].map(([sku, qty, note, tone], i) => (
          <div
            key={sku}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: 12,
              alignItems: "center",
              padding: "12px 14px",
              borderBottom: i < 2 ? "1px solid var(--rule)" : "none",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>{sku}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                {note}
              </div>
            </div>
            <Chip tone={tone as Tone} size="sm">
              {qty}
            </Chip>
          </div>
        ))}
      </Card>

      <div
        style={{
          marginTop: 12,
          background: "var(--ink)",
          color: "#fff",
          borderRadius: 8,
          padding: "11px 14px",
          fontSize: 13,
          fontWeight: 500,
          textAlign: "center",
        }}
      >
        Convert plan to 3 purchase orders →
      </div>
    </div>
  </WindowFrame>
);

/* 04 · Procurement ─────────────────────────────────────────────────── */

const PO_LIFECYCLE: [string, string, string, string, Tone][] = [
  ["PO-2847", "StyleCraft Co.", "12 SKUs · ₹44.8L", "GRN confirmed", "good"],
  ["PO-2846", "PackPro Ind.", "5 SKUs · ₹17.9L", "Shipped", "blue"],
  ["PO-2845", "FastTrack Inc.", "3 SKUs · ₹9.4L", "Created", "neutral"],
];

export const MockProcurement = () => (
  <WindowFrame title="reparo.app/purchase-orders">
    <div style={{ padding: 18, background: "var(--bg)" }}>
      <POPipeline />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {PO_LIFECYCLE.map(([id, vendor, meta, status, tone]) => (
          <div
            key={id}
            style={{
              background: "#fff",
              border: "1px solid var(--rule)",
              borderRadius: 10,
              padding: "12px 14px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 10,
                flexWrap: "wrap",
              }}
            >
              <span className="mono" style={{ fontSize: 11.5 }}>
                {id}
              </span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{vendor}</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {meta}
              </span>
              <span style={{ marginLeft: "auto" }}>
                <Chip tone={tone} size="sm">
                  <StatDot tone={tone} />
                  {status}
                </Chip>
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {["Created", "Approved", "Shipped", "GRN"].map((step, j) => {
                const done = tone === "good" ? 4 : tone === "blue" ? 3 : 1;
                return (
                  <div key={step} style={{ flex: 1 }}>
                    <Meter
                      value={j < done ? 100 : 0}
                      tone={j < done ? "var(--blue)" : "var(--rule)"}
                    />
                    <div style={{ ...label, fontSize: 9.5, marginTop: 5 }}>{step}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  </WindowFrame>
);

/* 05 · Supplier performance ────────────────────────────────────────── */

const MILESTONES: [string, string, Tone][] = [
  ["Readiness", "on time", "good"],
  ["Departure", "+1 day", "warn"],
  ["Arrival", "+4 days", "crit"],
  ["Receipt", "pending", "neutral"],
];

export const MockSupplier = () => (
  <WindowFrame title="reparo.app/suppliers">
    <div style={{ padding: 18, background: "var(--bg)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <Chip tone="crit" size="sm">
          Breach · critical
        </Chip>
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
          PO-2846 · PackPro Ind.
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 8,
          marginBottom: 18,
        }}
      >
        {MILESTONES.map(([name, status, tone]) => (
          <div
            key={name}
            style={{
              background: "#fff",
              border: "1px solid var(--rule)",
              borderRadius: 10,
              padding: "11px 12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
              <StatDot tone={tone} />
              <span style={{ ...label, fontSize: 9.5 }}>{name}</span>
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 500 }}>{status}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {([
          ["StyleCraft Co.", 92, 96, 94, 12],
          ["PackPro Ind.", 78, 82, 88, 18],
        ] as [string, number, number, number, number][]).map(
          ([name, score, onTime, fill, lead]) => (
            <Card key={name} padding={14}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <div style={{ fontWeight: 500, fontSize: 13.5 }}>{name}</div>
                <Chip tone={score > 85 ? "good" : "warn"} size="sm">
                  {score}/100
                </Chip>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 8,
                }}
              >
                <ScoreBar label="On-time" value={onTime} />
                <ScoreBar label="Fill rate" value={fill} />
                <div>
                  <div style={label}>Lead var.</div>
                  <div style={{ fontSize: 15, fontWeight: 500 }}>±{lead}d</div>
                </div>
              </div>
            </Card>
          )
        )}
      </div>
    </div>
  </WindowFrame>
);

/* 06 · Rebalancing ─────────────────────────────────────────────────── */

const WAREHOUSES: [string, number, string, Tone][] = [
  ["WH Mumbai", 892, "Surplus", "crit"],
  ["WH Delhi", 124, "Deficit", "warn"],
  ["WH Bengaluru", 431, "OK", "good"],
];

export const MockRebalancing = () => (
  <WindowFrame title="reparo.app/rebalancing">
    <div style={{ padding: 18, background: "var(--bg)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
        {WAREHOUSES.map(([name, units, health, tone]) => (
          <div
            key={name}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 72px 90px",
              gap: 12,
              alignItems: "center",
              background: "#fff",
              border: "1px solid var(--rule)",
              borderRadius: 10,
              padding: "12px 14px",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 6 }}>{name}</div>
              <Meter
                value={tone === "crit" ? 96 : tone === "warn" ? 18 : 58}
                tone={
                  tone === "crit" ? "var(--crit)" : tone === "warn" ? "var(--warn)" : "var(--good)"
                }
              />
            </div>
            <span
              style={{
                textAlign: "right",
                fontSize: 18,
                fontWeight: 500,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {units}
            </span>
            <span style={{ textAlign: "right" }}>
              <Chip tone={tone} size="sm">
                {health}
              </Chip>
            </span>
          </div>
        ))}
      </div>

      <Card padding={14}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Chip tone="blue" size="sm">
            Transfer recommended
          </Chip>
          <span className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>
            STN-1042 · draft
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 13,
            marginBottom: 12,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontWeight: 500 }}>WH Mumbai</span>
          <span className="mono" style={{ color: "var(--blue)" }}>
            → 340 Classic Backpack →
          </span>
          <span style={{ fontWeight: 500 }}>WH Delhi</span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 10,
            paddingTop: 12,
            borderTop: "1px solid var(--rule)",
          }}
        >
          {[
            ["Urgency", "50%", "var(--crit)"],
            ["Cost", "30%", "var(--warn)"],
            ["Speed", "20%", "var(--good)"],
          ].map(([name, weight, tone]) => (
            <div key={name}>
              <div style={label}>{name}</div>
              <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>{weight}</div>
              <Meter value={parseInt(weight, 10)} tone={tone} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  </WindowFrame>
);

/* 07 · Channel distribution ────────────────────────────────────────── */

const CHANNELS: [string, number, number, Tone][] = [
  ["Blinkit", 4, 10, "crit"],
  ["Instamart", 8, 10, "warn"],
  ["Zepto", 11, 10, "good"],
  ["Amazon", 16, 14, "good"],
];

export const MockChannels = () => (
  <WindowFrame title="reparo.app/channel-distribution">
    <div style={{ padding: 18, background: "var(--bg)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
        {CHANNELS.map(([name, doh, target, tone]) => (
          <div
            key={name}
            style={{
              display: "grid",
              gridTemplateColumns: "104px 1fr 92px",
              gap: 12,
              alignItems: "center",
              background: "#fff",
              border: "1px solid var(--rule)",
              borderRadius: 10,
              padding: "12px 14px",
            }}
          >
            <span style={{ fontSize: 13.5, fontWeight: 500 }}>{name}</span>
            <div>
              <Meter
                value={(doh / target) * 100}
                tone={
                  tone === "crit" ? "var(--crit)" : tone === "warn" ? "var(--warn)" : "var(--good)"
                }
              />
              <div style={{ ...label, marginTop: 5 }}>
                {doh}d of {target}d target
              </div>
            </div>
            <span style={{ textAlign: "right" }}>
              <Chip tone={tone} size="sm">
                {doh >= target ? "On target" : "Push stock"}
              </Chip>
            </span>
          </div>
        ))}
      </div>

      <Card padding={14}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Chip tone="blue" size="sm">
            Distribution plan
          </Chip>
          <span className="mono" style={{ fontSize: 10.5, color: "var(--muted)", marginLeft: "auto" }}>
            2 in transit · 1 pending
          </span>
        </div>
        {[
          ["WH Mumbai → Blinkit", "180 units", "In transit", "blue"],
          ["WH Delhi → Instamart", "90 units", "Pending", "neutral"],
          ["WH Bengaluru → Zepto", "120 units", "Received", "good"],
        ].map(([path, qty, status, tone], i) => (
          <div
            key={path}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 0",
              borderBottom: i < 2 ? "1px solid var(--rule)" : "none",
              flexWrap: "wrap",
            }}
          >
            <span style={{ fontSize: 13, flex: 1, minWidth: 140 }}>{path}</span>
            <span className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>
              {qty}
            </span>
            <Chip tone={tone as Tone} size="sm">
              <StatDot tone={tone} />
              {status}
            </Chip>
          </div>
        ))}
      </Card>
    </div>
  </WindowFrame>
);

/* 08 · Alerts ──────────────────────────────────────────────────────── */

export const MockAlerts = () => (
  <WindowFrame title="reparo.app/alerts">
    <div style={{ padding: 18, background: "var(--bg)" }}>
      <div
        className="mono"
        style={{
          background: "var(--cream)",
          border: "1px dashed var(--rule-strong)",
          borderRadius: 10,
          padding: 14,
          fontSize: 12.5,
          lineHeight: 1.5,
          marginBottom: 12,
        }}
      >
        &quot;Tell me when any SKU drops below <b>3 days of cover</b> on Blinkit&quot;
        <span className="caret" />
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        <Chip tone="blue" size="sm">
          Runs daily · 08:00 IST
        </Chip>
        <Chip tone="neutral" size="sm">
          Slack
        </Chip>
        <Chip tone="neutral" size="sm">
          Email
        </Chip>
        <Chip tone="neutral" size="sm">
          Discord
        </Chip>
      </div>

      <Card padding={16}>
        <div style={{ ...label, marginBottom: 6 }}>Triggered</div>
        <AlertFeed />
      </Card>
    </div>
  </WindowFrame>
);
