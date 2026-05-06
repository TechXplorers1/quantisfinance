import { motion } from "framer-motion";
import { Calculator, ShieldCheck, BookOpen, LineChart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  { icon: Calculator, title: "Tax Planning", slug: "tax-planning", desc: "Strategic tax optimization to minimize liability and maximize returns across all jurisdictions." },
  { icon: ShieldCheck, title: "Audit & Assurance", slug: "audit-assurance", desc: "Comprehensive audit services that ensure compliance and build stakeholder confidence." },
  { icon: BookOpen, title: "Bookkeeping", slug: "bookkeeping", desc: "Precise, technology-driven bookkeeping that keeps your financials clean and current." },
  { icon: LineChart, title: "Financial Consulting", slug: "financial-consulting", desc: "Data-informed advisory to help you make confident decisions and accelerate growth." },
];

const ServicesSection = () => (
  <section id="services" className="py-24 md:py-32 relative">
    <div className="container px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">What We Do</p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">End-to-end financial services designed for modern businesses.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300 cursor-default"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
              <s.icon size={24} className="text-primary" />
            </div>
            <h3 className="font-serif text-xl font-semibold mb-3">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">{s.desc}</p>
            <Link to={`/services/${s.slug}`}>
              <Button variant="ghost" size="sm" className="text-primary px-0 hover:bg-transparent hover:text-primary/80">
                View Details <ArrowRight size={14} />
              </Button>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
