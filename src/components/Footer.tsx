import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Singh Cine Equipment" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-heading text-xl font-bold tracking-wider text-foreground">
                SINGH CINE<span className="gold-gradient-text"> EQUIPMENT</span>
              </span>
            </div>
            <p className="font-body text-muted-foreground text-sm leading-relaxed max-w-md">
              Powering Your Vision with Professional Cinema Equipment. Your trusted partner for premium film
              production gear.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-4 tracking-wider uppercase">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {["Home", "About", "Equipment", "Featured", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-4 tracking-wider uppercase">Contact</h4>
            <div className="flex flex-col gap-2.5 font-body text-sm text-muted-foreground">
              <p>+91 7208329460</p>
              <p>info@singhcineequipment.com</p>
              <p>Mumbai, Maharashtra, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-6 text-center">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Singh Cine Equipment. All rights reserved. Let's frame every moment.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
