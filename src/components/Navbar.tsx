"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow, Btn } from "./v4/primitives";
import { ReparoLogo } from "./v4/ReparoMark";

const LINKS = [
  { label: "Product", href: "/product" },
  { label: "Customers", href: "/#customers" },
  { label: "Pricing", href: "/contact" },
  { label: "Company", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="v4 v4-nav">
        <Link href="/" aria-label="Reparo home">
          <ReparoLogo size={18} />
        </Link>

        <div className="v4-nav-links">
          {LINKS.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="v4-nav-actions">
          <Btn size="sm" variant="primary" icon={<Arrow />} href="/contact">
            Book a demo
          </Btn>
        </div>

        <button
          className="v4-nav-burger"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M3.5 8h17M3.5 16h17" />
            )}
          </svg>
        </button>
      </nav>

      <div className={`v4 v4-nav-mobile${open ? " is-open" : ""}`}>
        {LINKS.map((l) => (
          <Link key={l.label} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <div style={{ marginTop: 12 }}>
          <Btn size="md" variant="primary" icon={<Arrow />} href="/contact">
            Book a demo
          </Btn>
        </div>
      </div>
    </>
  );
}
