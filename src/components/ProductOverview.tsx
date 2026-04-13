"use client";

import { useEffect } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

const features = [
  {
    id: "inventory",
    label: "Inventory Visibility",
    headline: "See all your stock. Everywhere. Right now.",
    description:
      "Stock-on-hand across every warehouse, channel, and in-transit PO \u2014 in one view. No more juggling spreadsheets and warehouse portals.",
  },
  {
    id: "replenishment",
    label: "AI Replenishment",
    headline: "Your AI agent handles reordering. You just approve.",
    description:
      "The AI analyzes inventory levels, lead times, and demand \u2014 then tells you exactly what to reorder and splits it across vendors based on MOQ, pricing, and past performance.",
  },
  {
    id: "purchase-orders",
    label: "Purchase Orders",
    headline: "POs that write themselves",
    description:
      "End-to-end PO lifecycle \u2014 create, track, and confirm delivery. Syncs with your warehouse systems automatically.",
  },
  {
    id: "smart-alerts",
    label: "Smart Alerts",
    headline: "Just tell it what to watch",
    description:
      "\u2018Alert me when any SKU drops below 3 days of cover on Amazon.\u2019 That\u2019s it. No workflow builder. No complex rules. Just describe what you need.",
  },
  {
    id: "rebalancing",
    label: "Rebalancing",
    headline: "Stop overstocking one warehouse while another runs dry",
    description:
      "AI recommendations to redistribute inventory so you\u2019re never overstocked in one city and sold out in another.",
  },
  {
    id: "vendor-management",
    label: "Vendor Management",
    headline: "Know which vendors deliver \u2014 literally",
    description:
      "Scorecards for every supplier \u2014 on-time delivery, fill rates, lead time adherence. Know who to trust with your next PO.",
  },
];

/* ── Feature Mockups ── */

function InventoryMockup() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs mb-4">
        {["All Warehouses", "West", "East", "South"].map((tab, i) => (
          <span
            key={tab}
            className={`px-3 py-1.5 font-medium ${
              i === 0
                ? "bg-accent text-white"
                : "bg-gray-100 border border-gray-200 text-gray-400"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      {[
        { name: "Classic Backpack \u2014 Black", sku: "CB-BLK-01", wh1: 342, wh2: 156, wh3: 89, status: "Healthy" },
        { name: "Weekender Tote \u2014 Tan", sku: "WT-TAN-M", wh1: 89, wh2: 203, wh3: 12, status: "Low" },
        { name: "Laptop Sleeve \u2014 Navy", sku: "LS-NVY-15", wh1: 521, wh2: 67, wh3: 234, status: "Healthy" },
        { name: "Duffle Bag \u2014 Olive", sku: "DB-OLV-L", wh1: 45, wh2: 23, wh3: 8, status: "Critical" },
      ].map((item) => (
        <div key={item.sku} className="flex items-center justify-between bg-white border border-gray-200 p-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 bg-gray-50 border border-gray-200 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-gray-900 truncate">{item.name}</div>
              <div className="text-[10px] text-gray-400 font-mono">{item.sku}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs flex-shrink-0">
            <div className="hidden sm:flex items-center gap-3">
              <span className="text-gray-400">W: <strong className="text-gray-600">{item.wh1}</strong></span>
              <span className="text-gray-400">E: <strong className="text-gray-600">{item.wh2}</strong></span>
              <span className="text-gray-400">S: <strong className="text-gray-600">{item.wh3}</strong></span>
            </div>
            <span className={`px-2.5 py-1 font-medium text-[11px] ${
              item.status === "Healthy" ? "bg-emerald-50 text-emerald-600" :
              item.status === "Low" ? "bg-amber-50 text-amber-600" :
              "bg-red-50 text-red-600"
            }`}>{item.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function ReplenishmentMockup() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          <span className="text-xs font-semibold text-accent">3 new recommendations</span>
        </div>
        <span className="text-[10px] text-gray-400">Updated 2 min ago</span>
      </div>
      {[
        { title: "Reorder Classic Backpack \u2014 Black", detail: "Current stock covers 4.2 days. Lead time: 12 days.", action: "Order 500 units", split: "StyleCraft: 300 | PackPro: 200", urgency: "high" },
        { title: "Split PO for Weekender Tote \u2014 Tan", detail: "MOQ met with 2-vendor split. Better unit price by 8%.", action: "Create split PO", split: "Vendor A: 400 | Vendor B: 250", urgency: "medium" },
        { title: "Expedite Laptop Sleeve \u2014 Navy", detail: "Only 2.1 days of cover on Amazon. Risk of stockout.", action: "Rush order 200", split: "Single vendor: FastTrack Inc.", urgency: "critical" },
      ].map((rec, i) => (
        <div key={i} className={`bg-white border p-4 ${
          rec.urgency === "critical" ? "border-l-[3px] border-l-red-500 border-gray-200" :
          rec.urgency === "high" ? "border-l-[3px] border-l-amber-500 border-gray-200" :
          "border-gray-200"
        }`}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-medium text-gray-900">{rec.title}</div>
              <div className="text-xs text-gray-500 mt-1">{rec.detail}</div>
              <div className="text-[10px] text-gray-300 mt-1.5 font-mono">{rec.split}</div>
            </div>
            <button className={`text-[11px] px-3 py-1.5 font-medium flex-shrink-0 ${
              rec.urgency === "critical" ? "bg-red-500 text-white" : "bg-accent text-white"
            }`}>{rec.action}</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function POMockup() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[
          { label: "Draft", count: 3, color: "text-gray-500", bg: "bg-gray-50" },
          { label: "Sent", count: 8, color: "text-accent", bg: "bg-accent-light" },
          { label: "In Transit", count: 5, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Delivered", count: 12, color: "text-emerald-600", bg: "bg-emerald-50" },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} p-3 text-center`}>
            <div className={`text-2xl font-bold ${s.color}`}>{s.count}</div>
            <div className="text-[10px] text-gray-400 font-medium mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
      {[
        { id: "PO-2847", vendor: "StyleCraft Co.", items: "12 SKUs", value: "$54,000", status: "In Transit", eta: "Apr 8" },
        { id: "PO-2846", vendor: "PackPro Industries", items: "5 SKUs", value: "$21,600", status: "Sent", eta: "Apr 15" },
        { id: "PO-2845", vendor: "FastTrack Inc.", items: "3 SKUs", value: "$11,400", status: "Delivered", eta: "Completed" },
      ].map((po) => (
        <div key={po.id} className="bg-white border border-gray-200 p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-50 flex items-center justify-center border border-gray-200">
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">{po.id} <span className="text-gray-400 font-normal">&middot; {po.vendor}</span></div>
              <div className="text-[10px] text-gray-300">{po.items} &middot; {po.value} &middot; ETA: {po.eta}</div>
            </div>
          </div>
          <span className={`text-[11px] px-2.5 py-1 font-medium ${
            po.status === "In Transit" ? "bg-amber-50 text-amber-600" :
            po.status === "Sent" ? "bg-accent-light text-accent" :
            "bg-emerald-50 text-emerald-600"
          }`}>{po.status}</span>
        </div>
      ))}
    </div>
  );
}

function AlertsMockup() {
  return (
    <div className="space-y-3">
      <div className="bg-white border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="text-xs font-semibold text-gray-700">Natural language rule</span>
        </div>
        <div className="bg-gray-50 p-3 border border-gray-100">
          <span className="text-sm text-gray-500">
            &ldquo;Alert me when any SKU drops below <span className="text-accent font-semibold">3 days of cover</span> on <span className="text-accent font-semibold">Amazon</span>&rdquo;
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-600 font-medium">Active</span>
          <span className="text-[10px] text-gray-400">Monitoring 2,847 SKUs across 1 channel</span>
        </div>
      </div>
      <div className="text-xs font-semibold text-gray-700 mb-1 mt-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
        Triggered alerts
      </div>
      {[
        { sku: "Laptop Sleeve \u2014 Navy", cover: "2.1 days", channel: "Amazon.in", time: "12 min ago" },
        { sku: "Duffle Bag \u2014 Olive", cover: "1.8 days", channel: "Amazon.in", time: "45 min ago" },
      ].map((alert, i) => (
        <div key={i} className="bg-white border border-l-[3px] border-l-red-500 border-gray-200 p-3.5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-gray-900">{alert.sku}</div>
              <div className="text-xs text-gray-500 mt-1">
                <span className="text-red-600 font-semibold">{alert.cover}</span> remaining &middot; {alert.channel}
              </div>
            </div>
            <span className="text-[10px] text-gray-300">{alert.time}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function RebalancingMockup() {
  return (
    <div className="space-y-3">
      <div className="bg-white border border-gray-200 p-4">
        <div className="text-xs font-semibold text-gray-700 mb-3">Recommended Transfer</div>
        <div className="flex items-center justify-between">
          <div className="text-center flex-1">
            <div className="w-12 h-12 bg-red-50 mx-auto mb-2 flex items-center justify-center">
              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div className="text-xs font-medium text-gray-600">West WH</div>
            <div className="text-lg font-bold text-red-600">892</div>
            <div className="text-[10px] text-red-500">Overstock</div>
          </div>
          <div className="flex flex-col items-center gap-1 px-6">
            <svg width="32" height="16" viewBox="0 0 32 16" fill="none" className="text-accent">
              <path d="M0 8h28M28 8l-6-6M28 8l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-xs font-bold text-accent">340 units</span>
            <span className="text-[10px] text-gray-400">Classic Backpack</span>
          </div>
          <div className="text-center flex-1">
            <div className="w-12 h-12 bg-amber-50 mx-auto mb-2 flex items-center justify-center">
              <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div className="text-xs font-medium text-gray-600">East WH</div>
            <div className="text-lg font-bold text-amber-600">124</div>
            <div className="text-[10px] text-amber-500">Low Stock</div>
          </div>
        </div>
      </div>
      <div className="bg-accent-light p-4 text-center border border-accent/20">
        <div className="text-sm font-semibold text-accent">Impact estimate</div>
        <div className="flex items-center justify-center gap-6 mt-2 text-xs">
          <div>
            <div className="font-bold text-accent text-lg">-40%</div>
            <div className="text-gray-500">Stockout risk</div>
          </div>
          <div className="w-px h-8 bg-gray-200" />
          <div>
            <div className="font-bold text-accent text-lg">+12%</div>
            <div className="text-gray-500">Fill rate (East)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VendorMockup() {
  return (
    <div className="space-y-3">
      {[
        {
          name: "StyleCraft Co.", score: 92,
          metrics: [
            { label: "On-time delivery", value: "96%", good: true },
            { label: "Fill rate", value: "94%", good: true },
            { label: "Avg lead time", value: "12 days", good: true },
          ],
        },
        {
          name: "PackPro Industries", score: 78,
          metrics: [
            { label: "On-time delivery", value: "82%", good: false },
            { label: "Fill rate", value: "88%", good: true },
            { label: "Avg lead time", value: "18 days", good: false },
          ],
        },
      ].map((v) => (
        <div key={v.name} className="bg-white border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gray-50 border border-gray-200 flex items-center justify-center">
                <span className="text-xs font-bold text-gray-400">{v.name.charAt(0)}</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{v.name}</span>
            </div>
            <div className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold ${
              v.score >= 90 ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
            }`}>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {v.score}/100
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {v.metrics.map((m) => (
              <div key={m.label} className="bg-gray-50 p-2 text-center border border-gray-100">
                <div className={`text-sm font-bold ${m.good ? "text-emerald-600" : "text-amber-600"}`}>{m.value}</div>
                <div className="text-[9px] text-gray-400 mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const mockupComponents: Record<string, React.ComponentType> = {
  inventory: InventoryMockup,
  replenishment: ReplenishmentMockup,
  "purchase-orders": POMockup,
  "smart-alerts": AlertsMockup,
  rebalancing: RebalancingMockup,
  "vendor-management": VendorMockup,
};

/* ── Main Component ── */

export default function ProductOverview() {
  useEffect(() => {
    let currentId = features[0].id;

    const onScroll = () => {
      const sections = document.querySelectorAll<HTMLElement>("[data-feature-id]");
      let found = features[0].id;
      sections.forEach((el) => {
        if (el.getBoundingClientRect().top <= 150) {
          found = el.getAttribute("data-feature-id") || found;
        }
      });
      if (found === currentId) return;
      currentId = found;
      const buttons = document.querySelectorAll<HTMLElement>("[data-toc-id]");
      buttons.forEach((btn) => {
        btn.setAttribute("data-active", String(btn.getAttribute("data-toc-id") === found));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToFeature = (id: string) => {
    const el = document.querySelector(`[data-feature-id="${id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="product" className="py-20 md:py-28 px-6 bg-white border-t border-gray-200">
      <div className="mx-auto max-w-container">
        <div className="relative md:grid md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
          {/* Left: Sticky TOC (desktop only) */}
          <div className="hidden md:block">
            <nav className="sticky top-24 pt-16 md:pt-24">
              <ul className="space-y-2 pl-4">
                {features.map((f, i) => (
                  <li key={f.id}>
                    <button
                      data-toc-id={f.id}
                      data-active={i === 0 ? "true" : "false"}
                      onClick={() => scrollToFeature(f.id)}
                      className="toc-btn"
                    >
                      {f.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Right: Heading + scrollable feature panels */}
          <div className="md:border-l md:border-gray-200 md:pl-12 lg:pl-16">
            <AnimateOnScroll>
              <div className="mb-16 md:mb-20 max-w-2xl">
                <h2 className="text-3xl md:text-[40px] md:leading-[48px] font-bold tracking-tighter text-gray-900">
                  Purpose-built for Supply Chain
                </h2>
                <p className="mt-4 text-lg text-gray-500 leading-relaxed">
                  Everything your supply chain needs. Nothing it doesn&apos;t.
                </p>
              </div>
            </AnimateOnScroll>

            {features.map((f, i) => {
              const Mockup = mockupComponents[f.id];
              return (
                <div
                  key={f.id}
                  data-feature-id={f.id}
                  className={`scroll-mt-24 ${i > 0 ? "mt-20 md:mt-28 pt-20 md:pt-28 border-t border-gray-200" : ""}`}
                >
                  <span className="md:hidden inline-flex px-2.5 py-1 text-xs font-semibold text-accent bg-accent-light uppercase tracking-wider mb-4">
                    {f.label}
                  </span>

                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
                    {f.headline}
                  </h3>
                  <p className="mt-3 text-gray-500 leading-relaxed max-w-lg">
                    {f.description}
                  </p>

                  <div className="mt-8 border border-gray-200 bg-gray-50 p-5 md:p-6">
                    <Mockup />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
