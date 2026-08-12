import { Chip, Sparkle } from "./v4/primitives";

const BEFORE_ROWS: [string, string][] = [
  ["inventory-v47-FINAL.xlsx", "last edited by Ravi, 11:42 pm"],
  ["Amazon Seller Central", "login timed out"],
  ["EasyEcom portal", "sync pending since 07:00"],
  ["Vendor WhatsApp chats", "12 unread"],
  ["Gmail thread — PO-2847", "3 replies, unresolved"],
];

export default function TransformSection() {
  return (
    <section
      className="v4-sec"
      style={{ borderTop: "1px solid var(--rule)", background: "var(--bg)" }}
    >
      <div style={{ maxWidth: 720, marginBottom: 56 }}>
        <span className="eyebrow">The transformation</span>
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
          What changes on{" "}
          <em style={{ fontStyle: "italic", color: "var(--blue)" }}>day one.</em>
        </h2>
      </div>

      <div className="v4-ba-grid">
        {/* ── Before ── */}
        <div
          className="reveal"
          style={{
            background: "#fff",
            border: "1px solid var(--rule-strong)",
            borderRadius: 16,
            padding: 32,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <Chip tone="crit" size="sm">
              BEFORE
            </Chip>
            <span className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>
              Monday · 09:04 IST
            </span>
          </div>
          <h3
            style={{
              fontSize: 26,
              fontWeight: 450,
              letterSpacing: -0.5,
              margin: "0 0 20px",
              lineHeight: 1.15,
            }}
          >
            Open 5 tabs. Pray.
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: 10,
              fontSize: 14,
            }}
          >
            {BEFORE_ROWS.map(([title, sub]) => (
              <li
                key={title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 14px",
                  background: "var(--bg)",
                  border: "1px solid var(--rule)",
                  borderRadius: 8,
                }}
              >
                <span style={{ color: "var(--crit)" }}>●</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>{title}</div>
                  <div className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>
                    {sub}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div
            className="mono"
            style={{
              marginTop: 22,
              padding: "10px 14px",
              background: "#fbe0d4",
              borderRadius: 8,
              fontSize: 12,
              color: "var(--crit)",
            }}
          >
            25 min · still haven&apos;t decided what to reorder
          </div>

          {/* Hand-drawn annotation */}
          <div
            aria-hidden
            className="v4-scribble"
            style={{
              position: "absolute",
              right: -18,
              top: 58,
              transform: "rotate(6deg)",
              pointerEvents: "none",
            }}
          >
            <div
              className="script"
              style={{
                fontSize: 22,
                color: "var(--crit)",
                whiteSpace: "nowrap",
                lineHeight: 1,
                fontWeight: 600,
              }}
            >
              every
              <br />
              Monday.
            </div>
            <svg width="70" height="40" viewBox="0 0 70 40" style={{ marginTop: 2, marginLeft: -8 }}>
              <path
                d="M60 4 C 35 8, 15 20, 6 34"
                stroke="var(--crit)"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M6 34 L 14 30 M6 34 L 10 26"
                stroke="var(--crit)"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* ── Divider ── */}
        <div style={{ display: "grid", placeItems: "center", padding: "0 4px" }}>
          <div
            style={{
              background: "var(--ink)",
              color: "var(--bg)",
              padding: "10px 14px",
              borderRadius: 999,
              fontWeight: 500,
              fontSize: 13,
              whiteSpace: "nowrap",
            }}
          >
            → Reparo →
          </div>
        </div>

        {/* ── After ── */}
        <div
          className="reveal"
          style={{
            background: "var(--cream)",
            border: "1px solid var(--ink)",
            borderRadius: 16,
            padding: 32,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <Chip tone="good" size="sm">
              AFTER
            </Chip>
            <span className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>
              Monday · 09:04 IST
            </span>
          </div>
          <h3
            style={{
              fontSize: 26,
              fontWeight: 450,
              letterSpacing: -0.5,
              margin: "0 0 20px",
              lineHeight: 1.15,
            }}
          >
            Open Reparo. Approve. Done.
          </h3>
          <div
            style={{
              background: "#fff",
              border: "1px solid var(--rule)",
              borderRadius: 10,
              padding: 14,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
                flexWrap: "wrap",
              }}
            >
              <Chip tone="blue" size="sm">
                <Sparkle size={10} /> 3 ready to approve
              </Chip>
              <span
                className="mono"
                style={{ fontSize: 10.5, color: "var(--muted)", marginLeft: "auto" }}
              >
                all signals · 2 min ago
              </span>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.5, color: "var(--ink-3)" }}>
              Based on Amazon velocity, WH cover, and vendor lead times — 500 Classic Backpack, split
              across 2 vendors. Weekender split PO saves 8%. Laptop Sleeve rush.
            </div>
          </div>
          <div
            style={{
              width: "100%",
              background: "var(--ink)",
              color: "#fff",
              padding: "12px",
              borderRadius: 8,
              fontWeight: 500,
              fontSize: 14,
              textAlign: "center",
            }}
          >
            Approve all 3 →
          </div>
          <div
            className="mono"
            style={{
              marginTop: 22,
              padding: "10px 14px",
              background: "#e4f1ea",
              borderRadius: 8,
              fontSize: 12,
              color: "var(--good)",
            }}
          >
            3 min · inventory reordered · coffee still hot
          </div>

          {/* Hand-drawn annotation */}
          <div
            aria-hidden
            className="v4-scribble"
            style={{
              position: "absolute",
              left: -24,
              bottom: 14,
              transform: "rotate(-8deg)",
              pointerEvents: "none",
            }}
          >
            <svg width="80" height="46" viewBox="0 0 80 46">
              <path
                d="M8 6 C 28 10, 48 22, 70 38"
                stroke="var(--good)"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M70 38 L 60 36 M70 38 L 64 30"
                stroke="var(--good)"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
            <div
              className="script"
              style={{
                fontSize: 22,
                color: "var(--good)",
                whiteSpace: "nowrap",
                lineHeight: 1,
                marginTop: -4,
                fontWeight: 600,
              }}
            >
              wait, that&apos;s it?
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
