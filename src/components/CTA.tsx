import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const CTA = () => {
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
    <section ref={sectionRef} className="section-padding bg-accent">
      <div className="container-custom mx-auto text-center">
        <h2 className="reveal opacity-0 text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-accent-foreground mb-6">
          Ready to Get Started?
        </h2>
        <p className="reveal opacity-0 stagger-1 text-accent-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
          Contact us today for a free estimate. We'll assess your project and provide 
          honest, competitive pricing.
        </p>
        <div className="reveal opacity-0 stagger-2 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="xl"
            className="bg-accent-foreground text-accent hover:bg-accent-foreground/90"
            asChild
          >
            <a href="tel:267-884-1428">
              <Phone className="w-5 h-5" />
              Call 267-884-1428
            </a>
          </Button>
          <Button
            size="xl"
            variant="outline"
            className="border-2 border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 bg-transparent"
            asChild
          >
            <a href="mailto:Andrakecontractors@gmail.com">
              <Mail className="w-5 h-5" />
              Email Us
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;