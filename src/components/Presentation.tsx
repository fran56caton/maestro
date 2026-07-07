import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import ReactPlayer from "react-player";
import { ChevronLeft, ChevronRight } from "lucide-react";
import confetti from "canvas-confetti";
import { CinematicCarousel } from "./CinematicCarousel";

function triggerConfetti() {
  const duration = 8 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval: any = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    confetti({
      ...defaults, particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ['#00B4D8', '#F4D03F', '#FFFFFF', '#0A3254']
    });
    confetti({
      ...defaults, particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ['#00B4D8', '#F4D03F', '#FFFFFF', '#0A3254']
    });
  }, 250);
}

export function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 6;
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  useEffect(() => {
    if (currentSlide === 5 && !hasCelebrated) {
      triggerConfetti();
      setHasCelebrated(true);
    }
  }, [currentSlide, hasCelebrated]);

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center pointer-events-auto z-10">
      
      {/* Navigation Controls */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 z-50 pointer-events-none">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`pointer-events-auto p-4 rounded-full bg-black/40 hover:bg-black/80 border border-white/20 text-white backdrop-blur-md transition-all ${currentSlide === 0 ? 'opacity-0 cursor-not-allowed' : 'opacity-100 hover:shadow-[0_0_20px_rgba(0,180,216,0.5)]'}`}
        >
          <ChevronLeft size={32} />
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className={`pointer-events-auto p-4 rounded-full bg-black/40 hover:bg-black/80 border border-white/20 text-white backdrop-blur-md transition-all ${currentSlide === totalSlides - 1 ? 'opacity-0 cursor-not-allowed' : 'opacity-100 hover:shadow-[0_0_20px_rgba(0,180,216,0.5)]'}`}
        >
          <ChevronRight size={32} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {currentSlide === 0 && (
          <SlideWrapper key="slide0">
            <motion.div 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full bg-cover bg-center brightness-[0.4] contrast-[1.2] saturate-50"
              style={{ backgroundImage: `url('/logo/imagen1.jpg')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/80 pointer-events-none" />
            
            <div className="text-center max-w-5xl px-6 relative z-10 flex flex-col items-center justify-center h-full">
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-wide text-white leading-relaxed mb-8 drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
                  ✨ Detente un momento.
                </h1>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              >
                <p className="text-3xl md:text-4xl lg:text-5xl font-sans font-light text-white/90 leading-relaxed drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
                  Lo que estás a punto de ver es un <span className="font-semibold text-[#00B4D8] drop-shadow-[0_0_20px_rgba(0,180,216,0.6)]">homenaje</span> a quienes transforman vidas todos los días.
                </p>
              </motion.div>
            </div>
          </SlideWrapper>
        )}

        {currentSlide === 1 && (
          <SlideWrapper key="slide1">
            <div className="w-full h-full max-w-5xl max-h-[80vh] aspect-video bg-black/50 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,180,216,0.3)] border border-white/10 mx-4 relative">
              <ReactPlayer
                url="https://www.youtube.com/watch?v=Q1EH9IjwFUs"
                playing={true}
                controls={true}
                width="100%"
                height="100%"
                onEnded={nextSlide}
                className="absolute inset-0 w-full h-full"
                config={{
                  youtube: {
                    playerVars: { autoplay: 1, modestbranding: 1 }
                  }
                }}
              />
            </div>
          </SlideWrapper>
        )}

        {currentSlide === 2 && (
          <SlideWrapper key="slide2">
            <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl w-full px-8">
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-4xl md:text-6xl font-display font-bold mb-6 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  Hoy rendimos homenaje
                </h3>
                <p className="text-xl md:text-3xl text-white/90 font-sans leading-relaxed font-light">
                  a quienes dedican su vida a <span className="text-[#00B4D8] font-medium drop-shadow-[0_0_15px_rgba(0,180,216,0.5)]">enseñar</span>, <span className="text-[#F4D03F] font-medium drop-shadow-[0_0_15px_rgba(244,208,63,0.5)]">inspirar</span> y formar generaciones capaces de cambiar el mundo.
                </p>
              </div>
              <div className="flex-1 w-full h-[40vh] md:h-[60vh] max-w-md">
                 <CinematicCarousel 
                   images={[
                     "/logo/imagen1.jpg",
                     "/logo/imagen2.jpg",
                     "/logo/imagen3.jpg",
                     "/logo/imagen4.jpg",
                     "/logo/imagen5.jpg"
                   ]}
                   className="w-full h-full shadow-[0_0_40px_rgba(0,180,216,0.3)]"
                 />
              </div>
            </div>
          </SlideWrapper>
        )}

        {currentSlide === 3 && (
          <SlideWrapper key="slide3">
            <div className="flex flex-col h-full w-full max-w-7xl px-8 justify-center items-center py-6 md:py-12">
              <div className="flex flex-col md:flex-row items-center gap-12 w-full mb-8">
                <div className="flex-1 w-full h-[40vh] md:h-[55vh] max-w-lg">
                  <CinematicCarousel 
                    images={[
                       "/logo/foto1.jpg",
                       "/logo/foto2.jpg",
                       "/logo/foto3.jpg",
                       "/logo/foto4.jpg",
                       "/logo/foto5.jpg",
                       "/logo/foto6.jpg",
                       "/logo/foto7.jpg"
                    ]}
                    className="w-full h-full shadow-[0_0_40px_rgba(244,208,63,0.3)] rounded-[2rem] overflow-hidden border-2 border-white/10"
                  />
                </div>
                <div className="flex-1 text-center flex flex-col items-center justify-center">
                  <div className="mb-6 relative">
                    <h3 className="text-4xl md:text-5xl font-script text-white -rotate-6 origin-bottom-left absolute -top-8 -left-4 md:-left-8">¡Feliz Día,</h3>
                    <h2 className="text-6xl md:text-[6rem] leading-none font-display font-bold text-[#F4D03F] drop-shadow-[0_0_20px_rgba(244,208,63,0.5)] tracking-tight">Docentes!</h2>
                  </div>
                  
                  <p className="text-xl md:text-2xl text-white font-sans font-light leading-relaxed mb-6">
                    Gracias por transformar el conocimiento<br/>en <span className="text-[#00B4D8] font-medium drop-shadow-[0_0_10px_rgba(0,180,216,0.5)]">inspiración</span> y las aulas en<br/>puentes hacia el <span className="text-[#00B4D8] font-medium drop-shadow-[0_0_10px_rgba(0,180,216,0.5)]">futuro</span>.
                  </p>

                  <div className="flex items-center gap-6 mb-8 text-2xl md:text-3xl font-sans">
                     <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#00B4D8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-[0_0_10px_rgba(0,180,216,0.5)]"><circle cx="12" cy="12" r="3"></circle><path d="M19 12a7 3 0 1 1-14 0 7 3 0 1 1 14 0Z"></path><path d="M19 12a7 3 0 1 1-14 0 7 3 0 1 1 14 0Z" transform="rotate(60 12 12)"></path><path d="M19 12a7 3 0 1 1-14 0 7 3 0 1 1 14 0Z" transform="rotate(120 12 12)"></path></svg>
                     <span className="text-[#00B4D8] font-medium tracking-wide">Matemática</span>
                     <span className="text-[#F4D03F] font-light">|</span>
                     <span className="text-[#F4D03F] font-medium tracking-wide">Física</span>
                     <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#00B4D8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-[0_0_10px_rgba(0,180,216,0.5)]"><circle cx="12" cy="12" r="6"></circle><path d="M22 12c0 3.31-4.48 6-10 6S2 15.31 2 12c0-1 1.79-1.92 4.67-2.67C9 9 10.42 9 12 9c3.08 0 5.67.66 7.33 1.33C21 11 22 11.5 22 12Z" transform="rotate(-30 12 12)"></path></svg>
                  </div>

                  <p className="text-base md:text-lg text-white font-sans font-light max-w-lg leading-relaxed">
                    A todos los docentes de la carrera de Matemática<br/>y Física: su dedicación, pasión y vocación iluminan<br/>mentes, despiertan sueños y construyen un mundo<br/>
                    <span className="font-script text-4xl text-[#00B4D8] block mt-2 drop-shadow-[0_0_10px_rgba(0,180,216,0.4)]">mejor... ♡</span>
                  </p>
                </div>
              </div>
              
              <div className="text-center w-full mt-auto mb-8">
                <p className="font-script text-3xl md:text-[2.5rem] text-[#F4D03F] mb-4 drop-shadow-[0_0_15px_rgba(244,208,63,0.5)]">
                  Gracias por enseñar, por guiar y por creer en nosotros.
                </p>
                <p className="text-[#00B4D8] font-display text-lg md:text-2xl font-bold tracking-widest drop-shadow-[0_0_15px_rgba(0,180,216,0.5)] uppercase">
                  Hoy y siempre, nuestro reconocimiento y admiración. <span className="text-[#F4D03F]">♥</span>
                </p>
              </div>
            </div>
          </SlideWrapper>
        )}

        {currentSlide === 4 && (
          <SlideWrapper key="slide4">
            <div className="text-center w-full px-4 max-w-4xl">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.03 } },
                  hidden: {}
                }}
                className="text-3xl md:text-5xl font-display font-light tracking-wide text-white/90 leading-relaxed mb-8"
              >
                {`"Quien enseña aprende al enseñar y quien enseña, aprende a aprender."`.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 2, delay: 2.5 }}
              >
                <p className="text-xl md:text-3xl font-display font-medium tracking-widest text-[#F4D03F] drop-shadow-[0_0_20px_rgba(244,208,63,0.4)]">
                  — Paulo Freire
                </p>
              </motion.div>
            </div>
          </SlideWrapper>
        )}

        {currentSlide === 5 && (
          <SlideWrapper key="slide5">
            <div className="text-center flex flex-col items-center justify-center w-full h-full px-6 max-w-5xl pb-16">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative mb-6 md:mb-10"
              >
                <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-display font-bold tracking-[0.2em] leading-none bg-gradient-to-b from-white to-[#00B4D8] text-transparent bg-clip-text drop-shadow-[0_0_40px_rgba(0,180,216,0.5)]">
                  GRACIAS
                </h1>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-light tracking-[0.3em] text-[#F4D03F] mt-3 drop-shadow-[0_0_25px_rgba(244,208,63,0.4)]">
                  MAESTROS.
                </h2>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "48px" }}
                transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
                className="w-[1px] bg-gradient-to-b from-[#00B4D8] to-transparent mb-6 md:mb-8"
              />
              
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
                className="backdrop-blur-xl bg-[#0A3254]/20 p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-[0_0_80px_rgba(0,180,216,0.15)] relative overflow-hidden w-full max-w-4xl group"
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-tr from-[#00B4D8]/10 via-transparent to-[#F4D03F]/5"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                
                <h3 className="text-2xl md:text-4xl font-display font-medium mb-6 text-white tracking-wide relative z-10 drop-shadow-lg">
                  UNHEVAL • MATEMÁTICA Y FÍSICA
                </h3>
                
                <p className="text-xl md:text-3xl font-sans text-white/90 leading-relaxed font-light relative z-10 mb-8 max-w-3xl mx-auto">
                  Su vocación ilumina el presente y forja el futuro. 
                  Gracias por inspirar a cada generación a comprender y transformar el mundo.
                </p>
                
                <div className="flex items-center justify-center gap-4 relative z-10">
                  <div className="h-[1px] w-16 md:w-24 bg-gradient-to-r from-transparent to-[#F4D03F]/50" />
                  <p className="text-2xl md:text-4xl font-script text-[#F4D03F] tracking-wider drop-shadow-[0_0_15px_rgba(244,208,63,0.4)]">
                    ¡Feliz Día del Maestro!
                  </p>
                  <div className="h-[1px] w-16 md:w-24 bg-gradient-to-l from-transparent to-[#F4D03F]/50" />
                </div>
              </motion.div>
            </div>
          </SlideWrapper>
        )}
      </AnimatePresence>

      {/* Progress Indicators */}
      <div className="absolute bottom-8 flex gap-3 z-50 pointer-events-none">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full transition-all duration-500 ${
              idx === currentSlide 
                ? 'w-10 bg-[#00B4D8] shadow-[0_0_10px_rgba(0,180,216,0.8)]' 
                : 'w-2 bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function SlideWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100, filter: "blur(10px)" }}
      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, x: -100, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="absolute inset-0 flex items-center justify-center w-full h-full"
    >
      {children}
    </motion.div>
  );
}
