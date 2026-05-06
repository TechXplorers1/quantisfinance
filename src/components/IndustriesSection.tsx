import { motion } from "framer-motion";
import { Rocket, HeartPulse, Building2, Briefcase } from "lucide-react";

const industries = [
  { icon: Rocket, title: "Startups", desc: "Seed to Series C financial strategy and compliance." },
  { icon: HeartPulse, title: "Healthcare", desc: "Specialized accounting for medical practices and health-tech." },
  { icon: Building2, title: "Real Estate", desc: "Property portfolio management, 1031 exchanges, and tax strategy." },
  { icon: Briefcase, title: "SMEs", desc: "Scalable financial solutions tailored for growing businesses." },
];

const IndustriesSection = () => {
  const StartupIcon = industries[0].icon;
  const SMEIcon = industries[3].icon;

  return (
    <section id="industries" className="py-24 md:py-32">
      <div className="container px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Industries</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Sectors We Serve</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>With deep domain expertise across high-growth industries, we deliver tailored financial solutions that address your specific challenges.</p>
              <p>Our team understands the nuances of each sector — from regulatory requirements to growth dynamics — ensuring strategies that truly fit your business.</p>
              <p>Whether you're a startup navigating your first audit or a real estate firm optimizing a multi-state portfolio, we bring precision and insight.</p>
            </div>
          </motion.div>

          <div className="lg:col-span-3 grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="col-span-2 glass-card p-8 group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <StartupIcon size={24} className="text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-2">{industries[0].title}</h3>
              <p className="text-muted-foreground">{industries[0].desc}</p>
            </motion.div>

            {industries.slice(1, 3).map((ind, i) => {
              const Icon = ind.icon;
              return (
                <motion.div
                  key={ind.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (i + 1) * 0.1 }}
                  className="glass-card p-6 group hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold mb-2">{ind.title}</h3>
                  <p className="text-muted-foreground text-sm">{ind.desc}</p>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="col-span-2 glass-card p-6 group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <SMEIcon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold mb-1">{industries[3].title}</h3>
                  <p className="text-muted-foreground text-sm">{industries[3].desc}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
