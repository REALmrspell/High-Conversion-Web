import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { ServiceCards } from "@/components/home/ServiceCards";
import { CostCalculator } from "@/components/home/CostCalculator";
import { FAQ } from "@/components/home/FAQ";

export default function Services() {
  useDocumentMeta({
    title: "Premium Relocation Services | Maharaj Movers",
    description: "Explore our white-glove moving services including home relocation, corporate shifts, luxury vehicle transport, and international moving.",
  });

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Concierge Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tailored relocation solutions for those who demand perfection.
          </p>
        </div>
      </section>

      <ServiceCards />
      <CostCalculator />
      <FAQ />
    </div>
  );
}
