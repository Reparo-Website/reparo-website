import Link from "next/link";
import { Arrow, Btn } from "./v4/primitives";
import { ReparoLogo } from "./v4/ReparoMark";

type FooterItem = { label: string; href?: string; external?: boolean };

const COLUMNS: { title: string; items: FooterItem[] }[] = [
  {
    title: "Product",
    items: [
      { label: "Inventory Visibility", href: "/product" },
      { label: "AI Replenishment", href: "/product" },
      { label: "POs", href: "/product" },
      { label: "Smart Alerts", href: "/product" },
      { label: "Rebalancing", href: "/product" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/contact" },
      { label: "Blog" },
      { label: "Customers", href: "/#customers" },
      { label: "Careers" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Docs" },
      { label: "Changelog" },
      { label: "Security" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "hello@reparo.co.in", href: "mailto:hello@reparo.co.in", external: true },
      { label: "LinkedIn" },
      { label: "Twitter / X" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="v4 v4-footer"
      style={{ background: "var(--cream)", color: "var(--ink)" }}
    >
      <div className="v4-footer-grid">
        <div>
          <Link href="/" aria-label="Reparo home">
            <ReparoLogo size={22} />
          </Link>
          <p style={{ maxWidth: 280, marginTop: 20, fontSize: 14, lineHeight: 1.55, opacity: 0.7 }}>
            AI-powered supply chain for D2C and retail brands.
          </p>
          <div style={{ marginTop: 24 }}>
            <Btn variant="ink" size="md" icon={<Arrow />} href="/contact">
              Book a 30-min demo
            </Btn>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <div
              className="mono"
              style={{
                fontSize: 12,
                letterSpacing: 0.08,
                textTransform: "uppercase",
                opacity: 0.55,
                marginBottom: 16,
              }}
            >
              {col.title}
            </div>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {col.items.map((item) => (
                <li key={item.label} style={{ fontSize: 14, opacity: 0.8 }}>
                  {item.href ? (
                    item.external ? (
                      <a href={item.href}>{item.label}</a>
                    ) : (
                      <Link href={item.href}>{item.label}</Link>
                    )
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="v4-footer-bottom">
        <span>© {new Date().getFullYear()} Reparo. Built in Bengaluru.</span>
        <span className="mono" style={{ display: "flex", gap: 16 }}>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </span>
      </div>
    </footer>
  );
}
