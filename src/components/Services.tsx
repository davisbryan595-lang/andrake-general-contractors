import { useEffect, useRef } from "react";
import { Home, Trash2, TreeDeciduous, HardHat, Wrench, Calendar } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Home Cleanouts",
    description: "Complete home and estate cleanout services. We handle everything from attics to basements, making your space clean and clutter-free.",
  },
  {
    icon: Trash2,
    title: "Construction Debris Removal",
    description: "Efficient removal of construction waste, renovation debris, and building materials from your property.",
  },
  {
    icon: TreeDeciduous,
    title: "Tree Trimming & Removal",
    description: "Professional tree services including trimming, pruning, and safe removal of hazardous trees.",
  },
  {
    icon: HardHat,
    title: "Interior Renovations",
    description: "Safe and controlled demolition for sheds, decks, pools, interior structures, and more.",
  },
  {
    icon: Wrench,
    title: "Residential Services",
    description: "General contracting services tailored to homeowners' needs, from small repairs to complete renovations.",
  },
  {
    icon: Calendar,
    title: "Weekend Availability",
    description: "We work around your schedule with weekend appointments available for your convenience.",
  },
];

const Services = () => {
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
    <section id="services" ref={sectionRef} className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <div className="text-center mb-16">
          <span className="reveal opacity-0 inline-block text-accent font-semibold mb-2">
            Our Services
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            What We Offer
          </h2>
          <p className="reveal opacity-0 stagger-2 text-muted-foreground max-w-2xl mx-auto">
            Comprehensive residential services designed to help you maintain and improve your property.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`reveal opacity-0 stagger-${(index % 3) + 1} group bg-card rounded-2xl p-6 md:p-8 hover-lift border border-border/50 hover:border-accent/30`}
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
