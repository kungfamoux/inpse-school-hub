import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small label in the style of the "EST. 1985" plates on the school badge. */
export function NamePlate({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-block border-4 border-badge-ring bg-card px-3 py-1 text-sm leading-snug font-bold text-primary",
        className,
      )}
    >
      {children}
    </p>
  );
}
