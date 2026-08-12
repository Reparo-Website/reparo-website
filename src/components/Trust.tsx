// Currently unmounted — removed from the homepage until the compliance claims are
// real. When re-adding, renumber the eyebrows: Trust becomes 04 and Integrations 05.

const BADGES: [string, string][] = [
  ["SOC 2", "Type II"],
  ["GDPR", "Compliant"],
  ["RBAC", "Roles + SSO"],
  ["Audit logs", "Every action"],
  ["Encryption", "AES-256 at rest"],
  ["Data residency", "India + EU + US"],
  ["Uptime", "99.95% SLA"],
  ["Backups", "Point-in-time"],
];

export default function Trust() {
  return (
    <section
      className="v4-sec v4-sec--trust"
      style={{ borderTop: "1px solid var(--rule)", background: "var(--cream)" }}
    >
      <div className="v4-trust-grid">
        <div>
          <span className="eyebrow">04 · Trust</span>
          <h2
            className="reveal"
            style={{
              fontSize: "clamp(28px, 2.9vw, 40px)",
              fontWeight: 440,
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              margin: "16px 0 12px",
            }}
          >
            Built for the <em style={{ fontStyle: "italic", color: "var(--blue)" }}>serious</em> stuff.
          </h2>
          <p style={{ fontSize: 15, color: "var(--ink-3)", lineHeight: 1.5, margin: 0 }}>
            Enterprise-grade security, role-based access, and full audit trails — so ops can move fast
            without anyone in legal or IT raising an eyebrow.
          </p>
        </div>
        <div className="v4-g4-10">
          {BADGES.map(([title, sub]) => (
            <div
              key={title}
              style={{
                background: "#fff",
                border: "1px solid var(--rule-strong)",
                borderRadius: 12,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 500, letterSpacing: -0.2 }}>{title}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
                {sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
