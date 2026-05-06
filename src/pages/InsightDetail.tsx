import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { posts } from "./Insights";
import NotFound from "./NotFound";

const articleContent: Record<string, string[]> = {
  "tax-planning-strategies-2026": [
    "Tax planning is an essential part of financial management for businesses of all sizes. As we move into 2026, several key strategies can help organizations minimize their tax burden while remaining fully compliant with regulations.",
    "One of the most impactful strategies is maximizing available deductions and credits. Many businesses leave money on the table by not taking full advantage of R&D tax credits, depreciation schedules, and industry-specific incentives.",
    "Entity structure optimization is another critical area. The right business structure can significantly impact your effective tax rate. Whether you operate as an S-Corp, C-Corp, LLC, or partnership, each structure has distinct tax implications that should be evaluated annually.",
    "International tax planning has become increasingly important as businesses expand globally. Transfer pricing, treaty benefits, and foreign tax credits all require careful attention to avoid double taxation while maintaining compliance.",
    "Finally, timing strategies around income recognition and expense acceleration can provide meaningful tax benefits. Working with a qualified tax professional to implement these strategies throughout the year — not just at year-end — is crucial for optimal results.",
  ],
  "startup-financial-mistakes": [
    "Starting a business is exciting, but financial missteps in the early stages can have lasting consequences. Here are five common mistakes that startups must avoid to build a strong financial foundation.",
    "Mistake #1: Mixing personal and business finances. This creates accounting nightmares, complicates tax filing, and can jeopardize your limited liability protection. Establish separate business accounts from day one.",
    "Mistake #2: Ignoring cash flow management. Revenue is not the same as cash flow. Many profitable startups fail because they run out of cash. Implement a 13-week cash flow forecast and update it weekly.",
    "Mistake #3: Delaying financial infrastructure. Waiting until you have 'enough revenue' to set up proper accounting systems creates a mountain of catch-up work. Start with cloud-based bookkeeping from the beginning.",
    "Mistake #4: Underestimating tax obligations. Quarterly estimated tax payments, payroll taxes, and sales tax compliance can surprise founders. Work with a tax professional to understand your obligations early.",
  ],
};

const InsightDetail = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <NotFound />;

  const content = articleContent[slug!] || [
    "This article provides in-depth analysis and expert perspectives on " + post.title.toLowerCase() + ".",
    "Our team of financial experts has compiled key insights and actionable strategies to help you make informed decisions in this area.",
    "Contact us to learn more about how these insights can be applied to your specific business situation.",
  ];

  const relatedPosts = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <PageLayout>
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
              <ArrowLeft size={16} /> Back to Insights
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{post.category}</span>
              <span className="text-xs text-muted-foreground">{post.date}</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
            <p className="text-muted-foreground text-lg">{post.excerpt}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container px-6 max-w-3xl">
          <img src={post.image} alt={post.title} className="w-full rounded-2xl shadow-md mb-12 aspect-[2/1] object-cover" />
          <div className="prose prose-lg max-w-none">
            {content.map((p, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="text-muted-foreground leading-relaxed mb-6">
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 md:py-24 bg-section-alt">
        <div className="container px-6">
          <h2 className="font-serif text-3xl font-bold mb-10 text-center">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((rp) => (
              <Link key={rp.slug} to={`/insights/${rp.slug}`} className="glass-card block overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                <img src={rp.image} alt={rp.title} className="w-full aspect-[3/2] object-cover" />
                <div className="p-5">
                  <h4 className="font-serif font-bold group-hover:text-primary transition-colors">{rp.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{rp.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default InsightDetail;
