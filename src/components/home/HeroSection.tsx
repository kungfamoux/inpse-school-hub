import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import school1 from "@/assets/school 1.jpeg";
import school2 from "@/assets/school.jpg";

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = [school1, school2];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div 
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === currentImage ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>
      
      <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
          INTERNATIONAL NURSERY AND PRIMARY SCHOOL
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Building Excellence, Character, and Success Through Quality Education
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" asChild>
            <a href="/contact">Enroll Your Child</a>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
            <a href="/about">Learn More</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
