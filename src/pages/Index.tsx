import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import IndustriesSection from "@/components/IndustriesSection";
import CaseStudies from "@/components/CaseStudies";
import WorkShowcase from "@/components/WorkShowcase";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    <Navbar />
    <HeroSection />
    <ServicesSection />
    <WhyChooseUs />
    <IndustriesSection />
    <CaseStudies />
    <WorkShowcase />
    <Testimonials />
    <CTASection />
    <Footer />
  </motion.div>
);

export default Index;
