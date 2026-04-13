import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Reparo — AI-Powered Supply Chain Management for CPG Brands",
  description:
    "Real-time inventory visibility, AI-driven replenishment, and automated purchase orders for CPG brands selling across e-commerce, marketplaces, and retail.",
  metadataBase: new URL("https://www.goreparo.com"),
  openGraph: {
    title: "Reparo — AI-Powered Supply Chain Management for CPG Brands",
    description:
      "Real-time inventory visibility, AI-driven replenishment, and automated purchase orders for CPG brands selling across e-commerce, marketplaces, and retail.",
    url: "https://www.goreparo.com",
    siteName: "Reparo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reparo — AI-Powered Supply Chain Management for CPG Brands",
    description:
      "Real-time inventory visibility, AI-driven replenishment, and automated purchase orders for CPG brands selling across e-commerce, marketplaces, and retail.",
  },
  alternates: {
    canonical: "https://www.goreparo.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Reparo",
              url: "https://www.goreparo.com",
              description:
                "AI-powered supply chain management for CPG brands",
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
