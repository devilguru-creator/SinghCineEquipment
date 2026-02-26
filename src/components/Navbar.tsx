import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Equipment", href: "#categories" },
  { label: "Featured", href: "#featured" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md border-b border-border/50 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <a href="#home" className="flex items-center gap-3">
          <img src={logo} alt="Singh Cine Equipment" className="h-10 w-10 rounded-full object-cover" />
          <span className="font-heading text-xl font-bold tracking-wider text-foreground">
            SINGH CINE<span className="gold-gradient-text"> EQUIPMENT</span>
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
  <button
    key={link.href}
    onClick={() => (window.location.href = `/${link.href}`)}
    className="font-body text-sm tracking-wide text-muted-foreground hover:text-primary transition-colors duration-200 uppercase"
  >
    {link.label}
  </button>
))}
          <a
            href="#contact"
            className="gold-gradient-bg text-primary-foreground font-heading text-sm tracking-wider px-6 py-2.5 rounded-sm hover:opacity-90 transition-opacity uppercase"
          >
            Get Quote
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-lg border-t border-border/50 absolute top-full left-0 right-0">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
  <button
    key={link.href}
    onClick={() => {
      window.location.href = `/${link.href}`;
      setMobileOpen(false);
    }}
    className="font-heading text-lg tracking-wide text-muted-foreground hover:text-primary transition-colors uppercase"
  >
    {link.label}
  </button>
))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="gold-gradient-bg text-primary-foreground font-heading text-center tracking-wider px-6 py-3 rounded-sm mt-2 uppercase"
            >
              Get Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
