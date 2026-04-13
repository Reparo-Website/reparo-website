"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

const companySizes = [
  "1–10 employees",
  "11–50 employees",
  "51–200 employees",
  "201–500 employees",
  "500+ employees",
];

const revenueRanges = [
  "Under ₹1 Cr",
  "₹1 Cr – ₹10 Cr",
  "₹10 Cr – ₹50 Cr",
  "₹50 Cr – ₹200 Cr",
  "₹200 Cr+",
];

const benefits = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    text: "Personalized walkthrough of the platform",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    text: "See how it works with your specific channels and tools",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
    text: "Talk to our team about your supply chain challenges",
  },
];

const metrics = [
  { value: "20%", label: "Reduction in stockout rate" },
  { value: "8 hrs/wk", label: "Saved on manual work" },
  { value: "95%+", label: "Fill rate improvement" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(
        `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`,
        {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        }
      );

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again or email us directly.");
      }
    } catch {
      setError("Network error. Please try again or email us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* ── Left: Form ── */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 md:px-12 lg:px-16 xl:px-24">
        <div className="max-w-[520px] w-full mx-auto lg:mx-0">
          {/* Logo / Home link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-12"
          >
            <div className="w-7 h-7 bg-accent flex items-center justify-center">
              <span className="text-xs font-bold text-white">R</span>
            </div>
            <span className="text-[20px] font-semibold tracking-tighter text-gray-900">
              Reparo
            </span>
          </Link>

          {submitted ? (
            /* ── Thank You State ── */
            <div className="animate-fade-in">
              <div className="w-14 h-14 bg-accent-light flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
                Thank you!
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-3">
                We&apos;ve received your request. Our team will reach out within
                24 hours to schedule your demo.
              </p>
              <p className="text-sm text-gray-400 mb-8">
                In the meantime, feel free to explore the platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-6 py-3 bg-accent text-white text-[15px] font-medium hover:bg-accent-hover transition-all hover:scale-[1.02]"
                >
                  Back to Home
                </Link>
                <Link
                  href="/product"
                  className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-gray-700 text-[15px] font-medium hover:bg-gray-50 transition-all"
                >
                  Explore Product
                </Link>
              </div>
            </div>
          ) : (
            /* ── Form State ── */
            <>
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-3">
                See Reparo in action
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-10">
                Book a 30-minute demo and see how Reparo can automate your
                supply chain.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      First name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      placeholder="Jane"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Last name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      placeholder="Doe"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Work email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                {/* Company */}
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    placeholder="Acme Inc."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                {/* Dropdowns row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="companySize"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Company size
                    </label>
                    <select
                      id="companySize"
                      name="companySize"
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_12px_center] bg-no-repeat"
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      {companySizes.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="revenue"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Annual revenue
                    </label>
                    <select
                      id="revenue"
                      name="revenue"
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_12px_center] bg-no-repeat"
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      {revenueRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Message{" "}
                    <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Tell us about your supply chain challenges..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                  />
                </div>

                {/* Privacy consent */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 w-4 h-4 border-gray-300 text-accent focus:ring-accent rounded-sm"
                  />
                  <span className="text-sm text-gray-500 leading-relaxed">
                    I agree to Reparo&apos;s{" "}
                    <Link
                      href="/privacy"
                      className="text-accent hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3.5 bg-accent text-white text-[15px] font-medium hover:bg-accent-hover transition-all hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    "Book my demo"
                  )}
                </button>

                {error && (
                  <p className="text-sm text-danger mt-3">
                    {error}{" "}
                    <a
                      href="mailto:aryendra@reparo.co.in"
                      className="text-accent hover:underline"
                    >
                      aryendra@reparo.co.in
                    </a>
                  </p>
                )}
              </form>
            </>
          )}
        </div>
      </div>

      {/* ── Right: Value Prop Panel ── */}
      <div className="hidden lg:flex lg:w-[480px] xl:w-[540px] bg-gray-950 text-white flex-col justify-center px-12 xl:px-16 py-16 relative overflow-hidden">
        {/* Subtle background pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Accent glow */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white/70 bg-white/[0.06] border border-white/[0.1] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-muted animate-pulse" />
            30-minute demo
          </span>

          <h2 className="text-2xl xl:text-3xl font-semibold tracking-tight leading-snug mb-6">
            Replace spreadsheet chaos with AI-powered clarity
          </h2>

          <p className="text-white/50 leading-relaxed mb-10">
            See how Reparo gives CPG brands real-time inventory visibility,
            AI-driven replenishment, and automated purchase orders — across
            every warehouse and channel.
          </p>

          {/* Benefits */}
          <div className="space-y-5 mb-12">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-accent-muted">
                  {b.icon}
                </div>
                <p className="text-[15px] text-white/70 leading-relaxed pt-2">
                  {b.text}
                </p>
              </div>
            ))}
          </div>

          {/* Metrics */}
          <div className="border-t border-white/10 pt-8">
            <div className="grid grid-cols-3 gap-6">
              {metrics.map((m, i) => (
                <div key={i}>
                  <div className="text-2xl font-semibold text-white tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-xs text-white/40 mt-1 leading-relaxed">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile: Value Props (shown below form on small screens) ── */}
      <div className="lg:hidden bg-gray-950 text-white px-6 py-12">
        <div className="max-w-[520px] mx-auto">
          <h2 className="text-xl font-semibold tracking-tight mb-4">
            What to expect
          </h2>
          <div className="space-y-4 mb-8">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 flex-shrink-0 bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-accent-muted">
                  {b.icon}
                </div>
                <p className="text-sm text-white/60 leading-relaxed pt-1.5">
                  {b.text}
                </p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {metrics.map((m, i) => (
              <div key={i}>
                <div className="text-xl font-semibold text-white">{m.value}</div>
                <div className="text-xs text-white/40 mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
