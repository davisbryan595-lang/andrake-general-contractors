import { useState, useEffect } from "react";
import logo from "@/assets/logo.png";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-cream">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <img
            src={logo}
            alt="Andrake General Contractors"
            className="w-32 h-32 object-contain animate-bounce-subtle"
          />
          <div className="absolute inset-0 rounded-full border-4 border-accent border-t-transparent animate-spin-slow" />
        </div>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
};

export default Preloader;