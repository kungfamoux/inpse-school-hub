import { cn } from "@/lib/utils";

import { NamePlate } from "./NamePlate";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  plate?: string;
  title: string;
  lead?: string;
  /** Set when the section behind it is navy. */
  onNavy?: boolean;
  className?: string;
}

export function SectionHeading({
  plate,
  title,
  lead,
  onNavy = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      {plate ? <NamePlate className="mb-5">{plate}</NamePlate> : null}
      <h2 className="text-3xl md:text-4xl lg:text-5xl">{title}</h2>
      {lead ? (
        <p
          className={cn(
            "mt-4 max-w-[60ch] text-lg text-pretty",
            onNavy ? "text-primary-muted" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}
