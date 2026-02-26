import { motion } from "framer-motion";
import { ArrowLeft, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import lensImg from "@/assets/lens-category.jpg";

const lenses = [
  {
    name: "Zeiss Supreme Prime Set",
    price: "₹12,000/day",
    desc: "Full-frame cinema primes with T1.5 aperture. Stunning bokeh, consistent color rendering, and minimal breathing across all focal lengths.",
    specs: ["T1.5 Aperture", "Full Frame Coverage", "Minimal Breathing", "PL Mount"],
  },
  {
    name: "ARRI Signature Primes",
    price: "₹14,000/day",
    desc: "Large-format cinema primes designed for the ALEXA LF. Creamy skin tones, beautiful flares, and exceptional sharpness.",
    specs: ["T1.8 Aperture", "Large Format", "LPL Mount", "16 Lens Set Available"],
  },
  {
    name: "Cooke S7/i Full Frame",
    price: "₹10,000/day",
    desc: "The legendary 'Cooke Look' in a full-frame prime. Warm, organic images with natural skin tones and /i Technology metadata.",
    specs: ["T2.0 Aperture", "Full Frame", "/i Technology", "PL Mount"],
  },
  {
    name: "Angénieux EZ Zoom Series",
    price: "₹8,000/day",
    desc: "Versatile cinema zoom lenses with interchangeable rear groups for S35 and FF coverage. Exceptional optical quality.",
    specs: ["Dual Format S35/FF", "Servo Zoom Ready", "PL Mount", "Wide Zoom Range"],
  },
  {
    name: "Canon CN-E Primes",
    price: "₹6,000/day",
    desc: "Cinema EF-mount primes with Canon color science. 4K+ resolving power with smooth focus and iris transitions.",
    specs: ["T1.3 Aperture", "Super 35", "EF Mount", "11-Blade Iris"],
  },
  {
    name: "Sigma Cine FF High Speed",
    price: "₹5,000/day",
    desc: "Full-frame high-speed primes offering exceptional value. T1.5 aperture with outstanding optical performance and build quality.",
    specs: ["T1.5 Aperture", "Full Frame", "PL/EF Mount", "Art Series Quality"],
  },
];

const PremiumLenses = () => {
  return (
    <main>
      <Navbar />
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={lensImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-primary font-body text-sm mb-8 hover:opacity-80 transition-opacity">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">Our Collection</p>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground">
              PREMIUM <span className="gold-gradient-text">LENSES</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mt-4 leading-relaxed">
              World-class cinema lenses from top manufacturers. Every lens is carefully inspected, calibrated, and ready for production.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lenses.map((lens, i) => (
              <motion.div
                key={lens.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card rounded-sm overflow-hidden hover-gold group"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={lensImg} alt={lens.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-1">{lens.name}</h3>
                  <p className="text-primary font-heading text-lg font-medium mb-3">{lens.price}</p>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">{lens.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {lens.specs.map((spec) => (
                      <span key={spec} className="font-body text-xs bg-secondary px-3 py-1 rounded-sm text-secondary-foreground">{spec}</span>
                    ))}
                  </div>
                 <a
                  href={`https://wa.me/919876543210?text=${encodeURIComponent(
                    `Hello, I want a quote for ${lens.name}.`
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

export default PremiumLenses;
