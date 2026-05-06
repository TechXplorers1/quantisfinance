import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => (
  <section className="py-24 md:py-32 bg-primary relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-foreground/20 blur-3xl" />
    </div>

    <div className="container px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
          Ready to Transform Your Finances?
        </h2>
        <p className="text-primary-foreground/80 text-lg mb-10 leading-relaxed">
          Schedule a free consultation with our experts and discover how Quantis can streamline your financial strategy.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/book-consultation">
            <Button variant="cta-white" size="lg">
              Book Free Consultation <ArrowRight size={18} />
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="cta-outline-white" size="lg">
              Contact Us
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
