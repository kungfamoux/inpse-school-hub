import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { ContactForm } from "@/components/ContactForm";
import { IconBadge } from "@/components/site/IconBadge";
import { PageBanner } from "@/components/site/PageBanner";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SCHOOL } from "@/data/schoolInfo";
import { pageMeta } from "@/lib/page-meta";
import { telHref } from "@/lib/utils";

const MAP_URL = `https://maps.google.com/maps?q=${encodeURIComponent(SCHOOL.address)}&z=16&output=embed`;

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta(
      "Contact Us - INPSE Enugu",
      "Call, email, visit or send a message to International Nursery and Primary School Enugu, 17 Hill View, Trans Ekulu.",
    ),
  component: Contact,
});

function ContactDetail({
  icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <IconBadge icon={icon} />
      <div>
        <h3 className="text-xl">{title}</h3>
        <div className="grid justify-items-start text-muted-foreground">{children}</div>
      </div>
    </li>
  );
}

const linkClass = "py-1 text-link underline-offset-4 hover:underline";

function Contact() {
  return (
    <>
      <PageBanner
        plate="Contact Us"
        title="Get in Touch"
        lead="We'd love to hear from you. Send us a message and we'll respond as soon as possible."
        photo="nursery-building"
        photoAlt="The nursery building and its play area"
        object="globe"
      />

      <section className="bg-muted py-16 md:py-24">
        <div className="shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              title="Contact Information"
              lead="Reach out to us through any of these channels:"
            />
            <Reveal className="mt-8">
              <ul className="grid gap-6 sm:grid-cols-2">
                <ContactDetail icon={MapPin} title="Address">
                  <p>17 Hill View, Trans Ekulu, Enugu, Enugu State</p>
                </ContactDetail>
                <ContactDetail icon={Phone} title="Phone">
                  {SCHOOL.phones.map((phone) => (
                    <a key={phone} href={telHref(phone)} className={linkClass}>
                      {phone}
                    </a>
                  ))}
                </ContactDetail>
                <ContactDetail icon={Mail} title="Email">
                  {SCHOOL.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className={linkClass}>
                      {email}
                    </a>
                  ))}
                </ContactDetail>
                <ContactDetail icon={Clock} title="Hours">
                  <p>Mon-Fri: 8:00 AM - 4:00 PM</p>
                  <p>Sat: 9:00 AM - 1:00 PM</p>
                </ContactDetail>
              </ul>
            </Reveal>
            <Reveal className="mt-10">
              <iframe
                title="Map showing the school's location in Enugu"
                src={MAP_URL}
                loading="lazy"
                allowFullScreen
                className="h-72 w-full rounded-2xl border-2 bg-secondary"
              />
            </Reveal>
          </div>
          <Reveal order={1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
