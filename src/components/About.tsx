import { useEffect, useRef } from "react";
import logo from "@/assets/logo.png";

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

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

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-card">
      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side */}
          <div className="reveal opacity-0 relative">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full bg-accent/20 rounded-2xl" />
              <div className="relative bg-cream rounded-2xl p-8 flex items-center justify-center">
                <img
                  src={logo}
                  alt="Andrake General Contractors Team"
                  className="w-full max-w-sm object-contain"
                />
              </div>
            </div>
            {/* Stats badge */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-xl p-4 shadow-xl">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm opacity-90">Satisfaction Focus</div>
            </div>
          </div>

          {/* Content side */}
          <div>
            <span className="reveal opacity-0 inline-block text-accent font-semibold mb-2">
              About Us
            </span>
            <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Reliable Contractors You Can Trust
            </h2>
            <p className="reveal opacity-0 stagger-2 text-muted-foreground mb-6 leading-relaxed">
              Andrake General Contractors is a locally owned and operated company serving 
              Bucks County, Philadelphia, and the surrounding areas. We specialize in 
              residential services that help homeowners reclaim their space and property.
            </p>
            <p className="reveal opacity-0 stagger-3 text-muted-foreground mb-8 leading-relaxed">
              From home cleanouts and debris removal to professional tree services and 
              safe demolition work, we bring efficiency, reliability, and care to every 
              project. Our team is available on weekends to work around your schedule.
            </p>

            <div className="reveal opacity-0 stagger-4 grid sm:grid-cols-2 gap-4">
              {[
                "Residential-Focused Services",
                "Weekend Availability",
                "Licensed & Insured",
                "Free Estimates",
                "Local & Trusted",
                "Fast & Efficient",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-accent text-sm">✓</span>
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;