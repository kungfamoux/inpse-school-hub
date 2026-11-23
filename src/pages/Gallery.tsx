import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  LayoutGrid,
  BookOpen,
  Home,
  Users,
  Maximize2,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useUserBehavior } from "@/hooks/useUserBehavior";

import nurserySchool from "@/assets/nursery school.jpg";
import nurseryBuilding from "@/assets/nusery section view.jpg";
import stemLab from "@/assets/stem lab image.jpg";
import studentWithBook from "@/assets/student with book.jpg";
import outdoorSchool from "@/assets/outdoor image of the school.jpg";
import assembly from "@/assets/assembly.jpg";
import primary4Yellow from "@/assets/primary 4 yellow.jpg";
import drawingsWall from "@/assets/drwings in the school wall.jpg";

type GalleryItem = {
  id: number;
  src: string;
  title: string;
  description: string;
  category: string;
  featured?: boolean;
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: nurserySchool,
    title: "Nursery Student Reading",
    description: "A young learner from our Nursery section is pictured engrossed in a book, showing the early love of reading we nurture from the very first years.",
    category: "academics",
  },
  {
    id: 2,
    src: nurseryBuilding,
    title: "Nursery Building",
    description: "A view of our Nursery building, designed to be warm, safe, and stimulating for our youngest pupils as they begin their educational journey.",
    category: "campus",
  },
  {
    id: 3,
    src: stemLab,
    title: "STEM & Robotics Lab",
    description: "Our newly built STEM/Robotics laboratory, equipped with modern tools and resources to inspire innovation, critical thinking, and hands-on learning.",
    category: "academics",
  },
  {
    id: 4,
    src: studentWithBook,
    title: "Library & Reading",
    description: "Students using the library, surrounded by books and learning resources that support research, imagination, and a lifelong passion for reading.",
    category: "academics",
  },
  {
    id: 5,
    src: outdoorSchool,
    title: "Outdoor View & Inspiration",
    description: "An outdoor view of our school building featuring inspirational wall murals: “Your future is created by what you do today, not tomorrow” and “Reading will take you everywhere!”",
    category: "campus",
    featured: true,
  },
  {
    id: 6,
    src: assembly,
    title: "Morning Assembly",
    description: "Morning assembly filled with energy! Students gathered in the courtyard clapping along as their teacher leads the morning routine, building community and discipline.",
    category: "activities",
  },
  {
    id: 7,
    src: primary4Yellow,
    title: "Primary 4 Class",
    description: "Building a strong foundation for the future, one lesson at a time.",
    category: "academics",
  },
  {
    id: 8,
    src: drawingsWall,
    title: "Drawings on the School Wall",
    description: "Creative artwork displayed on the school walls, adding color, inspiration, and a sense of pride to our campus environment.",
    category: "campus",
  },
];

const categories: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "all", label: "All Photos", icon: LayoutGrid },
  { id: "academics", label: "Academics", icon: BookOpen },
  { id: "campus", label: "Campus", icon: Home },
  { id: "activities", label: "Activities", icon: Users },
];

const categoryLabel = (id: string) =>
  categories.find((c) => c.id === id)?.label ?? id;

const Gallery = () => {
  const { trackEvent } = useUserBehavior();
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    trackEvent('/gallery', 'page_view');
  }, [trackEvent]);

  const filteredItems = galleryItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesQuery =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const openLightbox = (item: GalleryItem) => {
    const index = filteredItems.findIndex((i) => i.id === item.id);
    setCurrentIndex(index === -1 ? 0 : index);
    setSelected(item);
  };

  const navigate = (direction: "prev" | "next") => {
    if (filteredItems.length === 0) return;
    const newIndex =
      direction === "prev"
        ? (currentIndex - 1 + filteredItems.length) % filteredItems.length
        : (currentIndex + 1) % filteredItems.length;
    setCurrentIndex(newIndex);
    setSelected(filteredItems[newIndex]);
  };

  // Keyboard navigation inside the lightbox
  useEffect(() => {
    if (!selected) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") navigate("prev");
      if (e.key === "ArrowRight") navigate("next");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const clearFilters = () => {
    setActiveCategory("all");
    setQuery("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        {/* Hero */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${outdoorSchool})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950/80" />
          <div className="relative container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block mb-5 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-amber-300 bg-amber-400/10 border border-amber-300/30 rounded-full backdrop-blur-sm">
                Gallery
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
                Life at <span className="text-amber-400">INPSE</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
                Moments from our classrooms, library, STEM lab, and campus — a glimpse of the
                community we are building together.
              </p>
              <div className="mt-8 flex items-center justify-center gap-8 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  {galleryItems.length} Photos
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Nursery – Primary 6
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Est. 1985
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Sticky filters */}
        <section className="sticky top-16 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200 shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => {
                  const count =
                    cat.id === "all"
                      ? galleryItems.length
                      : galleryItems.filter((i) => i.category === cat.id).length;
                  const Icon = cat.icon;
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                        active
                          ? "bg-slate-900 text-white border-slate-900 shadow-md"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {cat.label}
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${
                          active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search photos or descriptions..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-2.5 rounded-full border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-400 transition-all"
                  aria-label="Search gallery"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 text-center lg:text-left">
              Showing {filteredItems.length} of {galleryItems.length} photos
            </p>
          </div>
        </section>

        {/* Grid */}
        <section className="py-14 bg-slate-50">
          <div className="container mx-auto px-4">
            {filteredItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-24 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center mb-5">
                  <ImageOff className="h-7 w-7 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">No photos found</h3>
                <p className="text-slate-500 mb-6 max-w-sm">
                  Try a different search term or browse another category.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition-colors"
                >
                  Clear filters
                </button>
              </motion.div>
            ) : (
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35 }}
                      className={item.featured ? "sm:col-span-2" : ""}
                    >
                      <div
                        className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
                        onClick={() => openLightbox(item)}
                      >
                        <div
                          className={`relative overflow-hidden ${
                            item.featured
                              ? "aspect-[16/9] lg:aspect-[21/9]"
                              : "aspect-[4/3]"
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />

                          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold uppercase tracking-wider">
                            {categoryLabel(item.category)}
                          </span>

                          <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Maximize2 className="h-4 w-4" />
                          </div>

                          <div className="absolute bottom-0 left-0 right-0 p-5">
                            <h3 className="text-white text-lg md:text-xl font-bold leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-slate-200/80 text-sm mt-1.5 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden bg-slate-950 border-none rounded-2xl">
          <DialogTitle className="sr-only">{selected?.title}</DialogTitle>
          {selected && (
            <div className="relative">
              {/* Top bar */}
              <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/70 to-transparent">
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-semibold uppercase tracking-wider">
                  {categoryLabel(selected.category)}
                </span>
                <span className="text-white/80 text-sm font-medium">
                  {currentIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    onClick={() => navigate("prev")}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={() => navigate("next")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              <div className="bg-black">
                <img
                  src={selected.src}
                  alt={selected.title}
                  className="w-full max-h-[62vh] object-contain"
                />
              </div>

              <div className="p-6 bg-slate-950">
                <h3 className="text-xl font-bold text-white mb-2">{selected.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{selected.description}</p>
              </div>

              {/* Thumbnails */}
              {filteredItems.length > 1 && (
                <div className="flex gap-2 overflow-x-auto p-4 bg-slate-900 border-t border-white/10">
                  {filteredItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => openLightbox(item)}
                      className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        item.id === selected.id
                          ? "border-amber-400 opacity-100"
                          : "border-transparent opacity-50 hover:opacity-100"
                      }`}
                      aria-label={`View ${item.title}`}
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;
