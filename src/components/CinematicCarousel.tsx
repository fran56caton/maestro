import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CinematicCarouselProps {
  images: string[];
  interval?: number;
  className?: string;
}

export function CinematicCarousel({ images, interval = 4000, className = "" }: CinematicCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [validImages, setValidImages] = useState(images);

  useEffect(() => {
    if (validImages.length <= 1) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % validImages.length);
    }, interval);

    return () => clearInterval(timer);
  }, [validImages, interval]);

  if (!validImages || validImages.length === 0) return null;

  return (
    <div className={`relative overflow-hidden rounded-xl shadow-[0_0_30px_rgba(0,180,216,0.2)] bg-black/50 ${className}`}>
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={validImages[currentIndex]}
          onError={(e) => {
            // Fallback for missing local images
            const target = e.target as HTMLImageElement;
            target.src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1000";
          }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.8, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Galería dinámica"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
