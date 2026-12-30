import { useRef, type PointerEvent, type ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const MAX_TILT_DEGREES = 7;

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

/** The site's card, leaning gently toward the mouse. Touch and reduced-motion visitors get it flat. */
export function TiltCard({ children, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const lean = (event: PointerEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card || event.pointerType !== "mouse") return;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.dataset["tilting"] = "true";
    card.style.setProperty("--tilt-x", `${(-y * 2 * MAX_TILT_DEGREES).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 2 * MAX_TILT_DEGREES).toFixed(2)}deg`);
  };

  const settle = () => {
    const card = ref.current;
    if (!card) return;
    delete card.dataset["tilting"];
    card.style.removeProperty("--tilt-x");
    card.style.removeProperty("--tilt-y");
  };

  return (
    // The still outer box takes the mouse, so the leaning card never slips out from under it.
    <div className="group h-full" onPointerMove={lean} onPointerLeave={settle}>
      <Card ref={ref} className={cn("tilt h-full group-hover:shadow-lift", className)}>
        {children}
      </Card>
    </div>
  );
}
