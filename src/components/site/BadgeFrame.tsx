import { useId, type ReactNode } from "react";

import { SCHOOL } from "@/data/schoolInfo";
import { cn } from "@/lib/utils";

/** The school badge as a picture frame: navy band, sky rings and the motto around a round photo. */
export function BadgeFrame({ children, className }: { children: ReactNode; className?: string }) {
  const arc = useId();
  return (
    <div className={cn("aspect-square", className)}>
      <div className="relative size-full rounded-full bg-primary shadow-lift">
        <div className="absolute inset-[13%] overflow-hidden rounded-full">{children}</div>
        <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden="true">
          <g fill="none" className="stroke-badge-ring" strokeWidth="8">
            <circle cx="200" cy="200" r="196" />
            <circle cx="200" cy="200" r="149" />
          </g>
          <path id={arc} d="M 37 200 A 163 163 0 0 1 363 200" fill="none" />
          <text
            className="fill-primary-foreground font-display uppercase"
            fontSize="25"
            letterSpacing="2.5"
            textAnchor="middle"
          >
            <textPath href={`#${arc}`} startOffset="50%">
              {SCHOOL.motto}
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}
