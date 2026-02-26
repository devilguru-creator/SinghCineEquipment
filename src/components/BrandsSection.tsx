import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const brands = ["ARRI", "RED", "Sony", "Canon", "Blackmagic", "DJI", "Zeiss", "Sigma"];

const BrandsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4"></p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            BRANDS WE <span className="gold-gradient-text">WORK WITH</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {brands.map((brand, i) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card rounded-sm p-8 flex items-center justify-center hover-gold group"
            >
              <span className="font-heading text-2xl font-bold text-muted-foreground group-hover:text-primary transition-colors duration-300 tracking-widest">
                {brand}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
