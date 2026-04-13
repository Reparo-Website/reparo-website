import AnimateOnScroll from "./AnimateOnScroll";

const integrations = [
  { name: "Shopify", color: "bg-green-50 text-green-700 border-green-200" },
  { name: "Amazon", color: "bg-orange-50 text-orange-700 border-orange-200" },
  { name: "Google Sheets", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { name: "EasyEcom", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { name: "Unicommerce", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { name: "WooCommerce", color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  { name: "Faire", color: "bg-orange-50 text-orange-700 border-orange-200" },
  { name: "NetSuite", color: "bg-purple-50 text-purple-700 border-purple-200" },
  { name: "POS Systems", color: "bg-gray-50 text-gray-600 border-gray-200" },
];

export default function Integrations() {
  return (
    <section className="py-20 md:py-28 px-6 bg-surface border-t border-gray-200">

      <div className="mx-auto max-w-container">
        <AnimateOnScroll>
          <h2 className="text-center text-3xl md:text-[40px] md:leading-[48px] font-bold tracking-tighter text-gray-900">
            Connects to everything
          </h2>
          <p className="mt-4 text-center text-gray-500 max-w-lg mx-auto">
            Plug into your existing stack in minutes. More integrations added
            every month.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {integrations.map((item) => (
              <span
                key={item.name}
                className={`inline-flex items-center px-4 py-2 text-sm font-medium border ${item.color} hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200`}
              >
                {item.name}
              </span>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
