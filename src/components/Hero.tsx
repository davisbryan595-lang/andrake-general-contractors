import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Phone, FileText } from "lucide-react";
import heroImage from "@/assets/gallery-1.png";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Professional contractor services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brown-dark/90 via-brown-dark/70 to-brown-dark/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom mx-auto px-4 md:px-8 pt-20">
        <div className="max-w-3xl">
          <span className="reveal opacity-0 inline-block px-4 py-2 bg-accent/20 text-orange-light rounded-full text-sm font-semibold mb-6 border border-accent/30">
            Serving Bucks County & Philadelphia
          </span>
          
          <h1 className="reveal opacity-0 stagger-1 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-cream leading-tight mb-6">
            Your Trusted Local{" "}
            <span className="text-orange-light">General Contractors</span>
          </h1>
          
          <p className="reveal opacity-0 stagger-2 text-lg md:text-xl text-cream/90 mb-8 max-w-2xl leading-relaxed">
            Professional home cleanouts, construction debris removal, tree trimming & removal, 
            and demolition services. Reliable, efficient, and available on weekends.
          </p>

          <div className="reveal opacity-0 stagger-3 flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="tel:267-884-1428">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" onClick={scrollToContact}>
              <FileText className="w-5 h-5" />
              Request a Quote
            </Button>
          </div>

          {/* Trust badges */}
          <div className="reveal opacity-0 stagger-4 flex flex-wrap gap-6 mt-12 pt-8 border-t border-cream/20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-orange-light text-lg">✓</span>
              </div>
              <span className="text-cream/80 text-sm">Weekend Availability</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-orange-light text-lg">✓</span>
              </div>
              <span className="text-cream/80 text-sm">Free Estimates</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-orange-light text-lg">✓</span>
              </div>
              <span className="text-cream/80 text-sm">Residential Focus</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
