import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { IconBadge } from "./IconBadge";
import { TiltCard } from "./TiltCard";

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  /** A link or button at the foot of the card. */
  action?: ReactNode;
}

export function InfoCard({ icon, title, children, action }: InfoCardProps) {
  return (
    <TiltCard className="flex flex-col items-start p-6">
      <IconBadge icon={icon} />
      <h3 className="mt-5 text-xl">{title}</h3>
      <p className="mt-2 text-muted-foreground">{children}</p>
      {action ? <div className="mt-auto pt-5">{action}</div> : null}
    </TiltCard>
  );
}
