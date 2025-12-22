import { useEffect, useRef } from "react";
import { Shield, Clock, Truck, ThumbsUp, MapPin, Users } from "lucide-react";
import bgImage from "@/assets/gallery-3.png";

const reasons = [
  {
    icon: Users,
    title: "Residential Focus",
    description: "We specialize in homeowner needs, understanding the unique challenges of residential properties.",
  },
  {
    icon: Clock,
    title: "Weekend Availability",
    description: "Work around your schedule with appointments available on Saturdays and Sundays.",
  },
  {
    icon: Shield,
    title: "Safe & Professional",
    description: "Licensed, insured, and committed to safety on every demolition and removal project.",
  },
  {
    icon: Truck,
    title: "Fast Cleanouts",
    description: "Quick turnaround on debris removal so you can enjoy your clean space sooner.",
  },
  {
    icon: MapPin,
    title: "Local Service",
    description: "Proudly serving Bucks County, Philadelphia, and surrounding communities.",
  },
  {
    icon: ThumbsUp,
    title: "Trusted Quality",
    description: "Building lasting relationships through honest work and reliable service.",
  },
];

const WhyChooseUs = () => {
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
    <section ref={sectionRef} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={bgImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-brown-dark/90" />
      </div>

      <div className="relative z-10 container-custom mx-auto">
        <div className="text-center mb-16">
          <span className="reveal opacity-0 inline-block text-orange-light font-semibold mb-2">
            Why Choose Us
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl font-heading font-bold text-cream mb-4">
            The Andrake Difference
          </h2>
          <p className="reveal opacity-0 stagger-2 text-cream/80 max-w-2xl mx-auto">
            We're not just contractors – we're your neighbors, committed to making 
            your property work better for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`reveal opacity-0 stagger-${(index % 3) + 1} bg-cream/10 backdrop-blur-sm rounded-xl p-6 border border-cream/20 hover:bg-cream/15 transition-colors`}
            >
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <reason.icon className="w-6 h-6 text-orange-light" />
              </div>
              <h3 className="text-lg font-heading font-bold text-cream mb-2">
                {reason.title}
              </h3>
              <p className="text-cream/70 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;