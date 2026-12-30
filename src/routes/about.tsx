import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  CheckCircle,
  Heart,
  Lightbulb,
  MapPin,
  Target,
  Users,
} from "lucide-react";

import { IconBadge } from "@/components/site/IconBadge";
import { InfoCard } from "@/components/site/InfoCard";
import { PageBanner } from "@/components/site/PageBanner";
import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TiltCard } from "@/components/site/TiltCard";
import { Card } from "@/components/ui/card";
import { SCHOOL } from "@/data/schoolInfo";
import { pageMeta } from "@/lib/page-meta";
import type { PhotoName } from "@/lib/photos";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "About Us - INPSE Enugu",
      "The story, vision, mission, core values and staff of International Nursery and Primary School Enugu, nurturing excellence since 1985.",
    ),
  component: About,
});

const missionPoints = [
  "Foster academic excellence through innovative teaching",
  "Instill strong moral values and character",
  "Provide state-of-the-art facilities",
  "Encourage global perspectives",
  "Partner with parents in education",
];

const coreValues = [
  {
    icon: Award,
    title: "Excellence",
    description: "Striving for the highest standards in all we do",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Upholding strong moral principles and ethics",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building strong relationships and partnerships",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Embracing creativity and new ideas in education",
  },
];

const staff: Array<{ name: string; role?: string; photo: PhotoName }> = [
  { name: "Mrs Ogbonna", role: "Headmistress, Nursery Section", photo: "staff-ogbonna" },
  { name: "Mrs Obi Adaobi", role: "Headmistress, Primary Section", photo: "staff-obi-adaobi" },
  { name: "Mrs Okoil Bridget", role: "School Administrator", photo: "staff-okoil-bridget" },
  { name: "Mrs Otubelu J.", photo: "staff-otubelu-j" },
];

function About() {
  return (
    <>
      <PageBanner
        plate="About INPSE"
        title="Nurturing Excellence Since 1985"
        lead="Empowering students with quality education and strong character development in Enugu"
        photo="students-with-book"
        photoAlt="Two pupils sharing a book in the library"
        object="books"
      />

      <section className="py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div>
            <SectionHeading title="Our Story" />
            <Reveal className="mt-6 grid max-w-[65ch] gap-5 text-lg text-muted-foreground">
              <p>
                International Nursery and Primary School is an educational center for academic
                excellence based in Enugu State. We serve over 500 pupils across three major class
                divisions – Pre-nursery, Nursery, and Primary.
              </p>
              <p>
                Since our inception, INPS has continued to develop its academic, arts, and other
                extra-curricular programs that have elevated our pupils' strength of character,
                leading to the development of high-achieving individuals for the Nigerian society.
              </p>
            </Reveal>
            <Reveal className="mt-8">
              <blockquote className="rounded-2xl bg-primary p-7 text-primary-foreground">
                <BookOpen className="size-7 text-secondary" aria-hidden="true" />
                <p className="mt-4 font-display text-2xl leading-snug text-pretty">
                  "Our mission is to be the first choice for families in Enugu who want a good
                  character-centered pre-secondary education for their children."
                </p>
              </blockquote>
            </Reveal>
          </div>

          <div className="grid content-start gap-6">
            <Reveal className="aspect-[3/2] overflow-hidden rounded-2xl">
              <Photo
                name="nursery-class"
                alt="Nursery children working at their tables"
                sizes="(min-width: 1024px) 520px, 92vw"
              />
            </Reveal>
            <Reveal>
              <InfoCard icon={MapPin} title="Visit Us">
                <span className="block font-bold text-foreground">
                  17 Hill View, Trans Ekulu Enugu
                </span>
                <span className="mt-2 block">
                  We welcome visitors during school hours. Please contact us to schedule a tour of
                  our facilities.
                </span>
              </InfoCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-muted py-16 md:py-24">
        <div className="shell">
          <SectionHeading
            plate="Our Guiding Principles"
            title="Building the Foundation for Lifelong Success"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <Reveal>
                <Card className="p-6 md:p-8">
                  <div className="flex items-center gap-4">
                    <IconBadge icon={Lightbulb} />
                    <h3 className="text-2xl">Our Vision</h3>
                  </div>
                  <p className="mt-5 text-lg text-muted-foreground">
                    To be the leading educational institution in Nigeria, recognized for academic
                    excellence, character development, and producing well-rounded individuals who
                    contribute positively to society.
                  </p>
                </Card>
              </Reveal>
              <Reveal className="relative aspect-[3/2] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-48 lg:flex-1">
                <Photo
                  name="library-shelves"
                  alt="Full bookshelves in the school library"
                  sizes="(min-width: 1024px) 580px, 92vw"
                  className="absolute inset-0"
                />
              </Reveal>
            </div>
            <Reveal order={1}>
              <Card className="h-full p-6 md:p-8">
                <div className="flex items-center gap-4">
                  <IconBadge icon={Target} />
                  <h3 className="text-2xl">Our Mission</h3>
                </div>
                <p className="mt-5 text-lg text-muted-foreground">
                  To provide quality education in a nurturing environment where every child can
                  discover their potential, develop critical thinking skills, and grow into
                  responsible global citizens.
                </p>
                <ul className="mt-6 grid gap-3">
                  {missionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle
                        className="mt-1 size-5 shrink-0 text-badge-ring"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="on-navy bg-primary py-16 text-primary-foreground md:py-24">
        <div className="shell">
          <SectionHeading
            onNavy
            plate="What We Stand For"
            title="Our Core Values"
            lead="The principles that guide our educational philosophy and daily operations"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, index) => (
              <Reveal key={value.title} order={index}>
                <InfoCard icon={value.icon} title={value.title}>
                  {value.description}
                </InfoCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="shell">
          <SectionHeading
            plate="Management"
            title="The School Management"
            lead={SCHOOL.academics.teachers}
          />
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {staff.map((person, index) => (
              <li key={person.name}>
                <Reveal order={index}>
                  <TiltCard className="overflow-hidden">
                    <div className="aspect-[4/5] overflow-hidden">
                      <Photo
                        name={person.photo}
                        alt={`Portrait of ${person.name}`}
                        sizes="(min-width: 1024px) 280px, 46vw"
                        className="object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="text-lg sm:text-xl">{person.name}</h3>
                      {person.role ? (
                        <p className="mt-1 text-sm text-muted-foreground">{person.role}</p>
                      ) : null}
                    </div>
                  </TiltCard>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
