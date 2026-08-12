import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoBar from "@/components/LogoBar";
import ProblemStatement from "@/components/ProblemStatement";
import TransformSection from "@/components/TransformSection";
import Metrics from "@/components/Metrics";
import ProductOverview from "@/components/ProductOverview";
import Features from "@/components/Features";
import SocialProof from "@/components/SocialProof";
import HowItWorks from "@/components/HowItWorks";
import Trust from "@/components/Trust";
import Integrations from "@/components/Integrations";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/v4/ScrollReveal";

export default function Home() {
  return (
    <div className="v4">
      <ScrollReveal />
      <Navbar />
      <main>
        <Hero />
        <LogoBar />
        <ProblemStatement />
        <TransformSection />
        <Metrics />
        <ProductOverview />
        <Features />
        <SocialProof />
        <HowItWorks />
        <Trust />
        <Integrations />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
