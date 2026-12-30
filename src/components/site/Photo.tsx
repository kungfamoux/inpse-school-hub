import { photoSources, type PhotoName } from "@/lib/photos";
import { cn } from "@/lib/utils";

interface PhotoProps {
  name: PhotoName;
  alt: string;
  /** CSS sizes for the browser to pick the smallest file that fits. */
  sizes: string;
  /** For the first picture a visitor sees; everything else loads as it nears the screen. */
  priority?: boolean;
  className?: string;
}

export function Photo({ name, alt, sizes, priority = false, className }: PhotoProps) {
  const { src, srcSet } = photoSources(name);
  const portrait = name.startsWith("staff-");
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={portrait ? 960 : 1200}
      height={portrait ? 1200 : 800}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("size-full object-cover", className)}
    />
  );
}
