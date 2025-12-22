import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    "Home Cleanouts",
    "Debris Removal",
    "Tree Trimming",
    "Tree Removal",
    "Demolition",
    "Residential Services"
  ];

  return (
    <footer className="bg-brown-dark text-cream">
      <div className="container-custom mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Andrake General Contractors" className="h-16 w-16 object-contain" />
              <div>
                <h3 className="text-xl font-heading font-bold">Andrake</h3>
                <p className="text-sm text-cream/70">General Contractors</p>
              </div>
            </div>
            <p className="text-cream/70 max-w-md leading-relaxed mb-6">
              Professional residential contractor services including home cleanouts, 
              tree removal, demolition, and debris removal. Serving Bucks County, 
              Philadelphia, and surrounding areas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Gallery", "Contact"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="text-cream/70 hover:text-accent transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-cream/70 hover:text-accent transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:267-884-1428" className="flex items-center gap-3 text-cream/70 hover:text-accent transition-colors">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>267-884-1428</span>
                </a>
              </li>
              <li>
                <a href="mailto:Andrakecontractors@gmail.com" className="flex items-center gap-3 text-cream/70 hover:text-accent transition-colors">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="break-all">Andrakecontractors@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream/70">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                <span>Bucks County, Philadelphia & Surrounding Areas</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold text-cream/80 mb-3">Follow Us</h5>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/60 text-sm">
            © {currentYear} Andrake General Contractors. All rights reserved.
          </p>
          <p className="text-cream/60 text-sm">
            Weekend Availability • Free Estimates
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
