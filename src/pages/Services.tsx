import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { servicesData } from "@/data/services";
import CTASection from "@/components/CTASection";

const Services = () => (
  <PageLayout>
    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">What We Do</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-muted-foreground text-lg">End-to-end financial services designed for modern businesses.</p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {servicesData.map((s, i) => (
            <motion.div key={s.slug} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="glass-card p-10 group hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <s.icon size={28} className="text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{s.shortDesc}</p>
              <Link to={`/services/${s.slug}`}>
                <Button variant="ghost" className="text-primary px-0 hover:bg-transparent">View Details <ArrowRight size={16} /></Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </PageLayout>
);

export default Services;
