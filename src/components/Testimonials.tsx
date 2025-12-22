import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael Johnson",
    location: "Bucks County, PA",
    rating: 5,
    text: "Andrake did an amazing job clearing out our property after a storm. They were professional, efficient, and left the place spotless. Highly recommend!",
    service: "Tree Removal"
  },
  {
    name: "Sarah Williams",
    location: "Philadelphia, PA",
    rating: 5,
    text: "We needed a complete home cleanout after inheriting my grandmother's house. The team was respectful, thorough, and reasonably priced. They made a difficult time much easier.",
    service: "Home Cleanout"
  },
  {
    name: "David Chen",
    location: "Montgomery County, PA",
    rating: 5,
    text: "Fast, reliable, and affordable debris removal. They showed up on time and finished the job quicker than expected. Will definitely use them again!",
    service: "Debris Removal"
  },
  {
    name: "Jennifer Martinez",
    location: "Levittown, PA",
    rating: 5,
    text: "The demolition team was incredible. They safely removed an old shed and cleaned up everything. Communication was great throughout the entire process.",
    service: "Demolition"
  },
  {
    name: "Robert Thompson",
    location: "Doylestown, PA",
    rating: 5,
    text: "Weekend availability was a lifesaver for us! They trimmed our large oak tree on a Saturday and did exceptional work. Very professional crew.",
    service: "Tree Trimming"
  },
  {
    name: "Lisa Anderson",
    location: "Newtown, PA",
    rating: 5,
    text: "I've used Andrake multiple times now for various projects. Consistent quality, fair pricing, and they always go above and beyond. Truly the best in the area!",
    service: "Multiple Services"
  }
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          className={`w-5 h-5 ${
            index < rating ? "fill-orange-light text-orange-light" : "text-muted-foreground"
          }`}
        />
      ))}
    </div>
  );
};

const Testimonials = () => {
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
    <section id="testimonials" ref={sectionRef} className="section-padding bg-card">
      <div className="container-custom mx-auto">
        <div className="text-center mb-16">
          <span className="reveal opacity-0 inline-block text-accent font-semibold mb-2">
            Testimonials
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="reveal opacity-0 stagger-2 text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about our services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`reveal opacity-0 stagger-${(index % 3) + 1} bg-background rounded-2xl p-6 relative group hover:shadow-xl transition-shadow duration-300`}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-accent/20 group-hover:text-accent/30 transition-colors" />
              
              <StarRating rating={testimonial.rating} />
              
              <p className="text-foreground mt-4 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="border-t border-border pt-4">
                <div className="font-heading font-semibold text-foreground">
                  {testimonial.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.location}
                </div>
                <span className="inline-block mt-2 text-xs px-3 py-1 bg-accent/10 text-accent rounded-full">
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
