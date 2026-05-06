import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Quote } from "lucide-react";
import { caseStudiesData } from "@/data/caseStudies";
import NotFound from "./NotFound";

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const cs = caseStudiesData.find((c) => c.slug === slug);

  if (!cs) return <NotFound />;

  return (
    <PageLayout>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{cs.tag}</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-4">{cs.title}</h1>
              <div className="text-gradient font-serif text-4xl font-bold mb-6">{cs.metric}</div>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">{cs.shortDesc}</p>
              <Link to="/book-consultation">
                <Button variant="glow" size="lg">Book Consultation <ArrowRight size={18} /></Button>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <img src={cs.heroImage} alt={cs.title} className="rounded-2xl shadow-lg w-full object-cover aspect-[16/10]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Client */}
      <section className="py-20 md:py-28">
        <div className="container px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-3xl font-bold mb-6">About the Client</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">{cs.client}</p>
          </motion.div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container px-6 max-w-4xl grid md:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-2xl font-bold mb-4">The Challenge</h2>
            <p className="text-muted-foreground leading-relaxed">{cs.problem}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h2 className="font-serif text-2xl font-bold mb-4">Our Solution</h2>
            <p className="text-muted-foreground leading-relaxed">{cs.solution}</p>
          </motion.div>
        </div>
      </section>

      {/* Images */}
      <section className="py-20 md:py-28">
        <div className="container px-6 max-w-5xl">
          <h2 className="font-serif text-3xl font-bold mb-10 text-center">Work Showcase</h2>
          <div className="grid grid-cols-2 gap-4">
            {cs.images.map((img, i) => (
              <motion.img key={i} src={img} alt={`${cs.title} showcase ${i + 1}`} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-xl shadow-md w-full object-cover aspect-[3/2]" />
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container px-6 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold mb-10 text-center">Results</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {cs.results.map((r, i) => (
              <motion.div key={r.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-8 text-center">
                <div className="text-gradient font-serif text-4xl font-bold mb-2">{r.value}</div>
                <p className="text-muted-foreground text-sm">{r.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {cs.testimonial && (
        <section className="py-20 md:py-28">
          <div className="container px-6 max-w-3xl">
            <div className="glass-card p-10 md:p-14 relative text-center">
              <Quote size={48} className="absolute top-6 left-6 text-primary/10" />
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90 mb-6 italic">"{cs.testimonial.text}"</p>
              <p className="font-semibold">{cs.testimonial.name}</p>
              <p className="text-sm text-muted-foreground">{cs.testimonial.role}</p>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="container px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">Ready to Achieve Similar Results?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">Let's discuss how Quantis can transform your financial operations.</p>
          <Link to="/book-consultation">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full font-semibold shadow-lg px-8">Book Consultation <ArrowRight size={18} /></Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default CaseStudyDetail;
