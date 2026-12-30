import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, Calendar, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { IconBadge } from "@/components/site/IconBadge";
import { PageBanner } from "@/components/site/PageBanner";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SCHOOL } from "@/data/schoolInfo";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/news")({
  head: () =>
    pageMeta(
      "Newsletter - INPSE Enugu",
      "The INPSE school newsletter: a welcome to parents and guardians and the Second Term 2026/2027 school calendar.",
    ),
  component: News,
});

function NewsCard({
  icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <Card className="p-6 md:p-8">
      <div className="mb-5 flex items-center gap-4">
        <IconBadge icon={icon} />
        <h2 className="text-2xl">{title}</h2>
      </div>
      {children}
    </Card>
  );
}

function News() {
  return (
    <>
      <PageBanner
        plate="2026/2027 Session • Second Term"
        title="Newsletter"
        lead="News for parents and guardians, and the dates to keep this term."
        photo="student-reading"
        photoAlt="A pupil reading at her desk"
        object="pencilAccent"
      />

      <section className="bg-muted py-16 md:py-24">
        <div className="shell grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="grid gap-6">
            <Reveal>
              <NewsCard icon={Mail} title="Dear Parents/Guardians">
                <p className="text-lg text-muted-foreground">
                  Welcome to the Second Term of the academic year. We hope you had a restful
                  mid-term break with your children. As we look ahead to the rest of the session,
                  we are filled with excitement and anticipation for the opportunities and
                  achievements that lie ahead. This term is a crucial one as we build on the
                  progress made so far and prepare our pupils for the final stretch of the year.
                  With your continued support and partnership, we are confident that it will be
                  both productive and rewarding. Thank you for your ongoing commitment to your
                  child's education. Let's make this term a memorable and successful one together.
                </p>
              </NewsCard>
            </Reveal>
            <Reveal>
              <NewsCard icon={AlertCircle} title="Need More Information?">
                <p className="text-lg text-muted-foreground">
                  For any questions about the school calendar or activities, please contact us.
                </p>
                <Button className="mt-6" asChild>
                  <Link to="/contact">Contact School Office</Link>
                </Button>
              </NewsCard>
            </Reveal>
          </div>

          <Reveal order={1}>
            <NewsCard icon={Calendar} title="School Calendar">
              <dl className="grid">
                {SCHOOL.calendar.events.map(({ date, event }) => (
                  <div
                    key={date}
                    className="grid gap-x-5 border-t-2 py-3 sm:grid-cols-[13rem_minmax(0,1fr)]"
                  >
                    <dt className="text-link">{date}</dt>
                    <dd className="font-bold">{event}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 rounded-lg bg-secondary px-4 py-3 font-bold">
                All Public Holidays are observed
              </p>
            </NewsCard>
          </Reveal>
        </div>
      </section>
    </>
  );
}
