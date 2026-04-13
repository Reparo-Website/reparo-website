import AnimateOnScroll from "./AnimateOnScroll";

const steps = [
  {
    number: "1",
    title: "Connect your data",
    description:
      "Connect Shopify, Amazon, your WMS \u2014 we handle the rest. Most teams are live in under a week.",
    visual: (
      <div className="mt-5 space-y-2">
        {[
          { name: "Shopify", color: "bg-green-400" },
          { name: "Amazon", color: "bg-orange-400" },
          { name: "EasyEcom", color: "bg-blue-400" },
        ].map((int) => (
          <div
            key={int.name}
            className="flex items-center gap-2.5 text-[12px] text-gray-500 bg-gray-50 px-3 py-2 border border-gray-100"
          >
            <div className={`w-1.5 h-4 ${int.color}`} />
            <span className="font-medium text-gray-700">{int.name}</span>
            <span className="ml-auto text-emerald-500 text-[10px] font-medium">
              Connected
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: "2",
    title: "Get AI recommendations",
    description:
      "The AI crunches your inventory, demand signals, and vendor data \u2014 then tells you exactly what to do.",
    visual: (
      <div className="mt-5 border border-gray-200 bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-2 h-2 bg-accent" />
          <span className="text-[11px] font-semibold text-accent">
            AI Suggestion
          </span>
        </div>
        <p className="text-[12px] font-medium text-gray-700">
          Reorder 500× Widget Pro
        </p>
        <p className="text-[11px] text-gray-400 mt-0.5">
          94% confidence &middot; Split across 2 vendors
        </p>
        <div className="mt-2 flex gap-2">
          <span className="text-[10px] px-2 py-0.5 bg-accent text-white font-medium">
            Create PO
          </span>
          <span className="text-[10px] px-2 py-0.5 border border-gray-200 text-gray-400 font-medium">
            Dismiss
          </span>
        </div>
      </div>
    ),
  },
  {
    number: "3",
    title: "Execute with one click",
    description:
      "One click to create a PO, split across vendors, and track it to delivery. No spreadsheet required.",
    visual: (
      <div className="mt-5 space-y-2">
        <div className="flex items-center gap-2">
          {[
            { label: "Draft", color: "bg-gray-300 text-white" },
            { label: "Sent", color: "bg-accent text-white" },
            { label: "Delivered", color: "bg-emerald-500 text-white" },
          ].map((s) => (
            <span
              key={s.label}
              className={`${s.color} text-[11px] px-2.5 py-1 font-medium`}
            >
              {s.label}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[11px] text-gray-500 bg-gray-50 px-3 py-2 border border-gray-100">
          <svg
            className="w-3.5 h-3.5 text-emerald-500"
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
          <span className="font-medium text-gray-700">
            PO #1247 delivered
          </span>
          <span className="ml-auto text-[10px] text-gray-400">Just now</span>
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 px-6 border-t border-gray-200">
      <div className="mx-auto max-w-container">
        <AnimateOnScroll>
          <h2 className="text-center text-3xl md:text-[40px] md:leading-[48px] font-bold tracking-tighter text-gray-900">
            Go live in days, not months
          </h2>
        </AnimateOnScroll>

        <div className="mt-16 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-6 left-[20%] right-[20%]">
            <div className="h-px border-t-2 border-dashed border-gray-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {steps.map((step, i) => (
              <AnimateOnScroll
                key={step.number}
                delay={i * 150}
                direction={i === 0 ? "left" : i === 2 ? "right" : "up"}
              >
                <div className="relative bg-white border border-gray-200 p-6 hover:-translate-y-0.5 hover:shadow-md hover:border-gray-300 transition-all duration-200">
                  {/* Large decorative step number */}
                  <span className="absolute top-3 right-4 font-serif italic text-[72px] leading-none text-accent/[0.07] select-none pointer-events-none">
                    {step.number}
                  </span>

                  <div className="relative">
                    {/* Step indicator */}
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-accent text-white text-lg font-bold relative z-10">
                      {step.number}
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-gray-500 leading-relaxed text-[15px]">
                      {step.description}
                    </p>

                    {/* Inline mini-mockup */}
                    {step.visual}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
