import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import cameraImg from "@/assets/Alexa-Mini-LF.jpg";
import lensImg from "@/assets/lense.jpg";
import cameraImg1 from "@/assets/alexa 35 xtreme.png";
import cameraImg3 from "@/assets/ARRI-ALEXA-35.jpg";

const products = [
  {
    name: "ARRI ALEXA Mini LF",
    image: cameraImg,
    price: "₹15,000/day",
    desc: "Large-format cinema camera with ARRI color science. 4.5K resolution, internal NDs.",
  },
  {
    name: "Zeiss Supreme Prime Set",
    image: lensImg,
    price: "₹12,000/day",
    desc: "Full-frame cinema primes. T1.5 aperture, stunning bokeh, consistent color rendering.",
  },
  {
    name: "ARRI Alexa 35 Xtreme",
    image: cameraImg1,
    price: "₹5,000/day",
    desc: "4.6K Super 35 cinema camera. 17 stops dynamic range, up to 660 fps high-speed capture, legendary ARRI color science.",
  },
  {
    name: "ARRI Alexa 35",
    image: cameraImg3,
    price: "₹4,000/day",
    desc: "ARRI ALEXA 35 – 4.6K Super 35 cinema camera with 17 stops dynamic range, 4K/120 fps recording, enhanced sensitivity and rich ARRI color science.",
  },
];

const FeaturedSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="featured" className="section-padding bg-background">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">Top Picks</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            FEATURED <span className="gold-gradient-text">EQUIPMENT</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card rounded-sm overflow-hidden group hover-gold"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground mb-1">{p.name}</h3>
                <p className="text-primary font-heading text-base font-medium mb-3">{p.price}</p>
                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-5">{p.desc}</p>
                <a
                  href="#contact"
                  className="block text-center gold-gradient-bg text-primary-foreground font-heading text-sm tracking-wider py-2.5 rounded-sm hover:opacity-90 transition-opacity uppercase"
                >
                  Request Quote
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
