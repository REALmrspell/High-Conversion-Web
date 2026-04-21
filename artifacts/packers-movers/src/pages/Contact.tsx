import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { GlassCard } from "@/components/ui/GlassCard";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  useDocumentMeta({
    title: "Contact Us | Maharaj Movers",
    description: "Get in touch with our relocation concierge team. 24/7 support for premium moves across India.",
  });

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-muted-foreground">
            Our concierge team is available 24/7 to assist with your premium relocation needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <GlassCard intensity="heavy" className="p-8 md:p-12">
            <h3 className="text-2xl font-serif font-bold mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">First Name</label>
                  <input type="text" className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Last Name</label>
                  <input type="text" className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Email Address</label>
                <input type="email" className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Phone Number</label>
                <input type="tel" className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Message</label>
                <textarea rows={4} className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors resize-none"></textarea>
              </div>
              <Button type="submit" size="lg" className="w-full bg-primary text-white rounded-full">
                Send Inquiry
              </Button>
            </form>
          </GlassCard>

          {/* Info */}
          <div className="space-y-8">
            <div className="bg-card border border-white/10 rounded-2xl p-8">
              <h3 className="font-serif font-bold text-xl mb-6">Headquarters</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Corporate Office</h4>
                    <p className="text-muted-foreground">Level 4, Corporate Edge, Cyber City,<br/>Gurgaon, Haryana 122002</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Direct Line</h4>
                    <p className="text-muted-foreground">+91 98765 43210</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email</h4>
                    <p className="text-muted-foreground">concierge@maharajmovers.com</p>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Map Placeholder */}
            <div className="bg-card border border-white/10 rounded-2xl h-[300px] overflow-hidden relative">
               <div className="absolute inset-0 bg-background/80 flex items-center justify-center backdrop-blur-sm z-10 border border-white/10 m-4 rounded-xl">
                 <div className="text-center">
                   <MapPin size={32} className="text-primary mx-auto mb-2" />
                   <p className="font-serif font-bold text-lg">Interactive Map</p>
                 </div>
               </div>
               {/* Decorative background grid */}
               <div className="w-full h-full" style={{ backgroundImage: "linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)", backgroundSize: "20px 20px", opacity: 0.2 }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
