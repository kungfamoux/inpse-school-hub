import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import badge from "@/assets/inpse-badge.webp";
import { SCHOOL } from "@/data/schoolInfo";
import { telHref } from "@/lib/utils";

import { NewsletterSignup } from "./NewsletterSignup";

const linkClass = "inline-block py-1 underline-offset-4 hover:underline";

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-xl">{title}</h2>
      {children}
    </div>
  );
}

function ContactRow({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <Icon className="mt-2 size-5 shrink-0 text-secondary" aria-hidden="true" />
      <div className="grid justify-items-start">{children}</div>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="on-navy bg-primary text-primary-foreground">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1.2fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={badge}
              alt="INPSE school badge"
              width={576}
              height={576}
              loading="lazy"
              className="h-20 w-auto"
            />
            <span className="font-display text-3xl">INPSE</span>
          </div>
          <p className="mt-4 text-primary-muted">
            International Nursery and Primary School Enugu — Nurturing Excellence in Education since
            1985.
          </p>
        </div>

        <FooterColumn title="Quick Links">
          <ul className="grid gap-1">
            <li>
              <Link to="/about" className={linkClass}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/gallery" className={linkClass}>
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/news" className={linkClass}>
                Newsletter
              </Link>
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                Contact Us
              </Link>
            </li>
          </ul>
        </FooterColumn>

        <FooterColumn title="Contact Us">
          <ul className="grid gap-2">
            <ContactRow icon={MapPin}>
              <span className="py-1">17 Hill View, Trans Ekulu, Enugu, Nigeria</span>
            </ContactRow>
            <ContactRow icon={Phone}>
              {SCHOOL.phones.map((phone) => (
                <a key={phone} href={telHref(phone)} className={linkClass}>
                  {phone}
                </a>
              ))}
            </ContactRow>
            <ContactRow icon={Mail}>
              <a href={`mailto:${SCHOOL.principalEmail}`} className={linkClass}>
                Principal's Email
              </a>
              {SCHOOL.emails.map((email) => (
                <a key={email} href={`mailto:${email}`} className={linkClass}>
                  {email}
                </a>
              ))}
            </ContactRow>
            <ContactRow icon={Clock}>
              <span className="py-1">Mon – Fri: 8:00 AM – 4:00 PM</span>
            </ContactRow>
          </ul>
        </FooterColumn>

        <FooterColumn title="Newsletter">
          <NewsletterSignup />
        </FooterColumn>
      </div>

      <div className="shell">
        <div className="grid gap-1 border-t-2 border-primary-soft py-6 text-sm text-primary-muted">
          <p>
            © {new Date().getFullYear()} {SCHOOL.name}. All rights reserved.
          </p>
          <p>Website created by saint-tech concept in collaboration with EDUCORE.NIG.</p>
        </div>
      </div>
    </footer>
  );
}
