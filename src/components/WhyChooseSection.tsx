import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Settings, Clock, Truck, Headphones, Building2 } from "lucide-react";

const reasons = [
  { icon: Settings, title: "Industry-Standard Gear", desc: "Only the finest equipment from world-renowned manufacturers." },
  { icon: Clock, title: "Competitive Rental Packages", desc: "Flexible pricing tailored to productions of every scale." },
  { icon: Truck, title: "On-Time Delivery", desc: "Reliable logistics ensuring your gear arrives when you need it." },
  { icon: Headphones, title: "Technical Support", desc: "Expert technicians available to assist throughout your production." },
  { icon: Building2, title: "Trusted by Production Houses", desc: "The go-to partner for studios and agencies across the country." },
];

const WhyChooseSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" className="section-padding bg-background">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">Our Advantage</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            WHY CHOOSE <span className="gold-gradient-text">SINGH CINE EQUIPMENT</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mx-auto mb-5 group-hover:border-primary transition-colors">
                <r.icon size={28} className="text-primary" />
              </div>
              <h3 className="font-heading text-base font-semibold text-foreground mb-2 uppercase">{r.title}</h3>
              <p className="font-body text-muted-foreground text-sm">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
