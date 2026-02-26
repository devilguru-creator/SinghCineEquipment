import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

 const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  const text = `Name: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0AMessage: ${form.message}`;

  setTimeout(() => {
    window.open(`https://wa.me/917208329460?text=${text}`, "_blank");

    setForm({ name: "", email: "", phone: "", message: "" }); // Clear form

    setLoading(false);
    setSuccess(true);

    setTimeout(() => setSuccess(false), 3000); // Auto-hide success popup
  }, 800);
};

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">Get In Touch</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            CONTACT <span className="gold-gradient-text">US</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-5"
          >
            {[
              { key: "name", label: "Full Name", type: "text" },
              { key: "email", label: "Email Address", type: "email" },
              { key: "phone", label: "Phone Number", type: "tel" },
            ].map((f) => (
              <div key={f.key}>
                <label className="font-body text-sm text-muted-foreground mb-1.5 block">{f.label}</label>
                <input
                  type={f.type}
                  required
                  value={form[f.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="font-body text-sm text-muted-foreground mb-1.5 block">Your Requirement</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors resize-none"
              />
            </div>
            <button
            type="submit"
            disabled={loading}
            className={`w-full gold-gradient-bg text-primary-foreground font-heading text-base tracking-widest px-8 py-4 rounded-sm transition-opacity uppercase flex items-center justify-center gap-2
              ${loading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"}`}
          >
            {loading ? (
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Send size={18} /> Send Message
              </>
            )}
          </button>
          </motion.form>

          {/* Info */} 
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {[
              { icon: Phone, label: "Call Us", value: "+91 7208329460", href: "tel:+91 7208329460" },
              { icon: Mail, label: "Email", value: "#", href: "#" },
              { icon: MapPin, label: "Location", value: "Mumbai, Maharashtra, India", href: "#" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-start gap-4 glass-card rounded-sm p-6 hover-gold"
              >
                <div className="w-12 h-12 rounded-full gold-gradient-bg flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="font-heading text-sm text-muted-foreground uppercase tracking-wide">{item.label}</p>
                  <p className="font-body text-foreground text-lg">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Map placeholder */}
            <div className="glass-card rounded-sm overflow-hidden aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60302.91482850616!2d72.75626074863277!3d19.154445900000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7fef9e1b551%3A0x80ccad5ad769beea!2sSingh%20Cine%20Equiment!5e0!3m2!1sen!2sin!4v1771934804332!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Singh Cine Equipment Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
      {success && (
  <div className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-3 rounded shadow-lg animate-fade-in">
    Message prepared in WhatsApp!
  </div>
)}
    </section>
  );
};

export default ContactSection;
