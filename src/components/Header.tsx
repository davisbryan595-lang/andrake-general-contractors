import { useState, useEffect } from "react";
import { Menu, X, Phone, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["home", "about", "services", "gallery", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 lg:bg-card/80 lg:backdrop-blur-md ${
        isScrolled ? "bg-card/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container-custom mx-auto px-4 md:px-8">
        <nav className="flex items-center justify-between h-20">
          <button onClick={() => scrollToSection("home")} className="flex items-center gap-3">
            <img src={logo} alt="Andrake General Contractors" className="h-14 w-14 object-contain" />
          </button>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className={`relative font-medium transition-colors duration-300 hover:text-accent ${
                    activeSection === link.id ? "text-accent" : "text-foreground"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                      activeSection === link.id ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-accent/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-cream transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-accent/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-cream transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-accent/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-cream transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
            <a href="tel:267-884-1428" className="flex items-center gap-2 text-foreground hover:text-accent transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-medium">267-884-1428</span>
            </a>
            <Button variant="accent" onClick={() => scrollToSection("contact")}>
              Get a Free Estimate
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu - Full width with glass background */}
      <div
        className={`lg:hidden fixed left-0 right-0 top-20 bg-cream/95 backdrop-blur-md shadow-lg transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="px-4 py-6">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className={`block w-full text-left py-2 font-medium transition-colors ${
                    activeSection === link.id ? "text-accent" : "text-foreground"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="pt-4 border-t border-border">
              <a href="tel:267-884-1428" className="flex items-center gap-2 text-accent font-semibold">
                <Phone className="w-5 h-5" />
                267-884-1428
              </a>
            </li>
            <li>
              <Button variant="accent" className="w-full" onClick={() => scrollToSection("contact")}>
                Get a Free Estimate
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
