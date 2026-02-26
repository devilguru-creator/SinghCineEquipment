import { motion } from "framer-motion";
import { ArrowLeft, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import cameraImg from "@/assets/camera-category.jpg";
{/* CAMERA IMAGE  */}
import xtreme35 from "@/cinema camera/alexa 35 xtreme.png";
import alexa35 from "@/cinema camera/ARRI-ALEXA-35.jpg"; 
import Alexalf from "@/cinema camera/ALEXA LF.jpg"; 
import minilf from "@/cinema camera/Alexa-Mini-LF.jpg"; 
import venice2 from "@/cinema camera/venice-2.jpg"; 
import venice1 from "@/cinema camera/sony-venice-rialto.jpg"; 
import raptor from "@/cinema camera/RED RAPTOR.jpg"; 


const cameras = [
  {
    name: "ARRI Alexa 35 Xtreme",
    price: "₹15,000/day",
    desc: "Alexa 35 Xtreme cinema camera with ARRI’s acclaimed image quality and color science. 4.6K Super35 sensor with 17 stops of dynamic range, high-speed capture up to 660 fps, efficient ARRICORE codec, and rugged design for versatile professional production.",
    specs: ["4.6K Super35 Sensor", "ARRI Color Science", "High-Speed Recording up to 660 fps", "17 Stops Dynamic Range"],
    image: xtreme35
  },
  {
    name: "ARRI Alexa Super 35",
    price: "₹18,000/day",
    desc: "Super35 cinema camera with ARRI’s acclaimed image quality and color science. 4.6K Super35 sensor with 17 stops of dynamic range, high-speed capture up to 660 fps, efficient ARRICORE codec, and rugged design for versatile professional production.",
    specs: ["Super35 Sensor Format", "ARRI Color Science", "High Frame Rate Capability", "Wide Dynamic Range"],
     image: alexa35
  },
  {
    name: "ARRI Alexa LF",
    price: "₹20,000/day",
    desc: "Super35 cinema camera with ARRI’s acclaimed image quality and color science. 4.6K Super35 sensor with 17 stops of dynamic range, high-speed capture up to 660 fps, efficient ARRICORE codec, and rugged design for versatile professional production.",
    specs: ["4.5K Large Format Sensor", "ARRI Color Science", "LPL Lens Mount System", "Wide Dynamic Range"],
     image: Alexalf
  },
  {
    name: "ARRI Alexa Mini LF",
    price: "₹8,000/day",
    desc: "ARRI ALEXA Mini LF — Compact large-format cinema camera combining the ALEXA LF’s high-end image quality with a lightweight, agile build. Delivers 4.5K large-format capture, supports ARRIRAW and ProRes up to 150 fps, and features the versatile LPL mount for creative lens choices. ",
    specs: ["4.5K Large Format Sensor", "ARRI Color Science", "LPL Lens Mount System", "Compact Lightweight Design"],
     image: minilf
  },
  {
    name: "SONY Venice 2",
    price: "₹10,000/day",
    desc: "Full-frame cinema camera with Canon's Dual Pixel CMOS AF. Modular design, Cinema RAW Light recording, and excellent ergonomics.",
    specs: ["5.9K Full Frame", "Dual Pixel CMOS AF", "Cinema RAW Light", "Modular Design"],
     image: venice2
  },
  {
    name: "SONY Venice1/Realto S+etup",
    price: "₹12,000/day",
    desc: "Documentary-style cinema camera with ARRI color science. Built-in NDs, multi-format recording, and broadcast-ready output.",
    specs: ["Super 35 Sensor", "ARRI Color Science", "ProRes Recording", "Built-in ND Filters"],
     image: venice1
  },
   {
    
    name: "ARRI ALEXA Mini LF",
    price: "₹15,000/day",
    desc: "Large-format cinema camera with ARRI's legendary color science. 4.5K resolution, internal ND filters, and compact form factor for versatile shooting.",
    specs: ["4.5K Large Format Sensor", "ARRI Color Science", "Internal ND Filters", "14+ Stops Dynamic Range"],
     image: raptor
  },
];

const CinemaCameras = () => {
  return (
    <main>
      <Navbar />
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={cameraImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-primary font-body text-sm mb-8 hover:opacity-80 transition-opacity">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">Our Collection</p>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground">
              CINEMA <span className="gold-gradient-text">CAMERAS</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mt-4 leading-relaxed">
              Industry-standard cinema cameras from the world's leading manufacturers. Every camera is meticulously maintained and production-ready.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Equipment Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cameras.map((cam, i) => (
              <motion.div
                key={cam.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card rounded-sm overflow-hidden hover-gold group"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={cam.image} alt={cam.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-1">{cam.name}</h3>
                  <p className="text-primary font-heading text-lg font-medium mb-3">{cam.price}</p>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">{cam.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {cam.specs.map((spec) => (
                      <span key={spec} className="font-body text-xs bg-secondary px-3 py-1 rounded-sm text-secondary-foreground">{spec}</span>
                    ))}
                  </div>
                  <a
                   href={`https://wa.me/919876543210?text=${encodeURIComponent(
                    `Hello, I want a quote for ${cam.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 gold-gradient-bg text-primary-foreground font-heading text-sm tracking-wider py-3 rounded-sm hover:opacity-90 transition-opacity uppercase"
                  >
                    <Phone size={14} /> Product Enquiry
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

export default CinemaCameras;
