import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="font-body text-sm md:text-base tracking-[0.3em] text-primary uppercase mb-6">
            Singh Cine Equipment
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6">
            <span className="text-foreground">PRECISION.</span>{" "}
            <span className="gold-gradient-text">POWER.</span>{" "}
            <span className="text-foreground">PERFORMANCE.</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Professional Cinema Equipment for Filmmakers Who Demand Excellence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#categories"
            className="gold-gradient-bg text-primary-foreground font-heading text-base tracking-widest px-10 py-4 rounded-sm hover:opacity-90 transition-opacity uppercase"
          >
            Explore Equipment
          </a>
          <a
            href="#contact"
            className="border border-primary/40 text-primary font-heading text-base tracking-widest px-10 py-4 rounded-sm hover:bg-primary/10 transition-all uppercase"
          >
            Request a Quote
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="text-primary/60" size={28} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
