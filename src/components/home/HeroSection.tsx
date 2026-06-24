import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Award, Users, Shield } from "lucide-react";
import school1 from "@/assets/school building image.jpg";
import school2 from "@/assets/nurserysection.jpg";
import libraryImg from "@/assets/student using the library.jpg";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const slides = [
  {
    image: school1,
    title: "Nurturing Excellence Since 1985",
    description:
      "Providing a world-class education that builds character, fosters creativity, and prepares students for a bright future.",
    buttonText: "Begin Your Journey",
    buttonTo: "/contact",
  },
  {
    image: libraryImg,
    title: "Where Every Child Thrives",
    description:
      "Our holistic approach combines academic excellence with moral development, creating well-rounded individuals ready to lead.",
    buttonText: "Discover Our Approach",
    buttonTo: "/about",
  },
  {
    image: school2,
    title: "A Legacy of Educational Excellence",
    description:
      "Join a community dedicated to nurturing young minds through innovative teaching, modern facilities, and unwavering commitment.",
    buttonText: "Join Our Family",
    buttonTo: "/contact",
  },
];

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentImage((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentImage((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[750px] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Image Slider */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentImage].image})` }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.7, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.2 }}
          />
        </AnimatePresence>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/60 to-slate-900/40" />
      </div>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-14 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            className="text-white max-w-full md:max-w-3xl"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/30 bg-amber-400/10 backdrop-blur-sm"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
              <span className="text-xs tracking-[0.2em] uppercase text-amber-200">Est. 1985</span>
            </motion.div>
            
            <motion.h1
              className="mt-6 sm:mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight tracking-tight"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {slides[currentImage].title}
            </motion.h1>
            
            <motion.p
              className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl lg:text-2xl text-slate-200 max-w-full md:max-w-2xl leading-relaxed font-light"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {slides[currentImage].description}
            </motion.p>
            
            <motion.div
              className="mt-8 sm:mt-10 flex flex-col sm:flex-wrap sm:flex-row gap-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 text-sm sm:text-base font-semibold px-8 py-4 sm:px-10 sm:py-5 rounded-lg shadow-xl shadow-amber-500/20 w-full sm:w-auto border-2 border-amber-400/50"
                asChild
              >
                <Link to={slides[currentImage].buttonTo}>
                  {slides[currentImage].buttonText}
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 bg-white/5 text-white hover:bg-white/10 hover:border-white/50 text-sm sm:text-base font-semibold px-8 py-4 sm:px-10 sm:py-5 rounded-lg backdrop-blur-sm w-full sm:w-auto"
                asChild
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="mt-12 sm:mt-16 grid grid-cols-3 gap-6 sm:gap-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Award className="h-5 w-5 text-amber-400" />
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-400">20+</p>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 tracking-wide">Years of Excellence</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Users className="h-5 w-5 text-amber-400" />
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-400">500+</p>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 tracking-wide">Students Enrolled</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Shield className="h-5 w-5 text-amber-400" />
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-400">100%</p>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 tracking-wide">Safe Environment</p>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 sm:bottom-12 left-4 sm:left-6 md:left-10 lg:left-14 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${currentImage === index ? "bg-amber-400 w-12" : "bg-white/30 w-6 hover:bg-white/50"}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Arrow Navigation */}
        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute right-20 md:right-24 bottom-8 sm:bottom-12 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all backdrop-blur-sm border border-white/20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-6 sm:right-8 bottom-8 sm:bottom-12 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all backdrop-blur-sm border border-white/20"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;