import { useState } from "react";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { cities } from "@/data/cities";
import { Link } from "wouter";
import { MapPin, Search } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export default function Cities() {
  const [searchTerm, setSearchTerm] = useState("");

  useDocumentMeta({
    title: "Service Areas | Maharaj Movers",
    description: "We provide premium packing and moving services across 50+ major cities in India.",
  });

  const filteredCities = cities.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedByState = filteredCities.reduce((acc, city) => {
    if (!acc[city.state]) acc[city.state] = [];
    acc[city.state].push(city);
    return acc;
  }, {} as Record<string, typeof cities>);

  const states = Object.keys(groupedByState).sort();

  return (
    <div className="min-h-screen pt-32 pb-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background z-0 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Network</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Delivering premium relocation experiences across India's premier destinations.
          </p>
          
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <input 
              type="text" 
              placeholder="Search for a city or state..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-card border border-white/10 focus:border-primary rounded-full py-4 pl-12 pr-6 text-foreground outline-none transition-colors shadow-lg"
            />
          </div>
        </div>

        <div className="space-y-12">
          {states.map(state => (
            <div key={state} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-serif font-bold mb-6 border-b border-white/10 pb-2 text-primary">{state}</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {groupedByState[state].map(city => (
                  <Link key={city.slug} href={`/cities/${city.slug}`}>
                    <GlassCard intensity="light" className="p-4 hover:bg-white/5 transition-colors cursor-pointer group flex items-center gap-3">
                      <MapPin size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="font-medium group-hover:text-primary transition-colors">{city.name}</span>
                    </GlassCard>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          
          {states.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No cities found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
