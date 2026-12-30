import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Home, ImageOff, LayoutGrid, Maximize2, Search, Users, X } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { Lightbox } from "@/components/gallery/Lightbox";
import { IconBadge } from "@/components/site/IconBadge";
import { NamePlate } from "@/components/site/NamePlate";
import { PageBanner } from "@/components/site/PageBanner";
import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { TiltCard } from "@/components/site/TiltCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { filterGallery, galleryItems } from "@/data/gallery";
import { pageMeta } from "@/lib/page-meta";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  validateSearch: z.object({
    category: z.string().optional().catch(undefined),
    q: z.string().optional().catch(undefined),
  }),
  head: () =>
    pageMeta(
      "Gallery - INPSE Enugu",
      "Photos from the classrooms, library, STEM lab and campus of International Nursery and Primary School Enugu.",
    ),
  component: Gallery,
});

const categories = [
  { id: "all", label: "All Photos", icon: LayoutGrid },
  { id: "academics", label: "Academics", icon: BookOpen },
  { id: "campus", label: "Campus", icon: Home },
  { id: "activities", label: "Activities", icon: Users },
];

const categoryLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

function Gallery() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const query = search.q ?? "";
  const category = categories.some((c) => c.id === search.category)
    ? (search.category ?? "all")
    : "all";
  const items = filterGallery(galleryItems, category, query);

  const update = (next: { category?: string; q?: string }) => {
    const merged = { category, q: query, ...next };
    void navigate({
      search: {
        ...(merged.category !== "all" ? { category: merged.category } : {}),
        ...(merged.q ? { q: merged.q } : {}),
      },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <>
      <PageBanner
        plate="Gallery"
        title="Life at INPSE"
        lead="Moments from our classrooms, library, STEM lab, and campus — a glimpse of the community we are building together."
        photo="school-outdoor"
        photoAlt="Murals painted on the walls of the school"
        object="openBook"
      >
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-bold">
          <li>{galleryItems.length} Photos</li>
          <li>Nursery – Primary 6</li>
          <li>Est. 1985</li>
        </ul>
      </PageBanner>

      <section aria-label="Filter photos" className="z-30 border-b-2 bg-card md:sticky md:top-18">
        <div className="shell grid gap-4 py-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center">
          <div className="flex flex-wrap gap-2">
            {categories.map(({ id, label, icon: Icon }) => {
              const count =
                id === "all"
                  ? galleryItems.length
                  : galleryItems.filter((item) => item.category === id).length;
              const active = id === category;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ category: id })}
                  className={cn(
                    "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border-2 px-4 font-bold transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card hover:border-badge-ring hover:bg-muted",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                  <span className={active ? "text-primary-muted" : "text-muted-foreground"}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="relative">
            <Search
              className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="text"
              placeholder="Search photos or descriptions..."
              aria-label="Search gallery"
              value={query}
              onChange={(event) => update({ q: event.target.value })}
              className="px-12"
            />
            {query ? (
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-0.5 right-0.5"
                onClick={() => update({ q: "" })}
                aria-label="Clear search"
              >
                <X />
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-muted py-10 md:py-14">
        <div className="shell">
          <p role="status" className="mb-6 text-muted-foreground">
            Showing {items.length} of {galleryItems.length} photos
          </p>
          {items.length === 0 ? (
            <div className="animate-rise flex flex-col items-center py-20 text-center">
              <IconBadge icon={ImageOff} />
              <h2 className="mt-5 text-2xl">No photos found</h2>
              <p className="mt-2 mb-6 max-w-sm text-muted-foreground">
                Try a different search term or browse another category.
              </p>
              <Button onClick={() => update({ category: "all", q: "" })}>Clear filters</Button>
            </div>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <li key={item.id} className={cn("animate-rise", item.featured && "sm:col-span-2")}>
                  <Reveal order={index} className="h-full">
                    <TiltCard className="relative flex flex-col overflow-hidden">
                      <div
                        className={cn(
                          "relative overflow-hidden",
                          item.featured ? "aspect-[3/2] sm:aspect-[2.08/1]" : "aspect-[3/2]",
                        )}
                      >
                        <Photo
                          name={item.photo}
                          alt=""
                          sizes={
                            item.featured
                              ? "(min-width: 1024px) 780px, 92vw"
                              : "(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"
                          }
                          className="transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-lg bg-card text-primary">
                          <Maximize2 className="size-5" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="p-5">
                        <NamePlate>{categoryLabel(item.category)}</NamePlate>
                        <h2 className="mt-3 text-xl">
                          {/* The button's hit area covers the whole card. */}
                          <button
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl"
                          >
                            {item.title}
                          </button>
                        </h2>
                        <p className="mt-1 line-clamp-2 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </TiltCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Lightbox
        items={items}
        selectedId={selectedId}
        categoryLabel={categoryLabel}
        onSelect={setSelectedId}
      />
    </>
  );
}
