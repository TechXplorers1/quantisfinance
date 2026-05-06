import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const cases = [
  { title: "HealthTech Startup", metric: "40% tax savings", desc: "Restructured entity to optimize R&D credits and state tax exposure.", tag: "Healthcare", slug: "healthtech-startup" },
  { title: "Real Estate Portfolio", metric: "$2.3M preserved", desc: "Implemented 1031 exchange strategy across multi-state properties.", tag: "Real Estate", slug: "real-estate-portfolio" },
  { title: "SaaS Scale-Up", metric: "3x growth support", desc: "Full financial operations from Series A through international expansion.", tag: "Startups", slug: "saas-scale-up" },
];

const CaseStudies = () => (
  <section id="case-studies" className="py-24 md:py-32 bg-section-alt">
    <div className="container px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Results</p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Case Studies</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">Real outcomes for real businesses.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {cases.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300"
          >
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{c.tag}</span>
            <h3 className="font-serif text-2xl font-bold mt-5 mb-1 flex items-center gap-2">
              {c.title} <ArrowUpRight size={18} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <div className="text-gradient font-serif text-3xl font-bold my-3">{c.metric}</div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">{c.desc}</p>
            <Link to={`/case-studies/${c.slug}`}>
              <Button variant="ghost" size="sm" className="text-primary px-0 hover:bg-transparent">
                View Case Study <ArrowUpRight size={14} />
              </Button>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CaseStudies;
