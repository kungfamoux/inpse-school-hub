import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** An icon in the school badge's navy disc and sky ring. */
export function IconBadge({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        "tilt-raise inline-flex size-14 shrink-0 items-center justify-center rounded-full border-4 border-badge-ring bg-primary text-primary-foreground",
        className,
      )}
    >
      <Icon className="size-6" aria-hidden="true" />
    </span>
  );
}
