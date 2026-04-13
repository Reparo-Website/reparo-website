import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-28 px-6 bg-surface border-t border-gray-200">
      <div className="mx-auto max-w-container text-center">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-[40px] md:leading-[48px] font-bold tracking-tighter text-gray-900">
            Your competitors are already automating
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            30 minutes. We&apos;ll show you what your supply chain looks like on autopilot.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white text-base font-semibold hover:bg-accent-hover transition-all duration-200 hover:scale-[1.02]"
            >
              Book a 30-minute demo
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-gray-400">
            <span>No credit card required</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>30-minute call</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>Free walkthrough</span>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
