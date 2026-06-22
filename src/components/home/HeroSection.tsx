import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import school1 from "@/assets/school building image.jpg";
import school2 from "@/assets/nurserysection.jpg";
import libraryImg from "@/assets/student using the library.jpg";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const slides = [
  {
    image: school1,
    title: "Excellence in Early and Primary Education",
    description:
      "INPSE provides a disciplined, nurturing environment where every child is guided to grow academically, socially, and morally.",
    buttonText: "Explore Admissions",
    buttonTo: "/contact",
  },
  {
    image: libraryImg,
    title: "A Learning Culture Built on Strong Foundations",
    description:
      "From literacy to digital skills, our students are equipped with the tools and support they need to thrive in a changing world.",
    buttonText: "View Academic Life",
    buttonTo: "/about",
  },
  {
    image: school2,
    title: "Safe Campus. Dedicated Teachers. Lasting Impact.",
    description:
      "Our experienced educators and structured programs create a balanced school experience that prepares children for long-term success.",
    buttonText: "Discover Our School",
    buttonTo: "/about",
  },
];

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentImage((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentImage((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[680px] overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentImage].image})` }}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 0.9 }}
          />
        </AnimatePresence>
      </div>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-14 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            className="text-white max-w-full md:max-w-3xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-blue-100">
              International Nursery & Primary School Enugu
            </span>
            <motion.h1
              className="mt-4 sm:mt-6 text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-semibold leading-tight"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {slides[currentImage].title}
            </motion.h1>
            <motion.p
              className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg lg:text-xl text-slate-100/90 max-w-full md:max-w-2xl leading-relaxed"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {slides[currentImage].description}
            </motion.p>
            <motion.div
              className="mt-6 sm:mt-9 flex flex-col sm:flex-wrap sm:flex-row gap-3 sm:gap-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-white text-slate-900 hover:bg-slate-100 text-sm sm:text-base font-semibold px-6 py-3 sm:px-8 sm:py-6 rounded-md shadow-lg w-full sm:w-auto"
                asChild
              >
                <Link to={slides[currentImage].buttonTo}>
                  {slides[currentImage].buttonText}
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white text-sm sm:text-base font-semibold px-6 py-3 sm:px-8 sm:py-6 rounded-md w-full sm:w-auto"
                asChild
              >
                <Link to="/gallery">View Gallery</Link>
              </Button>
            </motion.div>

            <motion.div
              className="mt-6 sm:mt-10 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75, duration: 0.5 }}
            >
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-semibold">20+</p>
                <p className="text-[10px] sm:text-xs md:text-sm text-slate-200/80">Years of Service</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-semibold">Qualified</p>
                <p className="text-[10px] sm:text-xs md:text-sm text-slate-200/80">Teaching Team</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-semibold">Safe</p>
                <p className="text-[10px] sm:text-xs md:text-sm text-slate-200/80">Learning Environment</p>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-6 md:left-10 lg:left-14 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`h-2 rounded-full transition-all ${currentImage === index ? "bg-white w-10" : "bg-white/50 w-4"}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute right-16 md:right-20 bottom-4 sm:bottom-6 bg-white/15 hover:bg-white/30 text-white p-2 sm:p-2.5 rounded-md transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-4 sm:right-6 bottom-4 sm:bottom-6 bg-white/15 hover:bg-white/30 text-white p-2 sm:p-2.5 rounded-md transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;