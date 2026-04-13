"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface NavbarProps {
  variant?: "dark" | "light";
}

export default function Navbar({ variant = "dark" }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // When variant is "light", always use the scrolled/light appearance
  const isLight = variant === "light" || scrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isLight
          ? "bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div
        className={`max-w-container mx-auto px-6 flex items-center justify-between transition-all duration-300 ${
          isLight ? "h-14" : "h-16"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div
            className={`w-7 h-7 flex items-center justify-center transition-colors duration-500 ${
              isLight ? "bg-accent" : "bg-white/10 border border-white/20"
            }`}
          >
            <span
              className={`text-xs font-bold transition-colors duration-500 ${
                isLight ? "text-white" : "text-white/90"
              }`}
            >
              R
            </span>
          </div>
          <span
            className={`text-[20px] font-semibold tracking-tighter transition-colors duration-500 ${
              isLight ? "text-gray-900" : "text-white"
            }`}
          >
            Reparo
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/product"
            className={`text-[15px] font-medium transition-colors duration-500 ${
              isLight
                ? "text-gray-500 hover:text-gray-900"
                : "text-white/60 hover:text-white"
            }`}
          >
            Product
          </Link>
          <Link
            href="/contact"
            className={`text-[15px] font-medium transition-colors duration-500 ${
              isLight
                ? "text-gray-500 hover:text-gray-900"
                : "text-white/60 hover:text-white"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className={`inline-flex items-center px-5 py-2.5 text-[15px] font-medium transition-all duration-500 hover:scale-[1.02] ${
              isLight
                ? "bg-accent text-white hover:bg-accent-hover"
                : "bg-white text-gray-900 hover:bg-white/90"
            }`}
          >
            Book a demo
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className={`md:hidden p-2 transition-colors duration-500 ${
            isLight ? "text-gray-500" : "text-white/70"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className={`md:hidden px-6 py-4 space-y-3 ${
            isLight
              ? "bg-white border-t border-gray-200"
              : "bg-hero-bg/95 backdrop-blur-md border-t border-white/10"
          }`}
        >
          <Link
            href="/product"
            className={`block text-[15px] font-medium ${
              isLight ? "text-gray-500" : "text-white/70"
            }`}
            onClick={() => setMobileOpen(false)}
          >
            Product
          </Link>
          <Link
            href="/contact"
            className={`block text-[15px] font-medium ${
              isLight ? "text-gray-500" : "text-white/70"
            }`}
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/contact"
            className={`block text-center px-5 py-2.5 text-[15px] font-medium ${
              isLight
                ? "bg-accent text-white"
                : "bg-white text-gray-900"
            }`}
            onClick={() => setMobileOpen(false)}
          >
            Book a demo
          </Link>
        </div>
      )}
    </nav>
  );
}
