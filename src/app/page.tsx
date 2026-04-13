import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemStatement from "@/components/ProblemStatement";
import TransformSection from "@/components/TransformSection";
import ProductOverview from "@/components/ProductOverview";
import SocialProof from "@/components/SocialProof";
import HowItWorks from "@/components/HowItWorks";
import Integrations from "@/components/Integrations";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemStatement />
        <TransformSection />
        <ProductOverview />
        <SocialProof />
        <HowItWorks />
        <Integrations />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
