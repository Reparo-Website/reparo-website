import { Arrow, Btn } from "./v4/primitives";
import CountUp from "./v4/CountUp";

/* ── Animated supply-chain diagram ────────────────────────────────── */

function DiagramNode({
  x,
  y,
  w,
  label,
  sub,
  tone,
  color = "var(--ink)",
  glow,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  sub: string;
  tone: string;
  color?: string;
  glow?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {glow && (
        <rect x="-4" y="-4" width={w + 8} height="68" rx="14" fill={tone} opacity="0.25">
          <animate attributeName="opacity" values="0.2;0.5;0.2" dur="2s" repeatCount="indefinite" />
        </rect>
      )}
      <rect x="0" y="0" width={w} height="60" rx="10" fill={tone} stroke="var(--ink)" strokeWidth="1.5" />
      <text x="16" y="26" fontSize="14" fontWeight="500" fill={color} fontFamily="var(--font-sans)">
        {label}
      </text>
      <text x="16" y="46" fontSize="11" fill={color} opacity="0.75" fontFamily="var(--font-mono)">
        {sub}
      </text>
    </g>
  );
}

function AnimatedSupplyDiagram() {
  return (
    <svg viewBox="0 0 620 560" style={{ width: "100%", height: "100%" }} aria-hidden>
      <g stroke="var(--ink)" strokeWidth="1.2" fill="none" strokeDasharray="4 4" opacity="0.35">
        <path id="hero-path1" d="M120 120 C 220 80, 320 120, 400 200" />
        <path id="hero-path2" d="M400 200 C 320 260, 220 280, 140 320" />
        <path id="hero-path3" d="M400 200 C 480 260, 500 340, 440 410" />
        <path id="hero-path4" d="M140 320 C 220 410, 360 430, 440 410" />
        <path id="hero-path5" d="M180 458 C 164 420, 160 380, 168 344" />
        <path id="hero-path6" d="M302 486 C 345 470, 366 458, 384 444" />
      </g>
      <DiagramNode x={60} y={80} w={160} label="Shopify" sub="Storefront" tone="#eeeae0" />
      <DiagramNode
        x={340}
        y={160}
        w={190}
        label="Reparo Agent"
        sub="● reasoning"
        tone="var(--blue)"
        color="#fff"
        glow
      />
      <DiagramNode x={70} y={280} w={150} label="Amazon" sub="Marketplace" tone="#d4e56c" />
      <DiagramNode x={380} y={380} w={170} label="Warehouse" sub="West · East · South" tone="#ffb68a" />
      <DiagramNode x={140} y={460} w={160} label="Vendors" sub="StyleCraft, PackPro" tone="#b8e0cc" />

      {/* Packages moving through the network */}
      <circle r="6" fill="var(--ink)">
        <animateMotion dur="4s" repeatCount="indefinite">
          <mpath href="#hero-path1" />
        </animateMotion>
      </circle>
      <circle r="5" fill="var(--blue)">
        <animateMotion dur="5s" repeatCount="indefinite" begin="1s">
          <mpath href="#hero-path3" />
        </animateMotion>
      </circle>
      <circle r="5" fill="#ffb68a">
        <animateMotion dur="4.5s" repeatCount="indefinite" begin="2s">
          <mpath href="#hero-path2" />
        </animateMotion>
      </circle>
    </svg>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────── */

const statPill: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "8px 14px",
  background: "var(--cream)",
  border: "1px solid var(--ink)",
  borderRadius: 999,
  fontSize: 13,
  fontWeight: 500,
};

export default function Hero() {
  return (
    <section className="v4-sec v4-sec--hero v4-hero">
      <div className="v4-hero-art">
        <AnimatedSupplyDiagram />
      </div>

      <div style={{ maxWidth: 720, position: "relative", zIndex: 1 }}>
        <div
          className="fade-in"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "6px 12px",
            border: "1px solid var(--rule-strong)",
            borderRadius: 999,
            marginBottom: 28,
            background: "rgba(255,255,255,0.6)",
            backdropFilter: "blur(6px)",
          }}
        >
          <span className="dot pulse" style={{ background: "var(--blue)" }} />
          <span className="mono" style={{ fontSize: 11.5, letterSpacing: 0.06 }}>
            LIVE · <CountUp to={847} duration={1500} /> SKUs · 4 channels · Reparo Agent
          </span>
        </div>

        <h1
          className="fade-in delay-1"
          style={{
            fontSize: "clamp(44px, 6.1vw, 86px)",
            lineHeight: 0.94,
            margin: 0,
            fontWeight: 440,
            letterSpacing: "-0.03em",
          }}
        >
          The supply chain
          <br />
          that{" "}
          <em style={{ fontStyle: "italic", fontWeight: 420, color: "var(--blue)" }}>
            runs itself.
          </em>
        </h1>

        <p
          className="fade-in delay-2"
          style={{
            fontSize: 19,
            lineHeight: 1.5,
            marginTop: 28,
            maxWidth: 540,
            color: "var(--ink-3)",
          }}
        >
          AI-first inventory &amp; supply planning for D2C brands and retail. Replenishes, splits POs,
          and flags stockouts — before anyone on your team notices.
        </p>

        <div
          className="fade-in delay-3"
          style={{ display: "flex", gap: 12, marginTop: 36, alignItems: "center", flexWrap: "wrap" }}
        >
          <Btn variant="ink" size="lg" icon={<Arrow size={16} />} href="/contact">
            Book a 30-min demo
          </Btn>
          <Btn variant="ghost" size="lg" href="/product">
            See how it works
          </Btn>
        </div>

        <div
          className="fade-in delay-3"
          style={{ display: "flex", gap: 10, marginTop: 32, alignItems: "center", flexWrap: "wrap" }}
        >
          <span style={statPill}>
            <b>−62%</b> stockouts{" "}
            <span style={{ opacity: 0.6, fontWeight: 400 }}>· after 6 weeks</span>
          </span>
          <span style={statPill}>
            <b>8 hrs</b> saved <span style={{ opacity: 0.6, fontWeight: 400 }}>· per team / wk</span>
          </span>
        </div>
      </div>
    </section>
  );
}
