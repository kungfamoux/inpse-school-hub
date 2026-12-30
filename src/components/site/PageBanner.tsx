import type { ReactNode } from "react";

import type { PhotoName } from "@/lib/photos";

import { BadgeFrame } from "./BadgeFrame";
import { NamePlate } from "./NamePlate";
import { Photo } from "./Photo";
import { SchoolObject, type SchoolObjectName } from "./SchoolObject";

interface PageBannerProps {
  plate: string;
  title: string;
  lead: string;
  photo: PhotoName;
  photoAlt: string;
  /** The hero object that sits at the front of the badge on this page. */
  object: SchoolObjectName;
  children?: ReactNode;
}

export function PageBanner({
  plate,
  title,
  lead,
  photo,
  photoAlt,
  object,
  children,
}: PageBannerProps) {
  return (
    <section className="overflow-hidden bg-secondary text-secondary-foreground">
      <div className="shell grid items-center gap-8 py-10 sm:grid-cols-[minmax(0,1fr)_auto] md:gap-12 md:py-14">
        <div className="animate-rise">
          <NamePlate>{plate}</NamePlate>
          <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-[52ch] text-lg text-pretty md:text-xl">{lead}</p>
          {children}
        </div>
        <div className="animate-rise relative mx-auto w-60 [--delay:120ms] sm:w-56 md:w-72 lg:w-88">
          <BadgeFrame>
            <Photo name={photo} alt={photoAlt} sizes="(min-width: 1024px) 270px, 220px" priority />
          </BadgeFrame>
          <SchoolObject name={object} className="-bottom-3 -left-5 w-[36%]" />
        </div>
      </div>
    </section>
  );
}
