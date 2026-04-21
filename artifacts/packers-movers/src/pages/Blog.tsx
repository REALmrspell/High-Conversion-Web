import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Link } from "wouter";
import { blogPosts } from "@/data/blog";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrowRight, Calendar } from "lucide-react";

export default function Blog() {
  useDocumentMeta({
    title: "Relocation Journal & Moving Tips | Maharaj Movers",
    description: "Expert advice on premium relocations, packing fragile items, moving costs in India, and real estate trends.",
  });

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">The Relocation Journal</h1>
          <p className="text-xl text-muted-foreground">
            Insights, guides, and expert advice for a flawless moving experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <Link key={i} href={`/blog/${post.slug}`}>
              <GlassCard intensity="light" className="group h-full flex flex-col cursor-pointer overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                <div className="aspect-video w-full overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-primary mb-4 font-mono uppercase tracking-wider">
                    <Calendar size={14} />
                    {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground mt-auto">
                    Read Article <ArrowRight size={16} className="text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
