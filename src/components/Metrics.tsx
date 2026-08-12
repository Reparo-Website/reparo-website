import CountUp from "./v4/CountUp";

const SIDE_STATS: [string, string][] = [
  ["8 hrs", "saved per team / week"],
  ["+14%", "fill rate improvement"],
  ["+22%", "on-time PO rate"],
];

/** The signature moment — one full-bleed blue band carrying the headline number. */
export default function Metrics() {
  return (
    <section
      className="v4-sec v4-sec--band"
      style={{
        background: "var(--blue)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid var(--ink)",
        borderBottom: "1px solid var(--ink)",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="v4-band-grid" style={{ position: "relative" }}>
        <div>
          <div
            className="mono reveal"
            style={{
              fontSize: 12,
              letterSpacing: 0.1,
              textTransform: "uppercase",
              opacity: 0.8,
              marginBottom: 24,
            }}
          >
            After 6 weeks on Reparo
          </div>
          <div
            className="reveal"
            style={{
              fontSize: "clamp(96px, 15vw, 220px)",
              fontWeight: 420,
              letterSpacing: "-0.037em",
              lineHeight: 0.9,
              margin: 0,
            }}
          >
            −<CountUp to={62} duration={1400} />
            <span style={{ fontSize: "0.545em" }}>%</span>
          </div>
          <div
            className="reveal"
            style={{
              fontSize: "clamp(20px, 1.9vw, 26px)",
              fontWeight: 430,
              letterSpacing: -0.4,
              marginTop: 20,
              lineHeight: 1.2,
              maxWidth: 560,
            }}
          >
            stockouts on Amazon{" "}
            <em style={{ fontStyle: "italic", opacity: 0.85 }}>— basically gone.</em>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {SIDE_STATS.map(([value, label]) => (
            <div
              key={label}
              className="reveal"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 160px) 1fr",
                gap: 24,
                alignItems: "baseline",
                paddingBottom: 20,
                borderBottom: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(38px, 3.9vw, 54px)",
                  fontWeight: 460,
                  letterSpacing: -1.4,
                  lineHeight: 1,
                }}
              >
                {value}
              </div>
              <div style={{ fontSize: 15, opacity: 0.85, lineHeight: 1.4 }}>{label}</div>
            </div>
          ))}
          <div
            className="mono reveal"
            style={{ fontSize: 11.5, opacity: 0.7, marginTop: 4, letterSpacing: 0.06 }}
          >
            avg. across first 6 weeks · D2C + retail
          </div>
        </div>
      </div>
    </section>
  );
}
