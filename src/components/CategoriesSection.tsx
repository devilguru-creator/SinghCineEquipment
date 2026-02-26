import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

import cameraImg from "@/assets/cinema camera1.jpg";
import lensImg from "@/assets/prenium lense.jpg";
import monitorImg from "@/assets/monitor-category.jpg";

const categories = [
  { name: "Cinema Cameras", image: cameraImg, path: "/cinema-cameras" },
  { name: "Premium Lenses", image: lensImg, path: "/premium-lenses" },
  { name: "Monitoring & Accessories", image: monitorImg, path: "/monitoring-accessories" },
];

const CategoriesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="categories" className="section-padding bg-secondary/30">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">Our Inventory</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            EQUIPMENT <span className="gold-gradient-text">CATEGORIES</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <Link to={cat.path} key={cat.name}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-sm aspect-[4/3] cursor-pointer"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/50 group-hover:bg-background/70 transition-all duration-500" />
                <div className="absolute inset-0 border border-transparent group-hover:border-primary/40 transition-all duration-500 rounded-sm" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <h3 className="font-heading text-2xl font-bold text-foreground tracking-wide group-hover:text-primary transition-colors duration-300 uppercase">
                    {cat.name}
                  </h3>
                  <div className="w-8 h-0.5 gold-gradient-bg mt-3 group-hover:w-16 transition-all duration-500" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
