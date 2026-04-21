import { useRoute } from "wouter";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { FAQ } from "@/components/home/FAQ";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle } from "lucide-react";

const serviceData: Record<string, { title: string, desc: string, image: string, features: string[] }> = {
  "home-shifting": {
    title: "Premium Home Relocation",
    desc: "Complete household shifting with white-glove packing for your most valuable possessions. We handle everything from fragile china to heavy antique furniture.",
    image: "/images/service-home.png",
    features: ["Custom Crating for Fragiles", "Multi-layer Bubble Wrapping", "Wardrobe Cartons for Clothing", "Unpacking & Setup"]
  },
  "office-relocation": {
    title: "Corporate Office Relocation",
    desc: "Seamless corporate transitions minimizing downtime. Our structured inventory management ensures your business is up and running at the new location instantly.",
    image: "/images/service-office.png",
    features: ["Zero-Downtime Planning", "IT Equipment Handling", "Confidential Document Transport", "Modular Furniture Setup"]
  },
  "vehicle-transport": {
    title: "Luxury Vehicle Transport",
    desc: "Enclosed, secure carriers for your luxury cars and motorcycles with scratch-free guarantees. Hydraulic lifts and wheel-tie systems ensure zero movement in transit.",
    image: "/images/service-vehicle.png",
    features: ["Closed Hydraulic Carriers", "Wheel-Tie Securing", "Door-to-Door Delivery", "Comprehensive Transit Insurance"]
  },
  "international-moving": {
    title: "Global International Moving",
    desc: "End-to-end international relocation including customs clearance, documentation, and sea/air freight forwarding.",
    image: "/images/hero-bg.png",
    features: ["Customs Clearance Handling", "Sea & Air Freight Options", "International Standard Packing", "Global Partner Network"]
  },
  "storage-warehousing": {
    title: "Climate-Controlled Storage",
    desc: "Secure, climate-controlled warehousing solutions for short-term or long-term storage needs. 24/7 CCTV surveillance and pest control.",
    image: "/images/service-office.png", // reusing image for demo
    features: ["24/7 CCTV Surveillance", "Climate Control", "Fire & Pest Protection", "Flexible Term Plans"]
  },
  "packing-unpacking": {
    title: "White-Glove Packing Services",
    desc: "Our standalone packing service utilizes premium imported materials to secure your belongings. Perfect if you have your own transport but need professional packing.",
    image: "/images/packing-after.png",
    features: ["Imported Corrugated Sheets", "Edge Protectors", "Specialized Art Crating", "Detailed Inventory Lists"]
  }
};

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:id");
  const id = params?.id || "";
  const service = serviceData[id] || serviceData["home-shifting"];

  useDocumentMeta({
    title: `${service.title} | Maharaj Movers`,
    description: service.desc,
  });

  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-20" />
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-30 pt-10">
          <div className="max-w-3xl">
            <div className="text-primary font-mono font-bold text-sm mb-4 tracking-widest uppercase">Service Details</div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">{service.title}</h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              {service.desc}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {service.features.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="text-primary shrink-0" size={20} />
                  <span className="font-medium text-foreground/90">{f}</span>
                </div>
              ))}
            </div>
            <Link href="/quote">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg">
                Get an Estimate
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <FAQ />
    </div>
  );
}
