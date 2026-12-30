import { Link } from "@tanstack/react-router";
import { Award, ChevronLeft, ChevronRight, Pause, Play, Shield, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { NamePlate } from "@/components/site/NamePlate";
import { Photo } from "@/components/site/Photo";
import { Button } from "@/components/ui/button";
import type { PhotoName } from "@/lib/photos";
import { cn } from "@/lib/utils";

import { HeroVisual } from "./HeroVisual";

const SLIDE_MS = 7000;

const slides: Array<{
  photo: PhotoName;
  photoAlt: string;
  title: string;
  description: string;
  buttonText: string;
  buttonTo: "/contact" | "/about";
}> = [
  {
    photo: "stem-lab",
    photoAlt: "The school's STEM and robotics laboratory",
    title: "Nurturing Excellence Since 1985",
    description:
      "Providing a world-class education that builds character, fosters creativity, and prepares students for a bright future.",
    buttonText: "Begin Your Journey",
    buttonTo: "/contact",
  },
  {
    photo: "library-study",
    photoAlt: "Pupils studying in the school library",
    title: "Where Every Child Thrives",
    description:
      "Our holistic approach combines academic excellence with moral development, creating well-rounded individuals ready to lead.",
    buttonText: "Discover Our Approach",
    buttonTo: "/about",
  },
  {
    photo: "nursery-building",
    photoAlt: "The nursery building and its play area",
    title: "A Legacy of Educational Excellence",
    description:
      "Join a community dedicated to nurturing young minds through innovative teaching, modern facilities, and unwavering commitment.",
    buttonText: "Join Our Family",
    buttonTo: "/contact",
  },
];

const stats = [
  { icon: Award, value: "40+", label: "Years of Excellence" },
  { icon: Users, value: "500+", label: "Pupils Enrolled" },
  { icon: Shield, value: "100%", label: "Safe Environment" },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  // The other two photos wait until the page has settled, so the first one arrives sooner.
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const id = setTimeout(() => setShowAll(true), 2500);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setCurrent((n) => (n + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [playing]);

  const goTo = (index: number) => {
    setPlaying(false);
    setShowAll(true);
    setCurrent((index + slides.length) % slides.length);
  };

  return (
    <section aria-label="Welcome to INPSE" className="overflow-hidden bg-secondary">
      <div className="shell grid items-center gap-x-8 gap-y-2 pt-10 pb-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:pt-12 lg:pb-14">
        <div className="animate-rise">
          <NamePlate>Est. 1985</NamePlate>

          {/* All slides share one grid cell, so the page never jumps when the words change. */}
          <div className="mt-6 grid">
            {slides.map((slide, index) => {
              const active = index === current;
              const Title = active ? "h1" : "p";
              return (
                <div
                  key={slide.title}
                  className={cn("flex flex-col [grid-area:1/1]", !active && "invisible")}
                  aria-hidden={!active}
                >
                  <div className={active ? "animate-rise" : undefined}>
                    <Title className="font-display text-4xl leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
                      {slide.title}
                    </Title>
                    <p className="mt-5 max-w-[46ch] text-lg text-pretty lg:text-xl">
                      {slide.description}
                    </p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-4">
                    <Button size="lg" asChild>
                      <Link to={slide.buttonTo}>{slide.buttonText}</Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                      <Link to="/about">Learn More</Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 -ml-3 flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => goTo(current - 1)}
              aria-label="Previous slide"
            >
              <ChevronLeft />
            </Button>
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === current}
                className="flex h-11 cursor-pointer items-center px-1.5"
              >
                <span
                  className={cn(
                    "h-3 rounded-full border-2 border-primary transition-[width]",
                    index === current ? "w-10 bg-primary" : "w-3",
                  )}
                />
              </button>
            ))}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => goTo(current + 1)}
              aria-label="Next slide"
            >
              <ChevronRight />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause slides" : "Play slides"}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
          </div>
        </div>

        <div className="animate-rise mx-auto w-full max-w-100 [--delay:120ms] md:-mr-6 md:max-w-none lg:-mr-10">
          <HeroVisual>
            {slides.map((slide, index) =>
              index === 0 || showAll ? (
                <div
                  key={slide.photo}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700",
                    index === current ? "opacity-100" : "opacity-0",
                  )}
                  aria-hidden={index !== current}
                >
                  <Photo
                    name={slide.photo}
                    alt={slide.photoAlt}
                    sizes="(min-width: 768px) 420px, 280px"
                    priority={index === 0}
                  />
                </div>
              ) : null,
            )}
          </HeroVisual>
        </div>
      </div>

      <div className="bg-primary text-primary-foreground">
        <dl className="shell grid grid-cols-3 gap-4 py-6 md:py-7">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col-reverse items-center gap-1 text-center md:flex-row-reverse md:justify-center md:gap-4 md:text-left"
            >
              <dt className="text-sm leading-snug text-primary-muted md:text-base">{label}</dt>
              <dd className="flex items-center gap-2 font-display text-3xl md:text-4xl">
                <Icon className="size-6 text-secondary" aria-hidden="true" />
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
