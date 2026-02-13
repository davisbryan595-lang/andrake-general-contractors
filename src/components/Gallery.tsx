import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.png";
import gallery4 from "@/assets/gallery-4.png";
import gallery5 from "@/assets/gallery-5.png";
import gallery6 from "@/assets/gallery-6.png";
import gallery7 from "@/assets/gallery-7.png";
import gallery8 from "@/assets/gallery-8.png";
import gallery9 from "@/assets/gallery-9.png";
import gallery10 from "@/assets/gallery-10.png";
import gallery11 from "@/assets/gallery-11.png";
import gallery12 from "@/assets/gallery-12.png";

const galleryImages = [
  { src: gallery1, alt: "Fall cleanup and lawn care services" },
  { src: gallery5, alt: "Tree removal with professional crane equipment" },
  { src: gallery10, alt: "Crane lifting large tree section" },
  { src: gallery7, alt: "Professional tree trimming work" },
  { src: gallery8, alt: "Large tree removal project" },
  { src: gallery11, alt: "Debris removal and hauling" },
  { src: gallery9, alt: "Residential backyard tree service" },
  { src: gallery2, alt: "Property maintenance and landscaping" },
  { src: gallery12, alt: "Stump removal and yard cleanup" },
  { src: gallery3, alt: "Residential property after cleanup" },
  { src: gallery4, alt: "Home exterior maintenance" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2Fb402f3e473914495b57230af71fded85?format=webp&width=800", alt: "Interior renovation project" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2F6f89bf8a351644278327d901559218d2?format=webp&width=800", alt: "Project update image 1" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2Fa85501d0bea94b47b2ef4d6c066ac9ab?format=webp&width=800", alt: "Project update image 2" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2Fdb6c494cb01441a3bb6cee27d05b5678?format=webp&width=800", alt: "Project update image 3" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2Fe1246e14b3f24defb3b3784b873c3cb8?format=webp&width=800", alt: "Project update image 4" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2Fc707713210ab47fabf7edf46b99a95be?format=webp&width=800", alt: "Project update image 5" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2F5c8c1214b1ac4b428d59f86e3f902e97?format=webp&width=800", alt: "andrake6" },
  { src: "https://cdn.builder.io/o/assets%2Fbbaa1bd46cba4346a5396fea34722449%2F25825fc47eca4a7cb5dce1540224ace6?alt=media&token=6edff977-62af-4d3b-b513-b1ae468cfa03&apiKey=bbaa1bd46cba4346a5396fea34722449", alt: "andrake-video", type: "video" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2F5d82676588ad4cf198b4f73b39310f69?format=webp&width=800&height=1200", alt: "Landscape design with rock edging and plantings" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2Fbbaa1bd46cba4346a5396fea34722449%2F5b6a99860ea044b9b6e7ed009575f0ca?format=webp&width=800&height=1200", alt: "Modern kitchen renovation project" },
];

const Gallery = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    type?: string;
  } | null>(null);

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
    <section id="gallery" ref={sectionRef} className="section-padding bg-card">
      <div className="container-custom mx-auto">
        <div className="text-center mb-16">
          <span className="reveal opacity-0 inline-block text-accent font-semibold mb-2">
            Our Work
          </span>
          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Project Gallery
          </h2>
          <p className="reveal opacity-0 stagger-2 text-muted-foreground max-w-2xl mx-auto">
            Take a look at some of our recent projects. From tree removal to complete property cleanups.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`reveal opacity-0 stagger-${(index % 3) + 1} group relative overflow-hidden rounded-xl cursor-pointer ${
                index === 0 || index === 2 ? "md:col-span-1 md:row-span-2" : ""
              }`}
              onClick={() => setSelectedImage({ src: image.src, type: image.type })}
            >
              {image.type === "video" ? (
                <div className="w-full h-48 md:h-full bg-black flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                  <div className="text-center">
                    <div className="text-5xl text-cream mb-2">▶</div>
                    <p className="text-cream text-xs font-semibold">{image.alt}</p>
                  </div>
                </div>
              ) : (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-48 md:h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-brown-dark/0 group-hover:bg-brown-dark/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {image.type === "video" ? (
                  <span className="text-cream font-semibold text-sm px-4 py-2 bg-accent/80 rounded-full">
                    ▶ Play
                  </span>
                ) : (
                  <span className="text-cream font-semibold text-sm px-4 py-2 bg-accent/80 rounded-full">
                    View
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-brown-dark/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-cream hover:text-accent transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          {selectedImage.type === "video" ? (
            <video
              src={selectedImage.src}
              controls
              className="max-w-full max-h-[90vh] object-contain rounded-lg animate-scale-in"
            />
          ) : (
            <img
              src={selectedImage.src}
              alt="Gallery preview"
              className="max-w-full max-h-[90vh] object-contain rounded-lg animate-scale-in"
            />
          )}
        </div>
      )}
    </section>
  );
};

export default Gallery;
