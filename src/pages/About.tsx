import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Award, Target, Eye, Users, Shield, Clock } from "lucide-react";

const team = [
  { name: "David Chen", role: "Managing Partner", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
  { name: "Sarah Mitchell", role: "Tax Director", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
  { name: "James Cooper", role: "Audit Lead", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" },
  { name: "Maria Santos", role: "Advisory Partner", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop" },
];

const milestones = [
  { year: "2001", event: "Founded in New York City" },
  { year: "2008", event: "Expanded to 50+ enterprise clients" },
  { year: "2015", event: "Launched digital advisory practice" },
  { year: "2020", event: "500+ clients across 4 industries" },
  { year: "2025", event: "AI-powered financial intelligence platform" },
];

const About = () => (
  <PageLayout>
    {/* Hero */}
    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">About Us</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Built on Trust. Driven by Excellence.</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">For over two decades, Quantis Finance has helped businesses navigate financial complexity with clarity, precision, and strategic foresight.</p>
        </motion.div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-20 md:py-28">
      <div className="container px-6 grid md:grid-cols-2 gap-12">
        {[
          { icon: Target, title: "Our Mission", text: "To empower businesses with financial clarity and strategic insight, enabling confident decision-making and sustainable growth." },
          { icon: Eye, title: "Our Vision", text: "To be the most trusted financial advisory partner for modern businesses, setting the standard for innovation in professional services." },
        ].map((item, i) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="glass-card p-10">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <item.icon size={28} className="text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-4">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Team */}
    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Leadership</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">Meet Our Team</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="glass-card p-6 text-center group hover:-translate-y-1 transition-all duration-300">
              <img src={m.img} alt={m.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
              <h4 className="font-semibold text-foreground">{m.name}</h4>
              <p className="text-sm text-muted-foreground">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20 md:py-28">
      <div className="container px-6 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Journey</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">Milestones</h2>
        </motion.div>
        <div className="space-y-8">
          {milestones.map((m, i) => (
            <motion.div key={m.year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex gap-6 items-start">
              <div className="text-primary font-serif text-2xl font-bold min-w-[80px]">{m.year}</div>
              <div className="flex-1 glass-card p-5">
                <p className="text-foreground">{m.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Certifications */}
    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold">Certifications & Achievements</h2>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { icon: Award, label: "CPA Certified" },
            { icon: Shield, label: "SOC 2 Compliant" },
            { icon: Users, label: "AICPA Member" },
          ].map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center">
              <c.icon size={32} className="text-primary mx-auto mb-3" />
              <p className="font-semibold text-foreground">{c.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default About;
