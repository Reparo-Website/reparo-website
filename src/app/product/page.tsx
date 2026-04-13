import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Product — Reparo",
  description:
    "Mission control, inventory intelligence, AI replenishment, procurement automation, supplier performance, and more — one platform for your entire supply chain.",
};

/* ── Checkmark icon ── */

function Check() {
  return (
    <svg
      className="w-4 h-4 text-accent flex-shrink-0 mt-0.5"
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
  );
}

/* ── Browser Chrome wrapper ── */

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-50 border-b border-gray-200">
        <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
        <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
        <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
        <div className="ml-3 h-4 w-32 bg-gray-200 rounded-sm" />
      </div>
      {children}
    </div>
  );
}

/* ── Placeholder Mockups ── */

function MockupMissionControl() {
  return (
    <BrowserFrame>
      <div className="p-4 space-y-4">
        {/* KPI Strip */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: "Days on Hand", value: "18", color: "bg-accent/10", trend: "+2" },
            { label: "Daily Run Rate", value: "1.2K", color: "bg-green-50", trend: "+8%" },
            { label: "In-Transit", value: "340", color: "bg-blue-50", trend: "" },
            { label: "Open Orders", value: "27", color: "bg-amber-50", trend: "" },
          ].map((kpi) => (
            <div key={kpi.label} className={`${kpi.color} rounded-md p-2.5`}>
              <div className="h-2 w-12 bg-gray-200 rounded-sm mb-2" />
              <div className="text-sm font-semibold text-gray-800">{kpi.value}</div>
              {kpi.trend && (
                <span className="text-[10px] text-green-600 font-medium">{kpi.trend}</span>
              )}
            </div>
          ))}
        </div>
        {/* AI Spotlight */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-3.5 h-3.5 bg-accent/20 rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-accent/50 rounded-full" />
            </div>
            <div className="h-2.5 w-20 bg-gray-200 rounded-sm" />
          </div>
          {[
            { title: "3 SKUs at stockout risk", color: "border-l-red-400 bg-red-50/50" },
            { title: "Inventory pile-up: 5 SKUs", color: "border-l-amber-400 bg-amber-50/50" },
            { title: "2 vendors behind on lead time", color: "border-l-orange-400 bg-orange-50/50" },
          ].map((card) => (
            <div
              key={card.title}
              className={`border-l-2 ${card.color} rounded-r-md p-2.5 flex items-center justify-between`}
            >
              <div className="space-y-1">
                <div className="h-2.5 w-32 bg-gray-200 rounded-sm" />
                <div className="h-2 w-20 bg-gray-100 rounded-sm" />
              </div>
              <div className="h-5 w-12 bg-white border border-gray-200 rounded-sm" />
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

function MockupInventory() {
  return (
    <BrowserFrame>
      <div className="p-4 space-y-3">
        {/* Tabs */}
        <div className="flex items-center gap-4 border-b border-gray-100 pb-2">
          <div className="h-3 w-16 bg-accent/20 rounded-sm" />
          <div className="h-3 w-16 bg-gray-100 rounded-sm" />
        </div>
        {/* Header */}
        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium">
          <div className="w-24">SKU</div>
          <div className="w-14">Total</div>
          <div className="w-14">WH-1</div>
          <div className="w-14">WH-2</div>
          <div className="w-16">In-Transit</div>
          <div className="w-14">DoH</div>
        </div>
        {/* Data rows */}
        {[
          { total: 850, wh1: 420, wh2: 310, transit: 120, doh: 24, status: "bg-green-100" },
          { total: 120, wh1: 45, wh2: 30, transit: 45, doh: 5, status: "bg-red-100" },
          { total: 540, wh1: 280, wh2: 200, transit: 60, doh: 18, status: "bg-green-100" },
          { total: 95, wh1: 50, wh2: 25, transit: 20, doh: 3, status: "bg-red-100" },
          { total: 380, wh1: 190, wh2: 140, transit: 50, doh: 14, status: "bg-amber-100" },
        ].map((row, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-3 w-24 bg-gray-200 rounded-sm" />
            <div className="h-3 w-14 bg-gray-100 rounded-sm" />
            <div
              className="h-3 w-14 rounded-sm"
              style={{ backgroundColor: `rgba(124, 58, 237, ${(row.wh1 / 850) * 0.2})` }}
            />
            <div
              className="h-3 w-14 rounded-sm"
              style={{ backgroundColor: `rgba(124, 58, 237, ${(row.wh2 / 850) * 0.2})` }}
            />
            <div className="h-3 w-16 bg-blue-50 rounded-sm" />
            <div className={`h-5 w-14 ${row.status} rounded-sm flex items-center justify-center`}>
              <span className="text-[9px] font-medium text-gray-600">{row.doh}d</span>
            </div>
          </div>
        ))}
      </div>
    </BrowserFrame>
  );
}

function MockupReplenishment() {
  return (
    <BrowserFrame>
      <div className="p-4 space-y-3">
        {/* Chat messages */}
        <div className="flex justify-end">
          <div className="bg-accent/10 border border-accent/15 rounded-lg px-3 py-2 max-w-[75%]">
            <p className="text-[10px] text-gray-600">
              Show me SKUs below 7 days of cover on Amazon and Blinkit
            </p>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 max-w-[85%] space-y-2">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-accent/20 rounded-full" />
              <span className="text-[9px] font-medium text-gray-400">Reparo AI</span>
            </div>
            <p className="text-[10px] text-gray-500">Found 6 SKUs below threshold. Generating replenishment plan...</p>
          </div>
        </div>
        {/* AI output cards */}
        <div className="border border-gray-100 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-gray-700">Replenishment Plan</span>
            <div className="h-4 w-16 bg-accent/10 rounded-sm flex items-center justify-center">
              <span className="text-[8px] font-medium text-accent">6 SKUs</span>
            </div>
          </div>
          {[
            { sku: "CB-BLK-01", qty: "500 units", vendor: "StyleCraft" },
            { sku: "DB-OLV-L", qty: "300 units", vendor: "PackPro" },
            { sku: "WT-TAN-M", qty: "200 units", vendor: "FastTrack" },
          ].map((item) => (
            <div key={item.sku} className="flex items-center justify-between py-1 border-t border-gray-50">
              <span className="text-[9px] font-mono text-gray-500">{item.sku}</span>
              <span className="text-[9px] text-gray-400">{item.qty}</span>
              <span className="text-[9px] text-accent/60">{item.vendor}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="h-7 flex-1 bg-accent/10 rounded-md flex items-center justify-center">
            <span className="text-[9px] font-medium text-accent/70">Create POs</span>
          </div>
          <div className="h-7 flex-1 bg-gray-100 rounded-md flex items-center justify-center">
            <span className="text-[9px] text-gray-400">Modify Plan</span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function MockupProcurement() {
  return (
    <BrowserFrame>
      <div className="p-4 space-y-4">
        {/* Vendor allocation summary */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-gray-700">Vendor Allocation</span>
            <div className="h-4 w-20 bg-green-50 border border-green-200 rounded-sm flex items-center justify-center">
              <span className="text-[8px] font-medium text-green-600">3 vendors</span>
            </div>
          </div>
          {[
            { name: "StyleCraft Co.", units: "700", pct: 56, cost: "-12%" },
            { name: "PackPro Ind.", units: "350", pct: 28, cost: "-8%" },
            { name: "FastTrack Inc.", units: "200", pct: 16, cost: "-5%" },
          ].map((v) => (
            <div key={v.name} className="border border-gray-100 rounded-md p-2.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-600">{v.name}</span>
                <span className="text-[9px] text-green-600 font-medium">{v.cost}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-accent/25 rounded-full" style={{ width: `${v.pct}%` }} />
              </div>
              <span className="text-[9px] text-gray-400">{v.units} units</span>
            </div>
          ))}
        </div>
        {/* PO status timeline */}
        <div className="border-t border-gray-100 pt-3">
          <div className="flex items-center gap-2 mb-2">
            {["Created", "Sent", "Shipped", "GRN"].map((step, i) => (
              <div key={step} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${i < 2 ? "bg-accent/40" : "bg-gray-200"}`} />
                <span className="text-[8px] text-gray-400">{step}</span>
                {i < 3 && <div className={`w-4 h-px ${i < 1 ? "bg-accent/30" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function MockupSupplier() {
  return (
    <BrowserFrame>
      <div className="p-4 space-y-3">
        {/* Metrics strip */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-green-50 rounded-md p-2 text-center">
            <div className="text-xs font-semibold text-gray-800">92%</div>
            <div className="text-[8px] text-gray-400">On-Time</div>
          </div>
          <div className="bg-blue-50 rounded-md p-2 text-center">
            <div className="text-xs font-semibold text-gray-800">88%</div>
            <div className="text-[8px] text-gray-400">Fill Rate</div>
          </div>
          <div className="bg-amber-50 rounded-md p-2 text-center">
            <div className="text-xs font-semibold text-gray-800">4.2d</div>
            <div className="text-[8px] text-gray-400">Avg Delay</div>
          </div>
        </div>
        {/* Breach tracking */}
        <div className="space-y-2">
          <span className="text-[10px] font-medium text-gray-700">Milestone Tracking</span>
          {[
            { milestone: "Readiness", status: "On Time", color: "bg-green-100 text-green-700" },
            { milestone: "Departure", status: "2d Late", color: "bg-amber-100 text-amber-700" },
            { milestone: "Arrival", status: "On Time", color: "bg-green-100 text-green-700" },
            { milestone: "Receipt", status: "Pending", color: "bg-gray-100 text-gray-500" },
          ].map((m) => (
            <div key={m.milestone} className="flex items-center justify-between py-1.5 border-b border-gray-50">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-accent/30" />
                <span className="text-[10px] text-gray-600">{m.milestone}</span>
              </div>
              <div className={`px-2 py-0.5 rounded-sm ${m.color}`}>
                <span className="text-[8px] font-medium">{m.status}</span>
              </div>
            </div>
          ))}
        </div>
        {/* Vendor score */}
        <div className="border border-gray-100 rounded-md p-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-100 rounded-sm" />
            <div className="h-2.5 w-20 bg-gray-200 rounded-sm" />
          </div>
          <div className="h-5 px-2 bg-accent/10 rounded-sm flex items-center">
            <span className="text-[10px] font-medium text-accent/70">87%</span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function MockupRebalancing() {
  return (
    <BrowserFrame>
      <div className="p-4">
        {/* Warehouse health */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { name: "WH-Mumbai", doh: 28, target: 18, status: "Surplus", color: "border-amber-300 bg-amber-50" },
            { name: "WH-Delhi", doh: 6, target: 18, status: "Deficit", color: "border-red-300 bg-red-50" },
            { name: "WH-Bangalore", doh: 15, target: 18, status: "OK", color: "border-green-300 bg-green-50" },
          ].map((wh) => (
            <div key={wh.name} className={`border ${wh.color} rounded-md p-2 space-y-1`}>
              <div className="h-2 w-14 bg-gray-200 rounded-sm" />
              <div className="text-xs font-semibold text-gray-800">{wh.doh}d</div>
              <div className="text-[8px] text-gray-400">Target: {wh.target}d</div>
              <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent/30"
                  style={{ width: `${Math.min((wh.doh / wh.target) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        {/* Transfer recommendation */}
        <div className="border border-gray-100 rounded-md p-3">
          <span className="text-[10px] font-medium text-gray-700 block mb-2">Recommended Transfer</span>
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 text-center">
              <div className="h-2 w-14 bg-gray-200 rounded-sm mx-auto mb-1" />
              <div className="text-[9px] text-amber-600 font-medium">Surplus</div>
            </div>
            <svg className="w-5 h-5 text-accent/40 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
            <div className="flex-1 text-center">
              <div className="h-2 w-14 bg-gray-200 rounded-sm mx-auto mb-1" />
              <div className="text-[9px] text-red-500 font-medium">Deficit</div>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-center gap-3 text-[9px] text-gray-400">
            <span>420 units</span>
            <span>&middot;</span>
            <span>12 SKUs</span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function MockupChannelDistribution() {
  return (
    <BrowserFrame>
      <div className="p-4 space-y-3">
        {/* Channel health strip */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { name: "Blinkit", health: 72, status: "Deficit" },
            { name: "Instamart", health: 95, status: "Balanced" },
            { name: "Zepto", health: 45, status: "Deficit" },
          ].map((ch) => (
            <div key={ch.name} className="border border-gray-100 rounded-md p-2.5 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 bg-accent/10 rounded-sm flex items-center justify-center">
                  <span className="text-[7px] font-bold text-accent/50">{ch.name.charAt(0)}</span>
                </div>
                <span className="text-[9px] font-medium text-gray-600">{ch.name}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${ch.health}%`,
                    backgroundColor: ch.health > 80 ? "rgb(34, 197, 94)" : ch.health > 60 ? "rgb(234, 179, 8)" : "rgb(239, 68, 68)",
                  }}
                />
              </div>
              <span className={`text-[8px] font-medium ${ch.health > 80 ? "text-green-600" : ch.health > 60 ? "text-amber-600" : "text-red-500"}`}>
                {ch.status}
              </span>
            </div>
          ))}
        </div>
        {/* Distribution plan */}
        <div className="border border-gray-100 rounded-md p-3 space-y-2">
          <span className="text-[10px] font-medium text-gray-700">Distribution Plan</span>
          {[
            { from: "WH-Mumbai", to: "Blinkit MUM", units: 240, skus: 8 },
            { from: "WH-Delhi", to: "Zepto DEL", units: 180, skus: 6 },
            { from: "WH-Mumbai", to: "Zepto MUM", units: 120, skus: 4 },
          ].map((t, i) => (
            <div key={i} className="flex items-center justify-between py-1 border-t border-gray-50">
              <span className="text-[9px] text-gray-500">{t.from}</span>
              <svg className="w-3 h-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
              <span className="text-[9px] text-accent/60">{t.to}</span>
              <span className="text-[9px] text-gray-400">{t.units}u</span>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

function MockupAlerts() {
  return (
    <BrowserFrame>
      <div className="p-4 space-y-3">
        {/* Chat-based alert builder */}
        <div className="flex justify-end">
          <div className="bg-accent/10 border border-accent/15 rounded-lg px-3 py-2 max-w-[80%]">
            <p className="text-[10px] text-gray-600">
              Alert me when any SKU drops below 3 days of cover on Amazon
            </p>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 max-w-[85%] space-y-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-accent/20 rounded-full" />
              <span className="text-[9px] font-medium text-gray-400">Reparo AI</span>
            </div>
            <p className="text-[10px] text-gray-500">Alert created. Evaluating daily at 6 AM IST. Notifications via Slack and email.</p>
          </div>
        </div>
        {/* Active alerts */}
        <div className="space-y-2">
          <span className="text-[10px] font-medium text-gray-700">Active Alerts</span>
          {[
            { title: "Low cover — Amazon", triggers: 3, severity: "Critical", color: "border-l-red-400 bg-red-50/50" },
            { title: "Pile-up — WH Mumbai", triggers: 1, severity: "Warning", color: "border-l-amber-400 bg-amber-50/50" },
            { title: "Vendor delay — PackPro", triggers: 2, severity: "Moderate", color: "border-l-orange-400 bg-orange-50/50" },
          ].map((alert) => (
            <div key={alert.title} className={`border-l-2 ${alert.color} rounded-r-md p-2.5 flex items-center justify-between`}>
              <div className="space-y-1">
                <div className="text-[10px] text-gray-600">{alert.title}</div>
                <div className="text-[8px] text-gray-400">{alert.triggers} triggers this week</div>
              </div>
              <div className={`px-1.5 py-0.5 rounded-sm text-[8px] font-medium ${
                alert.severity === "Critical" ? "bg-red-100 text-red-700" :
                alert.severity === "Warning" ? "bg-amber-100 text-amber-700" :
                "bg-orange-100 text-orange-700"
              }`}>
                {alert.severity}
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

/* ── Feature Data ── */

interface Feature {
  headline: string;
  description: string;
  capabilities: string[];
  textSide: "left" | "right";
  mockup: React.ReactNode;
}

const features: Feature[] = [
  {
    headline: "Your supply chain at a glance",
    description:
      "A real-time command center that surfaces what matters most. Live KPIs \u2014 days on hand, daily run rate, in-transit stock, open orders \u2014 alongside AI-powered spotlight cards that flag stockout risks, inventory pile-ups, and vendors falling behind.",
    capabilities: [
      "Live KPI strip with blended days on hand and trend indicators",
      "AI spotlight cards: stockout risks, pile-ups, lead time breaches",
      "Watchlist of pending actions across your entire operation",
    ],
    textSide: "left",
    mockup: <MockupMissionControl />,
  },
  {
    headline: "Every unit, every warehouse, every channel",
    description:
      "Warehouse-level stock positions with in-transit visibility tied to purchase orders. Forward-looking projections show opening stock, expected consumption, and days-on-hand per period \u2014 so you see gaps before they become stockouts.",
    capabilities: [
      "Per-warehouse and per-channel stock breakdown",
      "In-transit inventory linked to specific POs and arrival dates",
      "Forward projections with safety-stock flagging per period",
    ],
    textSide: "right",
    mockup: <MockupInventory />,
  },
  {
    headline: "Tell the AI what you need. It builds the plan.",
    description:
      "Describe your replenishment needs in plain English \u2014 channels, coverage thresholds, velocity assumptions \u2014 and Reparo\u2019s AI agent generates a SKU-level plan with quantities, vendor splits, and cost optimizations. No spreadsheets, no guesswork.",
    capabilities: [
      "Chat-based interface: describe needs, get a replenishment plan",
      "AI-driven vendor allocation by MOQ, pricing, and lead time",
      "One-click conversion to purchase orders",
    ],
    textSide: "left",
    mockup: <MockupReplenishment />,
  },
  {
    headline: "From vendor allocation to GRN, fully automated",
    description:
      "The AI allocates quantities across vendors based on capacity, cost, and quality \u2014 then generates purchase orders you can track end-to-end. Creation, approval, shipment tracking, and goods received \u2014 all in one workflow.",
    capabilities: [
      "AI vendor allocation optimizing for cost, capacity, and lead time",
      "End-to-end PO lifecycle: Created \u2192 Shipped \u2192 GRN Confirmed",
      "Automatic status tracking synced with warehouse systems",
    ],
    textSide: "right",
    mockup: <MockupProcurement />,
  },
  {
    headline: "Hold every supplier accountable",
    description:
      "Four-milestone breach detection tracks every PO from readiness to receipt. Scorecards surface on-time delivery rates, fill rates, and lead time variance per vendor \u2014 so you know exactly who\u2019s reliable and who\u2019s not.",
    capabilities: [
      "4-milestone tracking: readiness, departure, arrival, receipt",
      "Breach severity classification: minor, moderate, critical",
      "Vendor scorecards with on-time delivery % and fill rates",
    ],
    textSide: "left",
    mockup: <MockupSupplier />,
  },
  {
    headline: "Overstocked here, sold out there? Fixed.",
    description:
      "Warehouse health scoring identifies surplus and deficit locations. The rebalance engine generates transfer recommendations weighted by deficit urgency, cost efficiency, and speed \u2014 complete with STN generation and approval workflows.",
    capabilities: [
      "Per-warehouse health scoring: surplus, deficit, or OK",
      "Configurable scoring: urgency (50%), cost (30%), speed (20%)",
      "Transfer order generation with full plan lifecycle tracking",
    ],
    textSide: "right",
    mockup: <MockupRebalancing />,
  },
  {
    headline: "Distribute across channels and more",
    description:
      "Plan and execute stock transfers from your warehouses to quick-commerce and marketplace channels. Per-channel health views show current days-on-hand vs. target, so you know exactly where to push inventory.",
    capabilities: [
      "Channel-level inventory health with target DoH tracking",
      "Distribution plans with warehouse-to-channel path configuration",
      "Transfer tracking: pending \u2192 in-transit \u2192 received",
    ],
    textSide: "left",
    mockup: <MockupChannelDistribution />,
  },
  {
    headline: "Set alerts in plain English",
    description:
      "Describe what matters in natural language and Reparo\u2019s AI builds the alert. Automated evaluation runs on your schedule \u2014 daily, weekly, or custom \u2014 with notifications pushed to Slack, email, or Discord when conditions are met.",
    capabilities: [
      "Conversational alert builder \u2014 no rules engine, no workflow builder",
      "Configurable evaluation frequency with automated scheduling",
      "Multi-channel notifications: Slack, email, and Discord",
    ],
    textSide: "right",
    mockup: <MockupAlerts />,
  },
];

/* ── Feature Section ── */

function FeatureSection({
  feature,
  index,
}: {
  feature: Feature;
  index: number;
}) {
  const isFirst = index === 0;
  const textOrder =
    feature.textSide === "left" ? "lg:order-1" : "lg:order-2";
  const imageOrder =
    feature.textSide === "left" ? "lg:order-2" : "lg:order-1";

  return (
    <section
      id={isFirst ? "features" : undefined}
      className={`py-20 md:py-28 ${!isFirst ? "border-t border-gray-200" : ""}`}
    >
      <div className="max-w-container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className={textOrder}>
            <h2 className="text-3xl md:text-[40px] font-semibold tracking-tight leading-[1.15] text-gray-900">
              {feature.headline}
            </h2>
            <p className="mt-5 text-lg text-gray-500 leading-relaxed max-w-lg">
              {feature.description}
            </p>
            <ul className="mt-6 space-y-3">
              {feature.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-[15px] text-gray-700">
                  <Check />
                  {cap}
                </li>
              ))}
            </ul>
          </div>
          {/* Image */}
          <div className={imageOrder}>{feature.mockup}</div>
        </div>
      </div>
    </section>
  );
}

/* ── Integrations Strip ── */

const integrations = [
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

/* ── Page ── */

export default function ProductPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Dark Hero ── */}
        <section className="hero-dark">
          <div className="hero-mesh" />
          <div className="hero-dots" />
          <div className="grid-lines" />

          <div className="relative pt-20 md:pt-[120px] pb-16 md:pb-24 px-6">
            <div className="max-w-container mx-auto text-center">
              <h1 className="text-[40px] leading-[1.15] md:text-[56px] lg:text-[64px] font-bold tracking-[-0.03em] text-white">
                Engineered for your{" "}
                <span className="text-accent-muted">
                  Supply Chain
                </span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
                From inventory tracking to purchase orders &mdash; Reparo replaces the
                tools and spreadsheets you&apos;re duct-taping together.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 bg-white text-gray-900 text-[15px] font-medium hover:bg-white/90 transition-all duration-200 hover:scale-[1.02]"
                >
                  Book a 30-minute demo
                </Link>
                <a
                  href="#features"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium text-white/80 border border-white/20 hover:bg-white/5 hover:border-white/30 transition-all"
                >
                  Explore features
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Feature Sections ── */}
        {features.map((feature, i) => (
          <FeatureSection key={feature.headline} feature={feature} index={i} />
        ))}

        {/* ── Integrations Strip ── */}
        <section className="border-t border-gray-200 py-16 md:py-20">
          <div className="max-w-container mx-auto px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900 mb-3">
              Works with the tools you already use
            </h2>
            <p className="text-gray-500 mb-10 max-w-lg mx-auto">
              Deep integrations with India&apos;s leading quick-commerce platforms,
              marketplaces, and warehouse management systems.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {integrations.map((name) => (
                <div
                  key={name}
                  className="px-5 py-3 border border-gray-200 bg-white text-sm text-gray-600 font-medium hover:border-accent/30 hover:text-accent transition-colors"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Dark CTA Bar ── */}
        <section className="bg-gray-950">
          <div className="max-w-container mx-auto px-6 py-8 md:py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <h2 className="text-xl md:text-2xl text-white font-semibold">
              Run your{" "}
              <span className="italic font-bold text-accent-muted font-serif text-[1.15em]">
                Supply Chain
              </span>{" "}
              on AI
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-gray-900 text-[15px] font-medium hover:bg-white/90 transition-all duration-200 hover:scale-[1.02] flex-shrink-0"
            >
              Book a demo
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
