import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import CTASection from "@/components/CTASection";

const posts = [
  { slug: "tax-planning-strategies-2026", title: "Top Tax Planning Strategies for 2026", category: "Tax", date: "Mar 15, 2026", excerpt: "Discover the most effective tax strategies to minimize liability and maximize returns in the current fiscal year.", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop" },
  { slug: "startup-financial-mistakes", title: "5 Financial Mistakes Startups Must Avoid", category: "Startups", date: "Mar 8, 2026", excerpt: "Common financial pitfalls that can derail growing companies and how to avoid them with proper planning.", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop" },
  { slug: "real-estate-tax-optimization", title: "Real Estate Tax Optimization Guide", category: "Real Estate", date: "Feb 28, 2026", excerpt: "A comprehensive guide to tax optimization strategies for real estate investors and property managers.", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop" },
  { slug: "audit-preparation-checklist", title: "The Ultimate Audit Preparation Checklist", category: "Audit", date: "Feb 20, 2026", excerpt: "Everything you need to prepare for a smooth and successful audit process.", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop" },
  { slug: "cloud-accounting-benefits", title: "Why Cloud Accounting Is the Future", category: "Technology", date: "Feb 12, 2026", excerpt: "How cloud-based accounting solutions are transforming financial management for modern businesses.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop" },
  { slug: "fractional-cfo-guide", title: "Do You Need a Fractional CFO?", category: "Advisory", date: "Feb 5, 2026", excerpt: "Understanding when a fractional CFO makes sense and how to get the most from this strategic partnership.", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop" },
];

export { posts };

const Insights = () => (
  <PageLayout>
    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Blog</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Insights</h1>
          <p className="text-muted-foreground text-lg">Expert perspectives on finance, tax, and business strategy.</p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div key={post.slug} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
              <Link to={`/insights/${post.slug}`} className="glass-card block overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                <img src={post.image} alt={post.title} className="w-full aspect-[3/2] object-cover" />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{post.category}</span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{post.excerpt}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </PageLayout>
);

export default Insights;
