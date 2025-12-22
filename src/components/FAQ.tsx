import { useEffect, useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What areas do you serve?",
    answer: "We serve Bucks County, Philadelphia, and all surrounding areas including Montgomery County, Delaware County, and parts of New Jersey. Contact us to confirm service availability in your specific location."
  },
  {
    question: "Do you offer free estimates?",
    answer: "Yes! We provide free, no-obligation estimates for all our services. Simply give us a call or fill out our contact form, and we'll schedule a convenient time to assess your project."
  },
  {
    question: "Are you available on weekends?",
    answer: "Absolutely! We understand that weekends are often the most convenient time for homeowners. We offer weekend availability to accommodate your schedule."
  },
  {
    question: "How do you determine pricing?",
    answer: "Pricing varies based on the scope of work, materials needed, and project complexity. We provide transparent, upfront pricing after assessing your specific needs during the free estimate."
  },
  {
    question: "What types of debris do you remove?",
    answer: "We handle all types of residential debris including construction materials, yard waste, old furniture, appliances, and general junk. We ensure proper disposal and recycling when possible."
  },
  {
    question: "How quickly can you start a project?",
    answer: "We strive to accommodate urgent requests and can often begin work within a few days of your initial contact. For emergencies like storm damage, we prioritize quick response times."
  },
  {
    question: "Do you have insurance and proper licensing?",
    answer: "Yes, we are fully insured and licensed to operate in Pennsylvania. We carry liability insurance to protect both our team and your property during all projects."
  },
  {
    question: "Can you handle large tree removal?",
    answer: "Yes, we have the equipment and expertise to safely remove trees of all sizes, including large trees near structures. We use professional crane equipment when necessary for safe removal."
  }
];

const FAQ = () => {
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
    <section id="faq" ref={sectionRef} className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <div className="text-center mb-16">
          <span className="reveal opacity-0 inline-block text-accent font-semibold mb-2">
            FAQ
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="reveal opacity-0 stagger-2 text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our services, pricing, and service areas.
          </p>
        </div>

        <div className="reveal opacity-0 stagger-3 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 overflow-hidden"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:text-accent py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
