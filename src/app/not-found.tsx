import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar variant="light" />
      <main className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="max-w-container mx-auto text-center">
          <h1 className="text-[120px] md:text-[160px] font-bold leading-none tracking-tighter text-gray-200">
            404
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-500">
            This page could not be found.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 text-[15px] font-medium bg-accent text-white hover:bg-accent-hover transition-colors"
            >
              Back to Home
            </Link>
            <Link
              href="/product"
              className="inline-flex items-center px-6 py-3 text-[15px] font-medium text-gray-900 border border-gray-200 hover:border-gray-300 transition-colors"
            >
              Explore Product
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
