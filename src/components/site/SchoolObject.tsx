import type { CSSProperties } from "react";

import sprites from "@/components/hero3d/sprites.json";
import { cn } from "@/lib/utils";

const urls = import.meta.glob<string>("../../assets/hero/*.svg", {
  eager: true,
  import: "default",
});

export type SchoolObjectName =
  "pencilNavy" | "blockB" | "pencilAccent" | "blockA" | "blockC" | "books" | "openBook" | "globe";

export const schoolObjects = sprites.map((sprite) => ({
  ...sprite,
  key: sprite.key as SchoolObjectName,
}));

interface SchoolObjectProps {
  name: SchoolObjectName;
  className?: string;
  style?: CSSProperties;
}

/** A still picture of one object from the 3D hero, for phones and the other pages. */
export function SchoolObject({ name, className, style }: SchoolObjectProps) {
  const sprite = sprites.find((s) => s.key === name);
  if (!sprite) return null;
  return (
    <img
      src={urls[`../../assets/hero/${name}.svg`]}
      alt=""
      width={sprite.width}
      height={sprite.height}
      decoding="async"
      className={cn("animate-float pointer-events-none absolute h-auto select-none", className)}
      style={style}
    />
  );
}
