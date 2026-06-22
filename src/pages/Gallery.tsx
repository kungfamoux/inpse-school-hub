import { useState, useMemo } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Search, Heart, Share2, Star, Smile, BookOpen, Music, Calendar, Home, Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import classroomReading from "@/assets/classroom reading.jpg";
import computerLab from "@/assets/computer lab.jpg";
import kids from "@/assets/kids.jpg";
import libraryImage from "@/assets/library image.jpg";
import nurserySchool from "@/assets/nursery school.jpg";
import nurserySectionImage from "@/assets/nursery section image.jpg";
import nurserySectionView from "@/assets/nusery section view.jpg";
import primarySectionImage from "@/assets/primary section image.jpg";
import schoolBuilding from "@/assets/school building image.jpg";
import studentReading from "@/assets/student reading.jpg";
import studentComputerLab from "@/assets/student using the computer lab.jpg";
import studentLibrary from "@/assets/student using the library.jpg";
import studentWithBook from "@/assets/student with book.jpg";
import studentsLibrary from "@/assets/students in the library.jpg";
import teacherClassroom from "@/assets/teacher in the classroom.jpg";
import mrsObiAdaobi from "@/assets/Mrs Obi Adaobi.jpg";
import mrsOgbonna from "@/assets/Mrs Ogbonna.jpg";
import mrsOkoilBridget from "@/assets/Mrs Okoil Bridget.jpg";
import mrsOtubelu from "@/assets/Mrs Otubelu J.jpg";

const allItems: GalleryItem[] = [
  { id: 1,  src: teacherClassroom,    title: "Classroom Learning",          description: "A teacher engaging students during a lesson.",                  category: "academics",     date: "2024" },
  { id: 2,  src: classroomReading,    title: "Reading Session",             description: "Students focused on their reading activity in class.",          category: "academics",     date: "2024" },
  { id: 3,  src: studentReading,      title: "Independent Reading",         description: "A student deeply engaged in reading.",                          category: "academics",     date: "2024" },
  { id: 4,  src: studentWithBook,     title: "Book Time",                   description: "A student enjoying a book in the classroom.",                   category: "academics",     date: "2024" },
  { id: 5,  src: computerLab,         title: "Computer Laboratory",         description: "Our well-equipped ICT lab ready for technology lessons.",       category: "academics",     date: "2024" },
  { id: 6,  src: studentComputerLab,  title: "ICT in Action",               description: "Students learning digital skills in the computer lab.",         category: "academics",     date: "2024" },
  { id: 7,  src: studentLibrary,      title: "Library Research",            description: "Students making good use of the school library.",               category: "academics",     date: "2024" },
  { id: 8,  src: studentsLibrary,     title: "Library Group Study",         description: "A group of students studying together in the library.",         category: "academics",     date: "2024" },
  { id: 9,  src: libraryImage,        title: "School Library",              description: "A well-stocked library supporting student learning.",           category: "campus",        date: "2024" },
  { id: 10, src: schoolBuilding,      title: "School Building",             description: "The main school building at INPSE.",                           category: "campus",        date: "2024" },
  { id: 11, src: nurserySchool,       title: "Nursery School",              description: "The vibrant nursery school environment.",                       category: "campus",        date: "2024" },
  { id: 12, src: nurserySectionImage, title: "Nursery Section",             description: "Inside the colourful nursery section.",                         category: "campus",        date: "2024" },
  { id: 13, src: nurserySectionView,  title: "Nursery Section View",        description: "A wider view of the nursery section facilities.",               category: "campus",        date: "2024" },
  { id: 14, src: primarySectionImage, title: "Primary Section",             description: "The primary section ready for another school day.",             category: "campus",        date: "2024" },
  { id: 15, src: kids,                title: "School Activities",           description: "Students enjoying activities on the school grounds.",           category: "activities",    date: "2024" },
  { id: 16, src: mrsObiAdaobi,        title: "Mrs Obi Adaobi",              description: "A dedicated member of our teaching staff.",                     category: "achievements",  date: "2024" },
  { id: 17, src: mrsOgbonna,          title: "Mrs Ogbonna",                 description: "A committed educator shaping young minds at INPSE.",            category: "achievements",  date: "2024" },
  { id: 18, src: mrsOkoilBridget,     title: "Mrs Okoil Bridget",           description: "An experienced teacher devoted to student success.",            category: "achievements",  date: "2024" },
  { id: 19, src: mrsOtubelu,          title: "Mrs Otubelu J.",              description: "A passionate teacher making a difference every day.",           category: "achievements",  date: "2024" },
];

const PAGE_SIZE = 8;

type GalleryItem = {
  id: number;
  src: string;
  title: string;
  description: string;
  category: string;
  date: string;
};


const categories = [
  { id: "all", name: "All Photos", icon: <Star className="w-4 h-4" /> },
  { id: "events", name: "Events", icon: <Calendar className="w-4 h-4" /> },
  { id: "academics", name: "Academics", icon: <BookOpen className="w-4 h-4" /> },
  { id: "activities", name: "Activities", icon: <Smile className="w-4 h-4" /> },
  { id: "arts", name: "Arts & Music", icon: <Music className="w-4 h-4" /> },
  { id: "campus", name: "Campus", icon: <Home className="w-4 h-4" /> },
  { id: "achievements", name: "Achievements", icon: <Award className="w-4 h-4" /> },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [likedItems, setLikedItems] = useState<Record<number, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem("gallery-likes") || "{}"); }
    catch { return {}; }
  });
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const persistLikes = (next: Record<number, boolean>) => {
    setLikedItems(next);
    try { localStorage.setItem("gallery-likes", JSON.stringify(next)); } catch {}
  };

  const toggleLike = (id: number) => {
    persistLikes({ ...likedItems, [id]: !likedItems[id] });
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return allItems.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesQuery = !q || item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  const lightboxItem = lightbox !== null ? filtered.find((i) => i.id === lightbox) ?? null : null;
  const lightboxIndex = lightboxItem ? filtered.indexOf(lightboxItem) : -1;

  const openLightbox = (id: number) => setLightbox(id);
  const closeLightbox = () => setLightbox(null);
  const prevLightbox = () => {
    if (lightboxIndex > 0) setLightbox(filtered[lightboxIndex - 1].id);
  };
  const nextLightbox = () => {
    if (lightboxIndex < filtered.length - 1) setLightbox(filtered[lightboxIndex + 1].id);
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: (i % PAGE_SIZE) * 0.07, duration: 0.4 } }),
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-grow">
        {/* Hero — consistent blue gradient matching rest of site */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white overflow-hidden">
          <div className="container mx-auto px-4 text-center">
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              Photo Gallery
            </motion.h1>
            <motion.p
              className="text-xl text-blue-100 max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              A window into school life at INPSE — academics, arts, events, and everything in between.
            </motion.p>
            {/* Search */}
            <motion.div
              className="max-w-xl mx-auto relative"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              <input
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Search photos…"
                aria-label="Search gallery"
                className="w-full px-6 py-4 rounded-full bg-white/20 backdrop-blur-sm text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-white/50 pr-14 text-base border border-white/30"
              />
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-white/80" size={20} aria-hidden="true" />
            </motion.div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setPage(1); }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat.id
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-white text-gray-700 hover:bg-gray-100 shadow border border-gray-100"
                  }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Count */}
            <p className="text-sm text-gray-500 text-center mb-6">
              {filtered.length === 0 ? "No photos found." : `Showing ${visible.length} of ${filtered.length} photo${filtered.length !== 1 ? "s" : ""}`}
            </p>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {visible.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-white border border-gray-100 cursor-pointer"
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    custom={index}
                    whileHover={{ y: -4 }}
                    onClick={() => openLightbox(item.id)}
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={item.src}
                        alt={`${item.title} — ${item.description}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    {/* Like button */}
                    <button
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 shadow hover:bg-white transition-colors z-10"
                      onClick={(e) => { e.stopPropagation(); toggleLike(item.id); }}
                      aria-label={likedItems[item.id] ? "Unlike this photo" : "Like this photo"}
                    >
                      <Heart className={`w-5 h-5 ${likedItems[item.id] ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                    </button>

                    {/* Card info */}
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 text-base mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-500 mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full">{item.date}</span>
                        <button
                          className="p-1.5 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                          title={`Share ${item.title}`}
                          aria-label={`Share ${item.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (navigator.share) { navigator.share({ title: item.title, text: item.description }); }
                          }}
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Load More */}
            {hasMore && (
              <div className="mt-12 text-center">
                <Button
                  variant="outline"
                  className="px-8 py-4 rounded-full border-2 border-blue-500 text-blue-600 hover:bg-blue-50 font-medium text-base"
                  onClick={() => setPage((p) => p + 1)}
                >
                  Load More Photos
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      <Dialog open={lightbox !== null} onOpenChange={(open) => { if (!open) closeLightbox(); }}>
        <DialogContent className="max-w-4xl w-full p-0 bg-black border-none overflow-hidden" aria-describedby={undefined}>
          <DialogTitle className="sr-only">{lightboxItem?.title ?? "Photo"}</DialogTitle>
          {lightboxItem && (
            <div className="relative flex flex-col">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="w-full max-h-[75vh] object-contain"
              />
              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
              {/* Prev / Next */}
              {lightboxIndex > 0 && (
                <button
                  onClick={prevLightbox}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}
              {lightboxIndex < filtered.length - 1 && (
                <button
                  onClick={nextLightbox}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
              {/* Caption */}
              <div className="p-5 bg-gray-900 text-white">
                <h3 className="font-bold text-lg mb-1">{lightboxItem.title}</h3>
                <p className="text-gray-300 text-sm">{lightboxItem.description}</p>
                <span className="mt-2 inline-block text-xs px-2.5 py-1 bg-blue-600 rounded-full">{lightboxItem.date}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;