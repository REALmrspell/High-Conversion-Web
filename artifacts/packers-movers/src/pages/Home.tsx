import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Hero } from "@/components/home/Hero";
import { CostCalculator } from "@/components/home/CostCalculator";
import { LiveTracking } from "@/components/home/LiveTracking";
import { BeforeAfterSlider } from "@/components/home/BeforeAfterSlider";
import { ServiceCards } from "@/components/home/ServiceCards";
import { TrustSection } from "@/components/home/TrustSection";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { FAQ } from "@/components/home/FAQ";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  useDocumentMeta({
    title: "Maharaj Movers | Premium Luxury Relocation Services in India",
    description: "Experience white-glove packing and zero-stress relocation with India's #1 premium packers and movers. ISO-certified, real-time tracking, custom crating.",
  });

  return (
    <>
      <Hero />
      <ServiceCards />
      <CostCalculator />
      <BeforeAfterSlider />
      <LiveTracking />
      <ProcessTimeline />
      <TrustSection />
      <FAQ />
      <Newsletter />
    </>
  );
}
