import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { caseStudiesData } from "@/data/caseStudies";
import CTASection from "@/components/CTASection";

const CaseStudies = () => (
  <PageLayout>
    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Results</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Case Studies</h1>
          <p className="text-muted-foreground text-lg">Real outcomes for real businesses.</p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {caseStudiesData.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <Link to={`/case-studies/${c.slug}`} className="glass-card p-8 block group hover:-translate-y-2 transition-all duration-300">
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{c.tag}</span>
                <h3 className="font-serif text-2xl font-bold mt-5 mb-1 flex items-center gap-2">
                  {c.title} <ArrowUpRight size={18} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <div className="text-gradient font-serif text-3xl font-bold my-3">{c.metric}</div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{c.shortDesc}</p>
                <Button variant="ghost" size="sm" className="text-primary px-0 hover:bg-transparent">View Case Study <ArrowUpRight size={14} /></Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </PageLayout>
);

export default CaseStudies;
