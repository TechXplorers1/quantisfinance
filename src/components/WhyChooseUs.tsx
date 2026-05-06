import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 25, suffix: "+", title: "Years Experience", desc: "Decades of deep expertise across every financial discipline." },
  { value: 500, suffix: "+", title: "Clients Served", desc: "Businesses of every size trust us with their finances." },
  { value: 98, suffix: "%", title: "Client Retention", desc: "Long-term partnerships built on results and reliability." },
  { value: 15, suffix: "+", title: "Certifications", desc: "Industry-recognized credentials ensuring best practices." },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const WhyChooseUs = () => (
  <section className="py-24 md:py-32 bg-section-alt">
    <div className="container px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left Side — Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Quantis</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-foreground">Numbers That Speak</h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              With over two decades of experience, Quantis Finance has built a reputation for delivering precise, forward-thinking financial strategies across diverse industries.
            </p>
            <p>
              Our clients trust us because we treat their success as our own — combining deep expertise with a personal, hands-on approach that larger firms simply can't match.
            </p>
            <p>
              We are committed to long-term partnerships that drive measurable results, helping businesses navigate complexity with clarity and confidence.
            </p>
            <p>
              From startups to established enterprises, we provide the financial foundation needed for sustainable growth and lasting success.
            </p>
          </div>
        </motion.div>

        {/* Right Side — Stat Blocks */}
        <div className="space-y-0">
          {stats.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`py-7 ${i < stats.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="text-primary font-serif text-4xl md:text-5xl font-bold mb-1">
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <h3 className="text-foreground font-semibold text-lg mb-1">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
