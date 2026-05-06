import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  { name: "Sarah Chen", role: "CEO, MedVault", text: "Quantis transformed our financial operations. Their proactive approach saved us significant tax exposure during our Series B." },
  { name: "Marcus Rivera", role: "CFO, Apex Properties", text: "The team's expertise in real estate accounting is unmatched. They've been instrumental in our portfolio growth strategy." },
  { name: "Emily Lawson", role: "Founder, NexGen SaaS", text: "From bookkeeping to strategic advisory — Quantis scales with us. They feel like an extension of our team." },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setCurrent((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, [paused]);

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
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">Client Voices</h2>
        </motion.div>

        <div
          className="max-w-3xl mx-auto glass-card p-10 md:p-14 relative min-h-[250px] flex items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Quote size={48} className="absolute top-6 left-6 text-primary/10" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90 mb-8 italic">
                "{testimonials[current].text}"
              </p>
              <p className="font-semibold text-foreground">{testimonials[current].name}</p>
              <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-primary w-6" : "bg-border"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
