import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Rocket, HeartPulse, Building2, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import CTASection from "@/components/CTASection";

const industries = [
  { icon: Rocket, slug: "startups", title: "Startups", desc: "From seed stage to Series C, we provide the financial infrastructure startups need to scale confidently. Our team understands venture-backed businesses and the unique challenges of rapid growth.", features: ["Financial modeling & forecasting", "Investor-ready reporting", "R&D tax credit optimization", "ASC 606 revenue recognition"] },
  { icon: HeartPulse, slug: "healthcare", title: "Healthcare", desc: "Specialized accounting for medical practices, health-tech companies, and healthcare organizations. We navigate the complex regulatory landscape so you can focus on patient care.", features: ["HIPAA-compliant financial systems", "Practice management accounting", "Medical billing optimization", "Healthcare tax incentives"] },
  { icon: Building2, slug: "real-estate", title: "Real Estate", desc: "Comprehensive financial services for property investors, developers, and REITs. Our expertise spans residential, commercial, and mixed-use portfolios across multiple jurisdictions.", features: ["1031 exchange strategy", "Cost segregation studies", "Multi-entity structuring", "Portfolio performance analytics"] },
  { icon: Briefcase, slug: "smes", title: "SMEs", desc: "Scalable financial solutions tailored for small and medium enterprises. We grow with your business, providing the right level of support at every stage.", features: ["Cloud-based bookkeeping", "Cash flow management", "Growth advisory", "Tax-efficient structuring"] },
];

const Industries = () => (
  <PageLayout>
    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Industries</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Sectors We Serve</h1>
          <p className="text-muted-foreground text-lg">Deep domain expertise across high-growth industries.</p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container px-6">
        <div className="space-y-12">
          {industries.map((ind, i) => (
            <motion.div key={ind.slug} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="glass-card p-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <ind.icon size={28} className="text-primary" />
                </div>
                <h3 className="font-serif text-3xl font-bold mb-4">{ind.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{ind.desc}</p>
                <Link to={`/industries/${ind.slug}`}>
                  <Button variant="ghost" className="text-primary px-0 hover:bg-transparent">Learn More <ArrowRight size={16} /></Button>
                </Link>
              </div>
              <div className="space-y-3">
                {ind.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 text-foreground">
                    <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
                    <span className="text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </PageLayout>
);

export default Industries;
