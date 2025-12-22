import { useEffect, useRef } from "react";

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Load Elfsight platform script
    const script = document.createElement("script");
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.body.appendChild(script);

    // Hide Elfsight branding text after widget loads
    const hideElfsightBranding = () => {
      const widget = document.querySelector(".elfsight-app-d0e5bd77-86f2-447a-b3a1-f9d325e0857e");
      if (widget) {
        // Find and hide branding/text elements
        const allElements = widget.querySelectorAll("*");
        allElements.forEach((el) => {
          const text = el.textContent?.trim() || "";

          // Hide specific branding texts
          if (
            text === "Powered by Elfsight" ||
            text === "Free Facebook Reviews Widget" ||
            text.includes("Powered by Elfsight") && el.children.length === 0 ||
            text.includes("Free Facebook Reviews Widget") && el.children.length === 0
          ) {
            el.style.display = "none !important";
            el.style.height = "0 !important";
            el.style.overflow = "hidden !important";
          }
        });

        // Also hide elements with specific class patterns
        const brandingElements = widget.querySelectorAll(
          "[class*='branding'], [class*='powered'], [class*='attribution'], [class*='free-text']"
        );
        brandingElements.forEach((el) => {
          el.style.display = "none !important";
          el.style.height = "0 !important";
        });
      }
    };

    // Try hiding immediately and then after delay in case widget loads later
    hideElfsightBranding();
    const timeout = setTimeout(hideElfsightBranding, 1000);
    const timeout2 = setTimeout(hideElfsightBranding, 2000);

    return () => {
      if (script.parentNode) {
        document.body.removeChild(script);
      }
      clearTimeout(timeout);
      clearTimeout(timeout2);
    };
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

        {/* Elfsight Facebook Reviews | Andrake Facebook Reviews */}
        <script src="https://elfsightcdn.com/platform.js" async></script>
        <div className="elfsight-app-d0e5bd77-86f2-447a-b3a1-f9d325e0857e" data-elfsight-app-lazy></div>
      </div>
    </section>
  );
};

export default Testimonials;
