import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { TrustSection } from "@/components/home/TrustSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { CheckCircle } from "lucide-react";

export default function About() {
  useDocumentMeta({
    title: "About Us | Maharaj Movers",
    description: "Learn about India's premier luxury relocation service. Our history, values, and commitment to white-glove packing.",
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Redefining Relocation</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Founded on the belief that moving should be an exciting milestone, not a stressful chore.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img src="/images/team.png" alt="Maharaj Movers Team" className="rounded-2xl shadow-2xl w-full object-cover aspect-square" />
            </div>
            <div>
              <div className="text-primary font-mono font-bold text-sm mb-2 tracking-widest">OUR STORY</div>
              <h2 className="text-4xl font-serif font-bold mb-6">A Decade of Excellence</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                What started in 2014 as a boutique moving service for fine art and antiques has evolved into India's most trusted premium relocation concierge. We saw a gap in the market: while standard movers treated belongings as cargo, discerning clients needed a service that treated their items as heirlooms.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Today, with a fleet of 500+ GPS-enabled vehicles and a presence in over 50 cities, we continue to set the industry standard for white-glove packing and secure transit.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-primary mt-1" size={20} />
                  <div>
                    <h4 className="font-bold">ISO 9001:2015</h4>
                    <p className="text-sm text-muted-foreground">Certified Quality</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-primary mt-1" size={20} />
                  <div>
                    <h4 className="font-bold">IBA Approved</h4>
                    <p className="text-sm text-muted-foreground">Trusted Carrier</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustSection />
    </div>
  );
}
