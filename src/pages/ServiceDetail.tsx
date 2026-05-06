import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) return <NotFound />;

  return (
    <PageLayout>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <service.icon size={32} className="text-primary" />
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">{service.title}</h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">{service.description}</p>
            <Link to="/book-consultation">
              <Button variant="glow" size="lg">Book Consultation <ArrowRight size={18} /></Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-28">
        <div className="container px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Key Benefits</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {service.benefits.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-8">
                <CheckCircle2 size={24} className="text-accent mb-4" />
                <h4 className="font-semibold text-lg mb-2">{b.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container px-6 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Our Process</h2>
          </motion.div>
          <div className="space-y-6">
            {service.process.map((step, i) => (
              <motion.div key={step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-center gap-6">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shrink-0">{i + 1}</div>
                <div className="glass-card p-5 flex-1">
                  <p className="font-medium text-foreground">{step}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="container px-6 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-4">
            {service.faqs.map((faq, i) => (
              <motion.details key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass-card p-6 group cursor-pointer">
                <summary className="font-semibold text-foreground list-none flex justify-between items-center">
                  {faq.q}
                  <span className="text-primary text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-muted-foreground mt-4 leading-relaxed">{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="container px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">Ready to Get Started?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">Let our experts help you with {service.title.toLowerCase()}. Schedule a free consultation today.</p>
          <Link to="/book-consultation">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full font-semibold shadow-lg px-8">Book Consultation <ArrowRight size={18} /></Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default ServiceDetail;
