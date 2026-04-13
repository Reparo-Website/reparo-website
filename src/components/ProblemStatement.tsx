import AnimateOnScroll from "./AnimateOnScroll";

const problems = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    iconBg: "bg-red-50 text-red-500",
    borderColor: "border-t-red-400",
    hoverBorder: "hover:border-red-200",
    headline: "You lost a sale 6 minutes ago",
    description:
      "While your team was cross-referencing two spreadsheets, a customer on Amazon saw \u2018Out of Stock\u2019 and bought a competitor. This happens dozens of times a day.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
    iconBg: "bg-amber-50 text-amber-500",
    borderColor: "border-t-amber-400",
    hoverBorder: "hover:border-amber-200",
    headline: "$240K sitting in a warehouse. Doing nothing.",
    description:
      "Every overordered unit is cash locked in a warehouse \u2014 cash you could be spending on growth. And it gets more expensive to hold every quarter.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="15" y1="3" x2="15" y2="21" />
      </svg>
    ),
    iconBg: "bg-accent-light text-accent",
    borderColor: "border-t-accent",
    hoverBorder: "hover:border-accent-muted/40",
    headline: "Your ops team\u2019s best tool is Ctrl+F",
    description:
      "Five Excel files. Three warehouse portals. One person trying to figure out what to reorder by Thursday. Sound familiar?",
  },
];

export default function ProblemStatement() {
  return (
    <section className="py-20 md:py-28 px-6 border-t border-gray-200">
      <div className="mx-auto max-w-container">
        <AnimateOnScroll>
          <h2 className="text-center text-3xl md:text-[40px] md:leading-[48px] font-bold tracking-tighter text-gray-900">
            Every day without AI is costing you
          </h2>
        </AnimateOnScroll>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <AnimateOnScroll
              key={p.headline}
              delay={i * 120}
              direction={i === 0 ? "left" : i === 2 ? "right" : "up"}
            >
              <div
                className="bg-white border border-gray-200 p-6 md:p-8 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 h-full"
              >
                <div
                  className={`w-11 h-11 ${p.iconBg} flex items-center justify-center mb-5`}
                >
                  {p.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {p.headline}
                </h3>
                <p className="text-gray-500 leading-relaxed text-[15px]">
                  {p.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
