// src/components/home/HeroSection.tsx
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, BookOpen, Users, Star, Music, Monitor, School, Book } from "lucide-react";
import school1 from "@/assets/school 1.jpeg";
import school2 from "@/assets/school.jpg";
import musicImg from "@/assets/music.jpg";
import computerImg from "@/assets/computer.jpeg";
import inps1Img from "@/assets/inps1.jpg";
import libraryImg from "@/assets/library.jpeg";
import { motion, AnimatePresence } from 'framer-motion';

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const slides = [
    { 
      image: school1, 
      title: "Welcome to Our School", 
      description: "Where learning is an adventure!",
      buttonText: "Start Your Journey",
      icon: <Sparkles className="w-6 h-6" />
    },
    { 
      image: musicImg, 
      title: "Music & Arts", 
      description: "Discover the joy of music and creative expression!",
      buttonText: "Explore Arts",
      icon: <Music className="w-6 h-6" />
    },
    { 
      image: computerImg, 
      title: "Technology Learning", 
      description: "Preparing students for the digital future",
      buttonText: "Learn More",
      icon: <Monitor className="w-6 h-6" />
    },
    { 
      image: inps1Img, 
      title: "Our Beautiful Campus", 
      description: "A perfect environment for learning and growing",
      buttonText: "View Campus",
      icon: <School className="w-6 h-6" />
    },
    { 
      image: libraryImg, 
      title: "Learning Resources", 
      description: "Explore our well-stocked library and learning materials",
      buttonText: "Discover More",
      icon: <Book className="w-6 h-6" />
    },
    { 
      image: school2, 
      title: "Quality Education", 
      description: "Excellence in teaching and learning since our founding",
      buttonText: "Learn About Us",
      icon: <BookOpen className="w-6 h-6" />
    }
  ];

  const nextSlide = () => {
    setCurrentImage((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentImage((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    
    return () => clearInterval(timer);
  }, [currentImage]);

  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentImage].image})` }}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-purple-900/50" />
      </div>

      {/* Mascot Character */}
      <motion.div 
        className="absolute bottom-0 right-10 z-20 hidden lg:block"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <div className="relative">
          <div className="w-48 h-48 bg-yellow-300 rounded-full flex items-center justify-center">
            <span className="text-6xl">👩‍🏫</span>
          </div>
          <motion.div 
            className="absolute -top-4 -right-4 bg-white rounded-full p-2 shadow-lg"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              repeatType: "reverse", 
              duration: 2 
            }}
          >
            <Star className="w-8 h-8 text-yellow-400 fill-current" />
          </motion.div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            className="text-white max-w-2xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {slides[currentImage].title}
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-lg"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {slides[currentImage].description}
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button 
                size="lg" 
                className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 text-lg font-bold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group"
                onClick={() => setShowConfetti(true)}
              >
                {slides[currentImage].icon}
                {slides[currentImage].buttonText}
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 1.5 
                  }}
                >
                  →
                </motion.span>
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-3 h-3 rounded-full transition-all ${currentImage === index ? 'bg-yellow-400 w-8' : 'bg-white/50'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Confetti Effect */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div 
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onAnimationComplete={() => setTimeout(() => setShowConfetti(false), 3000)}
          >
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                initial={{ y: -100, opacity: 0 }}
                animate={{ 
                  y: window.innerHeight,
                  opacity: [0, 1, 0],
                  rotate: Math.random() * 360,
                  scale: Math.random() * 0.5 + 0.5
                }}
                transition={{
                  duration: Math.random() * 2 + 1,
                  delay: Math.random() * 0.5,
                  ease: "linear"
                }}
              >
                {['🎉', '✨', '🎈', '🎊', '👏', '🎨', '📚', '🎯', '🏆', '🌟'][Math.floor(Math.random() * 10)]}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeroSection;