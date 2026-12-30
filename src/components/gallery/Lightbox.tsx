import { ChevronLeft, ChevronRight } from "lucide-react";
import type { KeyboardEvent } from "react";

import { NamePlate } from "@/components/site/NamePlate";
import { Photo } from "@/components/site/Photo";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/utils";

interface LightboxProps {
  items: GalleryItem[];
  selectedId: number | null;
  categoryLabel: (category: string) => string;
  onSelect: (id: number | null) => void;
}

export function Lightbox({ items, selectedId, categoryLabel, onSelect }: LightboxProps) {
  const index = items.findIndex((item) => item.id === selectedId);
  const item = items[index];

  const move = (step: number) => {
    const next = items[(index + step + items.length) % items.length];
    if (next) onSelect(next.id);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onSelect(null)}>
      {item ? (
        <DialogContent
          onKeyDown={onKeyDown}
          className="max-h-[94dvh] max-w-5xl gap-0 overflow-y-auto p-0"
        >
          <div className="relative bg-primary">
            <Photo
              name={item.photo}
              alt={item.title}
              sizes="(min-width: 1024px) 1024px, 96vw"
              priority
              className="h-auto max-h-[62dvh] object-contain"
            />
            {items.length > 1 ? (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute bottom-4 left-4"
                  onClick={() => move(-1)}
                  aria-label="Previous photo"
                >
                  <ChevronLeft />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-4 bottom-4"
                  onClick={() => move(1)}
                  aria-label="Next photo"
                >
                  <ChevronRight />
                </Button>
              </>
            ) : null}
          </div>

          <div className="p-5 md:p-7">
            <div className="flex items-center justify-between gap-4">
              <NamePlate>{categoryLabel(item.category)}</NamePlate>
              <p className="text-muted-foreground">
                {index + 1} / {items.length}
              </p>
            </div>
            <DialogTitle className="mt-4 font-display text-2xl leading-tight font-normal">
              {item.title}
            </DialogTitle>
            <DialogDescription className="mt-2 text-base">{item.description}</DialogDescription>
          </div>

          {items.length > 1 ? (
            <div className="flex gap-2 overflow-x-auto bg-muted p-4">
              {items.map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onSelect(other.id)}
                  aria-label={`View ${other.title}`}
                  aria-current={other.id === item.id}
                  className={cn(
                    "h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-lg border-4 transition-colors",
                    other.id === item.id
                      ? "border-accent"
                      : "border-transparent hover:border-badge-ring",
                  )}
                >
                  <Photo name={other.photo} alt="" sizes="96px" />
                </button>
              ))}
            </div>
          ) : null}
        </DialogContent>
      ) : null}
    </Dialog>
  );
}
