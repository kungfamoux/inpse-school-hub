import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, Heart, TrendingUp, Trophy } from "lucide-react";

import { InfoCard } from "@/components/site/InfoCard";
import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

const values = [
  {
    icon: Heart,
    title: "Character First",
    description:
      "We teach honesty, respect, and discipline every day, so good habits become part of who our pupils are.",
    link: "/about",
  },
  {
    icon: TrendingUp,
    title: "Parents Stay Close",
    description:
      "We keep families informed with regular updates, open communication, and a warm welcome at every event.",
    link: "/about",
  },
  {
    icon: Trophy,
    title: "Results That Count",
    description:
      "Our pupils do well in exams and competitions, including the Mathematics Association of Nigeria Olympiad.",
    link: "/news",
  },
  {
    icon: Award,
    title: "A Long Record of Success",
    description:
      "Since 1985, INPSE graduates have gone on to thrive in secondary school and beyond.",
    link: "/about",
  },
] as const;

export function ValuesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:gap-12">
          <SectionHeading
            plate="Why Parents Choose Us"
            title="A School Built on Trust and Tradition"
            lead="For over four decades, INPSE has helped children grow into confident, capable young people. Here is what parents notice first."
          />
          <Reveal className="aspect-[3/2] overflow-hidden rounded-2xl">
            <Photo
              name="school-outdoor"
              alt="Murals on the school wall: “Your future is created by what you do today, not tomorrow”"
              sizes="(min-width: 768px) 500px, 92vw"
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal key={value.title} order={index}>
              <InfoCard
                icon={value.icon}
                title={value.title}
                action={
                  <Link
                    to={value.link}
                    className="inline-flex min-h-11 items-center gap-2 font-bold text-link underline-offset-4 hover:underline"
                  >
                    Learn More
                    <span className="sr-only"> about {value.title}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                }
              >
                {value.description}
              </InfoCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
