import { motion } from "framer-motion";
import { ArrowLeft, Monitor, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import monitorImg from "@/assets/monitor-category.jpg";

const equipment = [
  {
    name: "SmallHD Cine 24\" 4K",
    price: "₹4,000/day",
    desc: "Reference-grade 24-inch production monitor with HDR support, 1500 nits brightness, and precision color calibration for critical viewing.",
    specs: ["24\" 4K Display", "HDR / 1500 nits", "Color Calibrated", "SDI & HDMI"],
  },
  {
    name: "Teradek Bolt 4K LT",
    price: "₹5,000/day",
    desc: "Zero-delay wireless video transmission system. 4K HDR capable with up to 1500ft range and AES-256 encryption.",
    specs: ["4K HDR", "Zero Delay", "1500ft Range", "AES Encryption"],
  },
  {
    name: "DJI Ronin 2",
    price: "₹6,000/day",
    desc: "Professional 3-axis gimbal stabilizer supporting camera payloads up to 30 lbs. Smooth cinematic motion with advanced stabilization.",
    specs: ["30 lbs Payload", "3-Axis Stabilizer", "SmoothTrack", "Multiple Modes"],
  },
  {
    name: "Tilta Nucleus-M Follow Focus",
    price: "₹2,000/day",
    desc: "Wireless follow focus system with precise motor control. Multiple channel support for focus, iris, and zoom control.",
    specs: ["Wireless Control", "Multi-Channel", "High Torque Motors", "OLED Display"],
  },
  {
    name: "V-Mount Battery Kit",
    price: "₹1,500/day",
    desc: "Professional V-Mount battery kit with 4x 150Wh batteries and dual charger. Powers cameras, monitors, and accessories reliably.",
    specs: ["150Wh Batteries", "D-Tap Output", "USB Output", "Dual Charger"],
  },
  {
    name: "Wooden Camera UMB-1 Mattebox",
    price: "₹1,000/day",
    desc: "Universal mattebox system compatible with all lens diameters. Includes multiple filter stages and top flag for professional light control.",
    specs: ["Universal Fit", "3 Filter Stages", "Top Flag", "Swing-Away Design"],
  },
];

const MonitoringAccessories = () => {
  return (
    <main>
      <Navbar />
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={monitorImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-primary font-body text-sm mb-8 hover:opacity-80 transition-opacity">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">Our Collection</p>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground">
              MONITORING & <span className="gold-gradient-text">ACCESSORIES</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mt-4 leading-relaxed">
              Essential production accessories including monitors, wireless video, gimbals, follow focus systems, and power solutions.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {equipment.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card rounded-sm overflow-hidden hover-gold group"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={monitorImg} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-1">{item.name}</h3>
                  <p className="text-primary font-heading text-lg font-medium mb-3">{item.price}</p>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {item.specs.map((spec) => (
                      <span key={spec} className="font-body text-xs bg-secondary px-3 py-1 rounded-sm text-secondary-foreground">{spec}</span>
                    ))}
                  </div>
                 <a
                    href={`https://wa.me/919876543210?text=${encodeURIComponent(
                      `Hello, I want a quote for ${Monitor.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 gold-gradient-bg text-primary-foreground font-heading text-sm tracking-wider py-3 rounded-sm hover:opacity-90 transition-opacity uppercase"
                  >
                    <Phone size={14} /> Request Quote
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default MonitoringAccessories;
