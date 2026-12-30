import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, GraduationCap, Users } from "lucide-react";

import { IconBadge } from "@/components/site/IconBadge";
import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TiltCard } from "@/components/site/TiltCard";
import { Button } from "@/components/ui/button";

const items = [
  {
    icon: Users,
    title: "School Open Day",
    description:
      "An open day for parents and guardians to visit the school, see our classrooms and facilities, and meet our teachers. Dates are shared in the newsletter.",
    cta: "Register Interest",
    link: "/contact",
  },
  {
    icon: GraduationCap,
    title: "Parent Workshops",
    description:
      "Practical workshops help parents learn how to guide their children at home, from reading together to managing screen time.",
    cta: "Learn More",
    link: "/contact",
  },
  {
    icon: CalendarDays,
    title: "PTA Meetings",
    description:
      "We meet regularly to discuss school progress, answer questions, and hear your ideas.",
    cta: "View Schedule",
    link: "/news",
  },
] as const;

export function GetInvolvedSection() {
  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-14">
        <div className="flex flex-col">
          <SectionHeading
            plate="Parents & Community"
            title="You Are Part of Your Child's Education"
            lead="At INPSE, parents and teachers are partners. Here is how you can stay involved in your child's learning."
          />
          <Reveal className="mt-8 aspect-[3/2] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-72 lg:relative lg:flex-1">
            <Photo
              name="assembly"
              alt="Pupils clapping together at morning assembly"
              sizes="(min-width: 1024px) 560px, 92vw"
              className="lg:absolute lg:inset-0"
            />
          </Reveal>
        </div>

        <div className="grid gap-6">
          {items.map((item, index) => (
            <Reveal key={item.title} order={index}>
              <TiltCard className="flex flex-col items-start gap-5 p-6 sm:flex-row md:p-7">
                <IconBadge icon={item.icon} />
                <div>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 mb-5 text-muted-foreground">{item.description}</p>
                  <Button variant="outline" asChild>
                    <Link to={item.link}>
                      {item.cta}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
