import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "HealthTech Financial Audit",
    category: "Healthcare",
    desc: "Complete financial restructuring and audit for a Series B health startup.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
    slug: "healthtech-startup",
  },
  {
    title: "Real Estate Tax Strategy",
    category: "Real Estate",
    desc: "Multi-state 1031 exchange implementation preserving $2.3M.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    slug: "real-estate-portfolio",
  },
  {
    title: "SaaS Growth Advisory",
    category: "Startups",
    desc: "End-to-end financial operations from Series A to international expansion.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    slug: "saas-scale-up",
  },
  {
    title: "SME Bookkeeping Overhaul",
    category: "SMEs",
    desc: "Modernised bookkeeping systems for a growing retail chain.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    slug: "healthtech-startup",
  },
  {
    title: "Compliance Dashboard",
    category: "Healthcare",
    desc: "Built real-time compliance tracking for a medical network.",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
    slug: "healthtech-startup",
  },
  {
    title: "Startup Valuation Model",
    category: "Startups",
    desc: "Financial modelling that secured $12M in venture funding.",
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&h=400&fit=crop",
    slug: "saas-scale-up",
  },
  {
    title: "Portfolio Risk Analysis",
    category: "Real Estate",
    desc: "Comprehensive risk assessment across a 40-property portfolio.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop",
    slug: "real-estate-portfolio",
  },
];

const WorkShowcase = () => {
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  return (
    <section className="py-24 md:py-32">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Work</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">Our Work in Action</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">A closer look at real results delivered for our clients.</p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${
                i === 0 ? "lg:row-span-2 lg:col-span-1" : ""
              }`}
              onClick={() => setSelected(p)}
            >
              <img
                src={p.image}
                alt={p.title}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  i === 0 ? "h-64 md:h-full" : "h-56 md:h-64"
                }`}
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-all duration-300 flex items-end p-6">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-xs font-semibold text-primary-foreground/80 bg-primary/80 px-2 py-1 rounded-full">{p.category}</span>
                  <h3 className="text-primary-foreground font-serif text-lg font-bold mt-2">{p.title}</h3>
                  <p className="text-primary-foreground/80 text-sm mt-1">{p.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal / Lightbox */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-card rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img src={selected.image} alt={selected.title} className="w-full h-64 md:h-80 object-cover" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-full p-2 hover:bg-card transition-colors"
              >
                <X size={18} className="text-foreground" />
              </button>
            </div>
            <div className="p-8">
              <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{selected.category}</span>
              <h3 className="font-serif text-2xl font-bold mt-4 mb-2 text-foreground">{selected.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{selected.desc}</p>
              <Link
                to={`/case-studies/${selected.slug}`}
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                View Full Case Study →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default WorkShowcase;
