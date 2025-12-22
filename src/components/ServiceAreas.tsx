import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";

const areas = [
  "Bucks County",
  "Philadelphia",
  "Montgomery County",
  "Doylestown",
  "Newtown",
  "Langhorne",
  "Levittown",
  "Warminster",
  "Southampton",
  "Horsham",
  "Hatboro",
  "Willow Grove",
];

const ServiceAreas = () => {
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
    <section ref={sectionRef} className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <span className="reveal opacity-0 inline-block text-accent font-semibold mb-2">
            Service Areas
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Where We Serve
          </h2>
          <p className="reveal opacity-0 stagger-2 text-muted-foreground max-w-2xl mx-auto">
            Proudly serving homeowners across Bucks County, Philadelphia, and the surrounding communities.
          </p>
        </div>

        <div className="reveal opacity-0 stagger-3 flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {areas.map((area, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-card border border-border/50 rounded-full px-5 py-3 hover:border-accent/50 hover:bg-accent/5 transition-colors cursor-default"
            >
              <MapPin className="w-4 h-4 text-accent" />
              <span className="font-medium text-foreground">{area}</span>
            </div>
          ))}
        </div>

        <p className="reveal opacity-0 stagger-4 text-center text-muted-foreground mt-8">
          Don't see your area? <a href="tel:267-884-1428" className="text-accent hover:underline font-semibold">Call us</a> – we may still be able to help!
        </p>
      </div>
    </section>
  );
};

export default ServiceAreas;