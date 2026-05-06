import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Rocket, HeartPulse, Building2, Briefcase } from "lucide-react";
import NotFound from "./NotFound";

const industriesData = [
  {
    slug: "startups",
    icon: Rocket,
    title: "Startups",
    desc: "We understand the unique financial needs of venture-backed startups. From entity formation to IPO readiness, our team provides the strategic financial guidance founders need.",
    challenges: ["Managing burn rate and runway", "Investor reporting requirements", "Complex equity compensation", "Multi-state tax nexus"],
    solutions: ["Fractional CFO services", "Investor-ready financials", "409A valuations support", "R&D tax credit maximization"],
  },
  {
    slug: "healthcare",
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Healthcare organizations face unique regulatory and financial challenges. Our specialized team brings deep industry knowledge to help you maintain compliance while optimizing financial performance.",
    challenges: ["Complex regulatory environment", "Revenue cycle management", "Multi-provider compensation", "HIPAA compliance costs"],
    solutions: ["Regulatory compliance accounting", "Practice profitability analysis", "Compensation benchmarking", "Healthcare-specific tax strategies"],
  },
  {
    slug: "real-estate",
    icon: Building2,
    title: "Real Estate",
    desc: "From individual investors to large REITs, we provide comprehensive financial services tailored to the real estate industry's unique requirements and opportunities.",
    challenges: ["Capital gains management", "Multi-entity complexity", "Property-level reporting", "Cross-state compliance"],
    solutions: ["1031 exchange planning", "Cost segregation studies", "Entity structuring", "Portfolio performance reporting"],
  },
  {
    slug: "smes",
    icon: Briefcase,
    title: "SMEs",
    desc: "Small and medium enterprises are the backbone of the economy. We provide scalable, cost-effective financial solutions that grow with your business.",
    challenges: ["Limited financial resources", "Cash flow volatility", "Growth planning", "Compliance burden"],
    solutions: ["Cloud bookkeeping", "Cash flow forecasting", "Growth advisory", "Compliance automation"],
  },
];

const IndustryDetail = () => {
  const { slug } = useParams();
  const industry = industriesData.find((i) => i.slug === slug);

  if (!industry) return <NotFound />;

  return (
    <PageLayout>
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <industry.icon size={32} className="text-primary" />
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">{industry.title}</h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">{industry.desc}</p>
            <Link to="/book-consultation">
              <Button variant="glow" size="lg">Book Consultation <ArrowRight size={18} /></Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container px-6 grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <h2 className="font-serif text-2xl font-bold mb-6">Industry Challenges</h2>
            <div className="space-y-4">
              {industry.challenges.map((c) => (
                <div key={c} className="glass-card p-5 flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-destructive shrink-0" />
                  <span className="text-foreground text-sm">{c}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold mb-6">Our Solutions</h2>
            <div className="space-y-4">
              {industry.solutions.map((s) => (
                <div key={s} className="glass-card p-5 flex items-center gap-4">
                  <CheckCircle2 size={18} className="text-accent shrink-0" />
                  <span className="text-foreground text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-primary">
        <div className="container px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">Ready to Get Started?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8">Let us help you navigate the financial complexities of the {industry.title.toLowerCase()} industry.</p>
          <Link to="/book-consultation">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full font-semibold shadow-lg px-8">Book Consultation <ArrowRight size={18} /></Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default IndustryDetail;
