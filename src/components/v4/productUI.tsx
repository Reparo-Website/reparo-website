import { Chip, StatDot, type Tone } from "./primitives";

/* ── Inventory table ──────────────────────────────────────────────── */

const INVENTORY_ROWS: [string, string, number, number, number, Tone, string][] = [
  ["Classic Backpack", "CB-BLK-01", 342, 156, 89, "good", "Healthy"],
  ["Weekender Tote", "WT-TAN-M", 89, 203, 12, "warn", "Low"],
  ["Laptop Sleeve", "LS-NVY-15", 521, 67, 234, "good", "Healthy"],
  ["Duffle Bag", "DB-OLV-L", 45, 23, 8, "crit", "Critical"],
  ["Travel Pouch", "TP-GRY-S", 128, 92, 64, "good", "Healthy"],
];

const INVENTORY_COLS = "2fr 1fr 60px 60px 60px 90px";

export const InventoryTable = () => (
  <div className="v4-scroll-x">
    <div style={{ fontFamily: "var(--font-sans)", fontSize: 13 }}>
      <div
        className="mono"
        style={{
          display: "grid",
          gridTemplateColumns: INVENTORY_COLS,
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
        <span>Code</span>
        <span style={{ textAlign: "right" }}>West</span>
        <span style={{ textAlign: "right" }}>East</span>
        <span style={{ textAlign: "right" }}>South</span>
        <span>Status</span>
      </div>
      {INVENTORY_ROWS.map(([name, code, w, e, s, tone, label], i) => (
        <div
          key={code}
          style={{
            display: "grid",
            gridTemplateColumns: INVENTORY_COLS,
            columnGap: 14,
            padding: "13px 18px",
            alignItems: "center",
            borderBottom: i < INVENTORY_ROWS.length - 1 ? "1px solid var(--rule)" : "none",
          }}
        >
          <span style={{ fontWeight: 500 }}>{name}</span>
          <span className="mono" style={{ color: "var(--muted)", fontSize: 11.5 }}>
            {code}
          </span>
          <span style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{w}</span>
          <span style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{e}</span>
          <span style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{s}</span>
          <span>
            <Chip tone={tone} size="sm">
              <StatDot tone={tone} />
              {label}
            </Chip>
          </span>
        </div>
      ))}
    </div>
  </div>
);

/* ── Recommendation card ──────────────────────────────────────────── */

export const RecoCard = ({
  sku,
  reason,
  vendors,
  action,
  urgency = "blue",
}: {
  sku: string;
  reason: string;
  vendors: string;
  action: string;
  urgency?: Tone;
}) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid var(--rule)",
      borderRadius: 12,
      padding: 16,
      display: "flex",
      gap: 16,
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
    }}
  >
    <div style={{ minWidth: 180, flex: 1 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <Chip tone={urgency} size="sm">
          {urgency === "crit" ? "rush" : urgency === "warn" ? "split-po" : "reorder"}
        </Chip>
        <span style={{ fontWeight: 500, fontSize: 14 }}>{sku}</span>
      </div>
      <div style={{ color: "var(--muted)", fontSize: 13, marginBottom: 6 }}>{reason}</div>
      <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)" }}>
        {vendors}
      </div>
    </div>
    <span
      style={{
        background: "var(--ink)",
        color: "#fff",
        padding: "9px 14px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 500,
        fontFamily: "var(--font-sans)",
        whiteSpace: "nowrap",
      }}
    >
      {action} →
    </span>
  </div>
);

/* ── Alerts feed ──────────────────────────────────────────────────── */

const ALERTS: [string, string, string, Tone][] = [
  ["Laptop Sleeve — Navy", "2.1 days remaining · Amazon.in", "12 min ago", "crit"],
  ["Duffle Bag — Olive", "1.8 days remaining · Amazon.in", "45 min ago", "crit"],
  ["Weekender Tote — Tan", "Below reorder point · Shopify", "2 hrs ago", "warn"],
  ["Travel Pouch — Grey", "Vendor lead time +3 days", "3 hrs ago", "warn"],
];

export const AlertFeed = () => (
  <div>
    {ALERTS.map(([title, sub, time, tone], i) => (
      <div
        key={title}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 0",
          borderBottom: i < ALERTS.length - 1 ? "1px solid var(--rule)" : undefined,
        }}
      >
        <StatDot tone={tone} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 500 }}>{title}</div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>{sub}</div>
        </div>
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)", whiteSpace: "nowrap" }}>
          {time}
        </span>
      </div>
    ))}
  </div>
);

/* ── PO pipeline ──────────────────────────────────────────────────── */

const PO_STAGES: [string, number, Tone][] = [
  ["Draft", 3, "neutral"],
  ["Sent", 8, "blue"],
  ["In Transit", 5, "warn"],
  ["Delivered", 12, "good"],
];

export const POPipeline = () => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
      gap: 10,
      marginBottom: 18,
    }}
  >
    {PO_STAGES.map(([label, n, tone]) => (
      <div
        key={label}
        style={{
          background: "#fff",
          border: "1px solid var(--rule)",
          borderRadius: 10,
          padding: "14px 16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <StatDot tone={tone} />
          <span
            className="mono"
            style={{
              fontSize: 10.5,
              textTransform: "uppercase",
              color: "var(--muted)",
              letterSpacing: 0.06,
            }}
          >
            {label}
          </span>
        </div>
        <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: -0.5 }}>{n}</div>
      </div>
    ))}
  </div>
);
