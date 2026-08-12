import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/v4/ScrollReveal";
import { Arrow, Btn } from "@/components/v4/primitives";
import {
  MockAlerts,
  MockChannels,
  MockInventory,
  MockMissionControl,
  MockProcurement,
  MockRebalancing,
  MockReplenishment,
  MockSupplier,
} from "@/components/product/mockups";

export const metadata: Metadata = {
  title: "Product — Reparo",
  description:
    "Mission control, inventory intelligence, AI replenishment, procurement automation, supplier performance, and more — one platform for your entire supply chain.",
};

/* ── Feature data ──────────────────────────────────────────────────── */

type Feature = {
  eyebrow: string;
  headline: ReactNode;
  description: string;
  capabilities: string[];
  mockup: ReactNode;
};

const FEATURES: Feature[] = [
  {
    eyebrow: "01 · Mission Control",
    headline: (
      <>
        Your supply chain <em>at a glance.</em>
      </>
    ),
    description:
      "A real-time command center that surfaces what matters most. Live KPIs — days on hand, daily run rate, in-transit stock, open orders — alongside AI-powered spotlight cards that flag stockout risks, inventory pile-ups, and vendors falling behind.",
    capabilities: [
      "Live KPI strip with blended days on hand and trend indicators",
      "AI spotlight cards: stockout risks, pile-ups, lead time breaches",
      "Watchlist of pending actions across your entire operation",
    ],
    mockup: <MockMissionControl />,
  },
  {
    eyebrow: "02 · Inventory Intelligence",
    headline: (
      <>
        Every unit, every warehouse, <em>every channel.</em>
      </>
    ),
    description:
      "Warehouse-level stock positions with in-transit visibility tied to purchase orders. Forward-looking projections show opening stock, expected consumption, and days-on-hand per period — so you see gaps before they become stockouts.",
    capabilities: [
      "Per-warehouse and per-channel stock breakdown",
      "In-transit inventory linked to specific POs and arrival dates",
      "Forward projections with safety-stock flagging per period",
    ],
    mockup: <MockInventory />,
  },
  {
    eyebrow: "03 · AI Replenishment",
    headline: (
      <>
        Tell the AI what you need. <em>It builds the plan.</em>
      </>
    ),
    description:
      "Describe your replenishment needs in plain English — channels, coverage thresholds, velocity assumptions — and Reparo's AI agent generates a SKU-level plan with quantities, vendor splits, and cost optimizations. No spreadsheets, no guesswork.",
    capabilities: [
      "Chat-based interface: describe needs, get a replenishment plan",
      "AI-driven vendor allocation by MOQ, pricing, and lead time",
      "One-click conversion to purchase orders",
    ],
    mockup: <MockReplenishment />,
  },
  {
    eyebrow: "04 · Procurement",
    headline: (
      <>
        From vendor allocation to GRN, <em>fully automated.</em>
      </>
    ),
    description:
      "The AI allocates quantities across vendors based on capacity, cost, and quality — then generates purchase orders you can track end-to-end. Creation, approval, shipment tracking, and goods received — all in one workflow.",
    capabilities: [
      "AI vendor allocation optimizing for cost, capacity, and lead time",
      "End-to-end PO lifecycle: Created → Shipped → GRN Confirmed",
      "Automatic status tracking synced with warehouse systems",
    ],
    mockup: <MockProcurement />,
  },
  {
    eyebrow: "05 · Supplier Performance",
    headline: (
      <>
        Hold every supplier <em>accountable.</em>
      </>
    ),
    description:
      "Four-milestone breach detection tracks every PO from readiness to receipt. Scorecards surface on-time delivery rates, fill rates, and lead time variance per vendor — so you know exactly who's reliable and who's not.",
    capabilities: [
      "4-milestone tracking: readiness, departure, arrival, receipt",
      "Breach severity classification: minor, moderate, critical",
      "Vendor scorecards with on-time delivery % and fill rates",
    ],
    mockup: <MockSupplier />,
  },
  {
    eyebrow: "06 · Rebalancing",
    headline: (
      <>
        Overstocked here, sold out there? <em>Fixed.</em>
      </>
    ),
    description:
      "Warehouse health scoring identifies surplus and deficit locations. The rebalance engine generates transfer recommendations weighted by deficit urgency, cost efficiency, and speed — complete with STN generation and approval workflows.",
    capabilities: [
      "Per-warehouse health scoring: surplus, deficit, or OK",
      "Configurable scoring: urgency (50%), cost (30%), speed (20%)",
      "Transfer order generation with full plan lifecycle tracking",
    ],
    mockup: <MockRebalancing />,
  },
  {
    eyebrow: "07 · Channel Distribution",
    headline: (
      <>
        Distribute across channels <em>and more.</em>
      </>
    ),
    description:
      "Plan and execute stock transfers from your warehouses to quick-commerce and marketplace channels. Per-channel health views show current days-on-hand vs. target, so you know exactly where to push inventory.",
    capabilities: [
      "Channel-level inventory health with target DoH tracking",
      "Distribution plans with warehouse-to-channel path configuration",
      "Transfer tracking: pending → in-transit → received",
    ],
    mockup: <MockChannels />,
  },
  {
    eyebrow: "08 · Smart Alerts",
    headline: (
      <>
        Set alerts in <em>plain English.</em>
      </>
    ),
    description:
      "Describe what matters in natural language and Reparo's AI builds the alert. Automated evaluation runs on your schedule — daily, weekly, or custom — with notifications pushed to Slack, email, or Discord when conditions are met.",
    capabilities: [
      "Conversational alert builder — no rules engine, no workflow builder",
      "Configurable evaluation frequency with automated scheduling",
      "Multi-channel notifications: Slack, email, and Discord",
    ],
    mockup: <MockAlerts />,
  },
];

const INTEGRATIONS = [
  "Shopify",
  "Amazon",
  "EasyEcom",
  "Unicommerce",
  "Blinkit",
  "Instamart",
  "Zepto",
  "Google Sheets",
  "WanderSoft POS",
];

/* ── Feature section ───────────────────────────────────────────────── */

function FeatureSection({ feature, index }: { feature: Feature; index: number }) {
  const flipped = index % 2 === 1;

  return (
    <section
      id={index === 0 ? "features" : undefined}
      className="v4-sec"
      style={{
        borderTop: "1px solid var(--rule)",
        background: flipped ? "var(--cream)" : "var(--bg)",
        scrollMarginTop: 72,
      }}
    >
      <div className={`v4-g2-80${flipped ? " v4-flip" : ""}`} style={{ alignItems: "center" }}>
        <div>
          <span className="eyebrow">{feature.eyebrow}</span>
          <h2
            className="reveal"
            style={{
              fontSize: "clamp(29px, 3.1vw, 44px)",
              fontWeight: 440,
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              margin: "18px 0 18px",
            }}
          >
            {feature.headline}
          </h2>
          <p
            style={{
              fontSize: 16.5,
              lineHeight: 1.55,
              color: "var(--ink-3)",
              margin: 0,
              maxWidth: 500,
            }}
          >
            {feature.description}
          </p>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "26px 0 0",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {feature.capabilities.map((cap) => (
              <li
                key={cap}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  fontSize: 14.5,
                  lineHeight: 1.5,
                }}
              >
                <span style={{ color: "var(--blue)", marginTop: 2 }}>→</span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">{feature.mockup}</div>
      </div>
    </section>
  );
}

/* ── Page ──────────────────────────────────────────────────────────── */

export default function ProductPage() {
  return (
    <div className="v4">
      <ScrollReveal />
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="v4-sec v4-sec--hero" style={{ textAlign: "center" }}>
          <div
            className="fade-in"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "6px 14px",
              border: "1px solid var(--rule-strong)",
              borderRadius: 999,
              marginBottom: 30,
            }}
          >
            <span className="dot pulse" style={{ background: "var(--blue)" }} />
            <span className="mono" style={{ fontSize: 11.5, letterSpacing: 0.06 }}>
              8 modules · one platform · one agent
            </span>
          </div>

          <h1
            className="fade-in delay-1"
            style={{
              fontSize: "clamp(40px, 5.6vw, 80px)",
              lineHeight: 0.96,
              fontWeight: 440,
              letterSpacing: "-0.03em",
              margin: 0,
              maxWidth: 1000,
              marginInline: "auto",
            }}
          >
            Engineered for your{" "}
            <em style={{ fontStyle: "italic", fontWeight: 420, color: "var(--blue)" }}>
              supply chain.
            </em>
          </h1>

          <p
            className="fade-in delay-2"
            style={{
              fontSize: 19,
              lineHeight: 1.5,
              marginTop: 28,
              maxWidth: 620,
              marginInline: "auto",
              color: "var(--ink-3)",
            }}
          >
            From inventory tracking to purchase orders — Reparo replaces the tools and
            spreadsheets you&apos;re duct-taping together.
          </p>

          <div
            className="fade-in delay-3"
            style={{
              display: "flex",
              gap: 12,
              marginTop: 36,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Btn variant="ink" size="lg" icon={<Arrow size={16} />} href="/contact">
              Book a 30-min demo
            </Btn>
            <Btn variant="ghost" size="lg" href="#features">
              Explore features
            </Btn>
          </div>
        </section>

        {/* ── Feature sections ── */}
        {FEATURES.map((feature, i) => (
          <FeatureSection key={feature.eyebrow} feature={feature} index={i} />
        ))}

        {/* ── Integrations ── */}
        <section
          className="v4-sec"
          style={{ borderTop: "1px solid var(--rule)", textAlign: "center" }}
        >
          <span className="eyebrow">Integrations</span>
          <h2
            className="reveal"
            style={{
              fontSize: "clamp(28px, 2.9vw, 40px)",
              fontWeight: 440,
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              margin: "18px 0 14px",
            }}
          >
            Works with the tools <em style={{ fontStyle: "italic", color: "var(--blue)" }}>you
            already use.</em>
          </h2>
          <p
            style={{
              fontSize: 15.5,
              color: "var(--ink-3)",
              lineHeight: 1.55,
              maxWidth: 540,
              margin: "0 auto 40px",
            }}
          >
            Deep integrations with India&apos;s leading quick-commerce platforms,
            marketplaces, and warehouse management systems.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "center",
              maxWidth: 1080,
              margin: "0 auto",
            }}
          >
            {INTEGRATIONS.map((name) => (
              <div
                key={name}
                className="tile"
                style={{
                  background: "#fff",
                  border: "1px solid var(--rule-strong)",
                  borderRadius: 10,
                  padding: "16px 20px",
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
                  {name[0]}
                </span>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA band ── */}
        <section
          className="v4-sec v4-sec--trust"
          style={{ background: "var(--ink)", color: "var(--bg)" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 28,
              flexWrap: "wrap",
              maxWidth: 1320,
              margin: "0 auto",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(26px, 2.6vw, 36px)",
                fontWeight: 440,
                letterSpacing: -0.7,
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              Run your supply chain{" "}
              <em style={{ fontStyle: "italic", color: "var(--blue)" }}>on AI.</em>
            </h2>
            <Btn variant="cream" size="lg" icon={<Arrow size={16} />} href="/contact">
              Book a demo
            </Btn>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
