import { createFileRoute } from "@tanstack/react-router";

import { CurriculumSection } from "@/components/home/CurriculumSection";
import { GetInvolvedSection } from "@/components/home/GetInvolvedSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ValuesSection } from "@/components/home/ValuesSection";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "INPSE - International Nursery and Primary School Enugu",
      "Excellence in education - International Nursery and Primary School Enugu provides quality education combining academic rigor with character development in Enugu State, Nigeria.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroSection />
      <ValuesSection />
      <CurriculumSection />
      <GetInvolvedSection />
    </>
  );
}
