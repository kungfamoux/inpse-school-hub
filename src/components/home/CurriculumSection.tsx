import {
  BookOpen,
  Calculator,
  Globe,
  Languages,
  Leaf,
  Monitor,
  Music,
  Palette,
} from "lucide-react";

import { InfoCard } from "@/components/site/InfoCard";
import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

const subjects = [
  {
    icon: BookOpen,
    title: "English Language",
    description:
      "Strong reading, writing, and speaking skills help children express themselves clearly and confidently.",
  },
  {
    icon: Calculator,
    title: "Mathematics",
    description:
      "We build number sense, problem-solving, and logical thinking through practical examples and everyday situations.",
  },
  {
    icon: Globe,
    title: "Social Studies",
    description:
      "Children learn about their community, Nigerian history, and the world around them.",
  },
  {
    icon: Leaf,
    title: "Basic Science",
    description:
      "Simple experiments and observations help children understand how the world works.",
  },
  {
    icon: Monitor,
    title: "Computer Studies",
    description: "Pupils learn typing, digital safety, and basic computer skills in our ICT lab.",
  },
  {
    icon: Languages,
    title: "French Language",
    description:
      "Early French lessons introduce children to a second language and open doors to new cultures.",
  },
  {
    icon: Music,
    title: "Music & Arts",
    description: "Singing, rhythm, and performance help children build confidence and creativity.",
  },
  {
    icon: Palette,
    title: "Creative Arts",
    description:
      "Drawing, painting, and craft activities develop imagination and fine motor skills.",
  },
];

export function CurriculumSection() {
  return (
    <section className="on-navy bg-primary py-16 text-primary-foreground md:py-24">
      <div className="shell">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:gap-12">
          <Reveal className="aspect-[3/2] overflow-hidden rounded-2xl max-md:order-last">
            <Photo
              name="classroom-reading"
              alt="Pupils reading together in class"
              sizes="(min-width: 768px) 500px, 92vw"
            />
          </Reveal>
          <SectionHeading
            onNavy
            plate="What We Teach"
            title="Learning That Prepares Children for Life"
            lead="From English and maths to music, French, and computer skills, our programme gives every child the tools to succeed."
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((subject, index) => (
            <Reveal key={subject.title} order={index}>
              <InfoCard icon={subject.icon} title={subject.title}>
                {subject.description}
              </InfoCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
