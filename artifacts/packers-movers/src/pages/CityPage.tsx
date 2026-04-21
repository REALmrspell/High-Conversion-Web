import { useRoute } from "wouter";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { cities } from "@/data/cities";
import { CostCalculator } from "@/components/home/CostCalculator";
import { TrustSection } from "@/components/home/TrustSection";
import { FAQ } from "@/components/home/FAQ";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";
import NotFound from "./not-found";

export default function CityPage() {
  const [, params] = useRoute("/cities/:city");
  const citySlug = params?.city;
  const city = cities.find(c => c.slug === citySlug);

  if (!city) {
    return <NotFound />;
  }

  // Deterministic content generation based on city seed
  const isHighDemand = city.seed % 3 === 0;
  const slotsLeft = (city.seed % 4) + 2; // 2 to 5 slots
  
  useDocumentMeta({
    title: `Best Packers and Movers in ${city.name} | Maharaj Movers — Trusted & Affordable`,
    description: `Looking for premium packers and movers in ${city.name}? Maharaj Movers offers ISO-certified, white-glove relocation services with real-time tracking and secure transit.`,
  });

  return (
    <div className="min-h-screen">
      {/* Schema Markup for Local SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": `Maharaj Movers ${city.name}`,
          "image": "https://maharajmovers.com/images/hero-bg.png",
          "description": `Premium Packers and Movers in ${city.name}, ${city.state}`,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": city.name,
            "addressRegion": city.state,
            "addressCountry": "IN"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "850"
          }
        })
      }} />

      {/* Urgency Banner */}
      {isHighDemand && (
        <div className="bg-destructive text-destructive-foreground py-2 px-4 text-center text-sm font-medium flex items-center justify-center gap-2 mt-20">
          <AlertCircle size={16} /> Only {slotsLeft} premium slots left for this weekend in {city.name}. Book now!
        </div>
      )}

      {/* Hero */}
      <section className={`relative overflow-hidden ${isHighDemand ? 'pt-16' : 'pt-32'} pb-24`}>
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.png" alt={`${city.name} Relocation`} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-medium mb-6">
              <ShieldCheck size={14} /> Verified Services in {city.name}, {city.state}
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Premium Packers and Movers in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{city.name}</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
              Elevate your moving experience in {city.name}. We provide white-glove packing, secure transit, and end-to-end concierge relocation for discerning residents and businesses.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/quote">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg">
                  Get {city.name} Estimate <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
              <div className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground">4.9/5</span> from 500+ reviews in {city.state}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Content Section */}
      <section className="py-20 relative z-10 bg-background/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold">Why Choose Us for Your {city.name} Relocation?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Relocating within or from {city.name} demands a moving partner who understands the local logistics, traffic patterns, and community regulations. Whether you're moving to a high-rise apartment or a sprawling villa, our specialized team in {city.name} is equipped to handle every detail with precision.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We employ imported packing materials, custom wooden crating for art, and closed hydraulic carriers to ensure that the intense weather or challenging roads of {city.state} never affect your valuables. Experience the difference of a true concierge service.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/service-home.png" alt="Packing in home" className="rounded-2xl object-cover h-48 w-full" />
              <img src="/images/team.png" alt="Movers team" className="rounded-2xl object-cover h-48 w-full mt-8" />
            </div>
          </div>
        </div>
      </section>

      <CostCalculator />
      <TrustSection />
      <FAQ />

      {/* Internal Links to nearby cities (deterministic) */}
      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h3 className="text-2xl font-serif font-bold mb-8">Other Premium Destinations</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {cities
              .filter(c => c.slug !== city.slug)
              .sort((a, b) => (a.seed + city.seed) % 10 - (b.seed + city.seed) % 10) // Deterministic random sort based on current city
              .slice(0, 6)
              .map(nearby => (
                <Link key={nearby.slug} href={`/cities/${nearby.slug}`}>
                  <span className="px-4 py-2 rounded-full border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-colors text-sm cursor-pointer">
                    Movers in {nearby.name}
                  </span>
                </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
