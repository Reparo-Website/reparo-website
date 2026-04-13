import AnimateOnScroll from "./AnimateOnScroll";

const cards = [
  {
    headline: "Eliminate stockouts before they happen",
    description:
      "Real-time alerts flag low inventory days before you run out. Never lose a sale to 'Out of Stock' again.",
    gradient: "from-[#5171A5] to-[#42608C]",
    icon: (
      <svg
        className="w-10 h-10 text-white/30"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
        />
      </svg>
    ),
  },
  {
    headline: "Unify every channel",
    description:
      "Shopify, Amazon, retail POS, warehouses — one unified view of all your inventory, everywhere.",
    gradient: "from-[#A07B8A] to-[#8C6A78]",
    icon: (
      <svg
        className="w-10 h-10 text-white/30"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    ),
  },
  {
    headline: "Save 8+ hours every week",
    description:
      "Stop copy-pasting between spreadsheets. Automated POs, vendor splits, and tracking — your team focuses on growth.",
    gradient: "from-[#C08060] to-[#A86E50]",
    icon: (
      <svg
        className="w-10 h-10 text-white/30"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

export default function TransformSection() {
  return (
    <section className="py-20 md:py-28 px-6 border-t border-gray-200">
      <div className="mx-auto max-w-container">
        <AnimateOnScroll>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-[40px] md:leading-[48px] font-bold tracking-tighter text-gray-900">
              Transform your supply chain
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Reparo replaces the mess of spreadsheets and disconnected tools
              with one AI-powered platform.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Bento grid */}
        <div className="grid grid-cols-12 gap-4">
          {/* Hero card — full width */}
          <AnimateOnScroll className="col-span-12">
            <div className="relative isolate overflow-hidden  bg-gradient-to-br from-[#6B8F71] to-[#5A7D60] p-6 lg:p-8 min-h-[260px] md:min-h-[300px] flex flex-col justify-between">
              {/* Background pattern */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.04]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #fff 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Decorative mockup hint */}
              <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 hidden md:block">
                <div className="w-[320px] lg:w-[400px] border border-white/10 bg-white/[0.07] backdrop-blur-sm p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">
                      AI Agent Active
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      {
                        label: "Analyzing",
                        text: "847 SKUs across 4 channels",
                      },
                      {
                        label: "Detected",
                        text: "3 items below safety stock",
                      },
                      { label: "Action", text: "Auto-generating split POs" },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center gap-3">
                        <span className="text-[10px] font-medium text-white/40 uppercase tracking-wider w-16 flex-shrink-0">
                          {row.label}
                        </span>
                        <span className="text-[12px] text-white/70">
                          {row.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative z-10 max-w-md">
                <h3 className="text-xl md:text-2xl lg:text-[28px] lg:leading-[36px] font-bold text-white tracking-tight">
                  AI that runs your supply chain on autopilot
                </h3>
              </div>
              <p className="relative z-10 text-white/60 text-sm md:text-[15px] max-w-md mt-4 leading-relaxed">
                From demand signals to purchase orders — Reparo&apos;s AI
                handles the entire replenishment cycle so your team can focus on
                growth.
              </p>
            </div>
          </AnimateOnScroll>

          {/* Three equal cards */}
          {cards.map((card, i) => (
            <AnimateOnScroll
              key={card.headline}
              className="col-span-12 md:col-span-4"
              delay={i * 100}
            >
              <div
                className={`relative isolate overflow-hidden  bg-gradient-to-br ${card.gradient} p-6 lg:p-8 min-h-[240px] md:min-h-[280px] flex flex-col justify-between`}
              >
                {/* Icon positioned top-right */}
                <div className="absolute top-6 right-6 lg:top-8 lg:right-8">
                  {card.icon}
                </div>

                <h3 className="text-lg md:text-xl font-bold text-white tracking-tight pr-12 max-w-[220px]">
                  {card.headline}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mt-4">
                  {card.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
