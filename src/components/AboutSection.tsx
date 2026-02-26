import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Award, Film } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">About Us</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            YOUR TRUSTED <span className="gold-gradient-text">SHOOTING PARTNER</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg leading-relaxed">
            Singh Cine Equipment is a reliable provider of professional shooting equipment for films, music videos, commercials, and digital content.
             We specialize in supplying high-quality, industry-standard cinema gear to filmmakers, production houses, and studios. With a strong commitment to performance and reliability, 
             we ensure you get the right equipment to execute your vision flawlessly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Film,
              title: "Professional Equipment Supply",
              desc: "We provide top-tier camera models from globally trusted brands like ARRI, RED, and Sony — built for cinematic storytelling and high-performance production.",
            },
            {
              icon: Shield,
              title: "Maintained & Ready to Shoot",
              desc: "Every camera and accessory is thoroughly maintained, calibrated, and tested to ensure flawless results on set.",
            },
            {
              icon: Award,
              title: "Reliable Support",
              desc: "Relied upon by directors, DOPs, and production teams who demand reliability, image quality, and uncompromising performance.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="glass-card rounded-sm p-8 text-center hover-gold"
            >
              <div className="w-14 h-14 rounded-full gold-gradient-bg flex items-center justify-center mx-auto mb-6">
                <item.icon size={24} className="text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{item.title}</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
