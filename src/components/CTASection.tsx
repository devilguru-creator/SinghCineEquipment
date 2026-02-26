import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CTASection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-primary blur-[120px]" />
      </div>
      <div className="container mx-auto relative z-10 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
            READY TO POWER YOUR<br />
            <span className="gold-gradient-text">NEXT PRODUCTION?</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto mb-10">
            Get in touch with our team for custom rental packages tailored to your production needs.
          </p>
          <a
            href="#contact"
            className="inline-block gold-gradient-bg text-primary-foreground font-heading text-lg tracking-widest px-12 py-4 rounded-sm hover:opacity-90 transition-opacity uppercase"
          >
            Request a Custom Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
