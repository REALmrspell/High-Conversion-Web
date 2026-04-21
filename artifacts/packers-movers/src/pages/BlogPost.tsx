import { useRoute } from "wouter";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { blogPosts } from "@/data/blog";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;
  const post = blogPosts.find(p => p.slug === slug) || blogPosts[0];

  useDocumentMeta({
    title: `${post.title} | Maharaj Movers Journal`,
    description: post.excerpt,
  });

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium">
          <ArrowLeft size={16} /> Back to Journal
        </Link>
        
        <article className="max-w-4xl mx-auto">
          <div className="flex items-center gap-6 text-sm text-primary font-mono uppercase tracking-wider mb-6">
            <span className="flex items-center gap-2"><Calendar size={16} /> {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span className="flex items-center gap-2"><User size={16} /> {post.author}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-10 leading-tight">
            {post.title}
          </h1>
          
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full aspect-video md:aspect-[21/9] object-cover rounded-3xl mb-12 shadow-2xl border border-white/10"
          />
          
          <div className="prose prose-invert prose-lg max-w-none prose-p:text-muted-foreground prose-headings:font-serif prose-a:text-primary hover:prose-a:text-primary/80">
            <p className="lead text-xl text-foreground font-medium mb-8">
              {post.excerpt}
            </p>
            <p>
              Moving a household is traditionally viewed as a stressful, chaotic endeavor. 
              However, with the right preparation and professional assistance, it can be a seamless transition. 
              In this comprehensive guide, we explore the industry standards for premium relocation and how 
              you can ensure your valuable possessions remain secure throughout the journey.
            </p>
            <h3>The Importance of Custom Crating</h3>
            <p>
              When dealing with fine art, antique furniture, or delicate electronics, standard cardboard boxes 
              simply do not offer adequate protection. Custom wooden crating provides a rigid exterior shell 
              that prevents crushing, while interior foam padding absorbs shock and vibration during transit.
            </p>
            <ul>
              <li>Measure items accurately to create snug-fitting crates.</li>
              <li>Utilize climate-controlled materials for sensitive pieces.</li>
              <li>Clearly label the orientation and fragility of each crate.</li>
            </ul>
            <h3>Understanding Transit Insurance</h3>
            <p>
              Even with the best packing techniques, unpredictable events can occur on the road. 
              Comprehensive transit insurance is not an optional extra; it is a vital component of a secure move. 
              Ensure you understand the difference between declared value coverage and full replacement value.
            </p>
            <blockquote>
              "A premium move is defined not just by the speed of delivery, but by the condition of the items upon arrival."
            </blockquote>
            <p>
              Whether you are moving across town or across the country, investing in a reputable, premium packing 
              and moving service guarantees peace of mind. Contact our concierge team today to discuss your specific relocation needs.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
