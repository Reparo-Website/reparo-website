import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms and Conditions — Reparo",
  description:
    "Terms and Conditions for ReparoLabs Technologies Pvt. Ltd. and the Reparo platform.",
};

export default function TermsAndConditions() {
  return (
    <>
      <Navbar variant="light" />
      <main className="pt-32 pb-20">
        <div className="mx-auto max-w-container px-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-4">
              Terms and Conditions
            </h1>
            <p className="text-sm text-gray-400 mb-10">
              Effective Date: 10/10/2025 &middot; Last Updated: 17/10/2025
            </p>

            <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-8">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  1. Introduction
                </h2>
                <p>
                  This End User Agreement (&quot;Agreement&quot;) is a legal
                  document between you (&quot;User&quot; or &quot;you&quot;) and
                  ReparoLabs Technologies Pvt. Ltd. (&quot;Company,&quot;
                  &quot;we,&quot; or &quot;us&quot;) that governs your use of
                  our services. By using our services, you agree to be bound by
                  the terms and conditions of this Agreement.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  2. Acceptance of Terms
                </h2>
                <p>
                  By accessing or using our services, you acknowledge that you
                  have read, understood, and agree to be bound by this
                  Agreement, including any future modifications that may be
                  made. If you do not agree to these terms, please refrain from
                  using our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  3. Privacy and Security
                </h2>
                <p>
                  We are committed to protecting your privacy and ensuring the
                  security of your personal information. Our data collection,
                  processing, and sharing practices are outlined in our Privacy
                  Notice. By using our services, you consent to the collection,
                  use, and disclosure of your data as described in the Privacy
                  Notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  4. Use of Services
                </h2>
                <p className="mb-3">
                  You may use our services solely for lawful purposes and in
                  compliance with all applicable laws and regulations. You agree
                  not to engage in any activity that:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Disrupts or interferes with the proper functioning of our
                    services, or
                  </li>
                  <li>
                    Compromises the security or integrity of our systems.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  5. Intellectual Property
                </h2>
                <p>
                  All content and materials provided through our services —
                  including but not limited to text, graphics, logos, images, and
                  software — are the property of ReparoLabs Technologies Pvt.
                  Ltd. or its licensors and are protected by intellectual
                  property laws. You agree not to reproduce, modify, distribute,
                  or create derivative works based on such content without our
                  prior written consent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  6. Limitation of Liability
                </h2>
                <p>
                  In no event shall ReparoLabs Technologies Pvt. Ltd. be liable
                  for any direct, indirect, incidental, consequential, or
                  special damages arising out of or in connection with your use
                  of our services, even if we have been advised of the
                  possibility of such damages. You agree to use our services at
                  your own risk.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  7. Third-Party Links
                </h2>
                <p className="mb-3">
                  Our services may contain links to third-party websites or
                  services that are not owned or controlled by ReparoLabs
                  Technologies Pvt. Ltd. We are not responsible for:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The content or accuracy of third-party websites,</li>
                  <li>Their privacy practices, or</li>
                  <li>
                    Any damages or losses arising from your use of such sites.
                    Your use of third-party links is at your own discretion and
                    risk.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  8. Termination
                </h2>
                <p className="mb-3">
                  We reserve the right to suspend or terminate your access to
                  our services at any time, with or without cause or notice.
                  Upon termination:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You must cease all use of our services, and</li>
                  <li>
                    Delete or destroy any related content or materials obtained
                    from us.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  9. Governing Law and Jurisdiction
                </h2>
                <p>
                  This Agreement shall be governed by and construed in
                  accordance with the laws of India, without regard to its
                  conflict of laws principles. Any disputes arising out of or in
                  connection with this Agreement shall be subject to the
                  exclusive jurisdiction of the courts located in Mumbai,
                  Maharashtra, India.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  10. Changes to the Agreement
                </h2>
                <p>
                  We may modify this Agreement at any time by posting the
                  revised version on our website or through other means of
                  notice. Your continued use of our services after any such
                  modifications constitutes your acceptance of the revised
                  Agreement.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  11. Entire Agreement
                </h2>
                <p>
                  This Agreement constitutes the entire understanding between
                  you and ReparoLabs Technologies Pvt. Ltd. regarding your use
                  of our services and supersedes any prior agreements or
                  understandings, whether written or oral.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  12. Contact Us
                </h2>
                <p>
                  If you have any questions or concerns about this Agreement,
                  please contact us at:{" "}
                  <a
                    href="mailto:hello@reparo.co.in"
                    className="text-accent hover:underline"
                  >
                    hello@reparo.co.in
                  </a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
