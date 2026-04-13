import AnimateOnScroll from "./AnimateOnScroll";

const brands = [
  "Mokobara",
  "Koparo",
  "Mokobara",
  "Koparo",
  "Mokobara",
  "Koparo",
  "Mokobara",
  "Koparo",
];

export default function LogoBar() {
  return (
    <section className="relative py-12 md:py-16 bg-surface overflow-hidden">
      {/* Top/bottom gradient transitions */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-white to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />

      <AnimateOnScroll>
        <div className="flex flex-col items-center gap-2 mb-8">
          <span className="inline-flex items-center px-3 py-1 text-[13px] font-medium text-accent bg-accent-light">
            Powering 50,000+ SKUs
          </span>
          <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">
            Trusted by fast-growing brands
          </p>
        </div>
      </AnimateOnScroll>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />

        <div className="flex logo-scroll">
          {[...brands, ...brands].map((name, i) => (
            <span
              key={i}
              className="flex-shrink-0 px-10 md:px-12 text-[20px] font-bold text-gray-300 uppercase tracking-[0.08em] select-none hover:text-accent/40 transition-colors cursor-default"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
