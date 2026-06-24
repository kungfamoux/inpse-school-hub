import { useState, useMemo, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Search, Heart, Share2, Star, Smile, BookOpen, Music, Calendar, Home, Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useUserBehavior } from "@/hooks/useUserBehavior";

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
import mrsOgbonna from "@/assets/Mrs Ogbonna.jpg";
import mrsOkoilBridget from "@/assets/Mrs Okoil Bridget.jpg";
import mrsOtubelu from "@/assets/Mrs Otubelu J.jpg";

type GalleryItem = {
  id: number;
  src: string;
  title: string;
  description: string;
  category: string;
};

const allItems: GalleryItem[] = [
  { id: 1,  src: teacherClassroom,    title: "Classroom Learning",          description: "This photo captures a lively classroom moment where a teacher is guiding pupils through an interactive lesson, with students fully attentive and actively participating in the learning process.",               category: "academics" },
  { id: 2,  src: classroomReading,    title: "Reading Session",             description: "Students are seen deeply focused during a guided reading session, building comprehension, confidence, and communication skills in a calm and supportive classroom setting.",                    category: "academics" },
  { id: 3,  src: studentReading,      title: "Independent Reading",         description: "A student is pictured concentrating on personal reading time, showing the school’s strong culture of literacy, curiosity, and independent academic growth.",                                         category: "academics" },
  { id: 4,  src: studentWithBook,     title: "Book Time",                   description: "This image highlights a joyful classroom literacy moment where a learner is engaged with a book, reinforcing creativity, vocabulary development, and a lifelong love of reading.",                           category: "academics" },
  { id: 5,  src: computerLab,         title: "Computer Laboratory",         description: "A clear view of our modern ICT lab, equipped to provide students with practical digital exposure, foundational computer knowledge, and confidence using technology in education.",                           category: "academics" },
  { id: 6,  src: studentComputerLab,  title: "ICT in Action",               description: "Students are actively working in the computer lab environment, applying digital skills through hands-on learning activities that prepare them for a technology-driven world.",                                       category: "academics" },
  { id: 7,  src: studentLibrary,      title: "Library Research",            description: "A focused library scene showing students using books and resources for research and quiet study, reflecting academic discipline and a strong reading culture at INPSE.",                                            category: "academics" },
  { id: 8,  src: studentsLibrary,     title: "Library Group Study",         description: "This photo presents a collaborative learning moment where students study together in the library, exchanging ideas and supporting one another in a structured environment.",                                              category: "academics" },
  { id: 9,  src: libraryImage,        title: "School Library",              description: "The school library is shown as a warm and resource-rich space designed to encourage exploration, independent learning, and regular reading habits across all class levels.",                                                       category: "campus" },
  { id: 10, src: schoolBuilding,      title: "School Building",             description: "A broad view of the main INPSE school building, representing a safe, organized, and welcoming campus environment where students learn, grow, and thrive every day.",                                                                   category: "campus" },
  { id: 11, src: nurserySchool,       title: "Nursery School",              description: "This image showcases the nursery section atmosphere, carefully arranged to be bright, child-friendly, and development-focused for early learners beginning their educational journey.",                                                           category: "campus" },
  { id: 12, src: nurserySectionImage, title: "Nursery Section",             description: "Inside the nursery area, the classroom setup reflects comfort, creativity, and age-appropriate learning support that helps young children develop socially and academically.",                                                         category: "campus" },
  { id: 13, src: nurserySectionView,  title: "Nursery Section View",        description: "A wider campus perspective of the nursery facilities, showing well-organized learning spaces that support early childhood development, safety, and active participation.",                                                                     category: "campus" },
  { id: 14, src: primarySectionImage, title: "Primary Section",             description: "The primary section is presented as a structured and engaging environment where pupils build core competencies in literacy, numeracy, science, and character formation.",                                                                             category: "campus" },
  { id: 15, src: kids,                title: "School Activities",           description: "Students are captured enjoying supervised school activities, reflecting a balanced educational experience that combines academics with social interaction, confidence-building, and fun.",                                                            category: "activities" },
];

const PAGE_SIZE = 8;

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

  const { trackEvent } = useUserBehavior();

  useEffect(() => {
    trackEvent('/gallery', 'page_view');
  }, [trackEvent]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-grow">
        {/* Hero — consistent blue gradient matching rest of site */}
        <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white overflow-hidden">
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
                      <p className="text-sm text-gray-500 mb-3 line-clamp-4">{item.description}</p>
                      <div className="flex items-center justify-end">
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
        <DialogContent className="max-w-4xl w-full p-0 bg-black border-none overflow-hidden max-h-[90vh]" aria-describedby={undefined}>
          <DialogTitle className="sr-only">{lightboxItem?.title ?? "Photo"}</DialogTitle>
          {lightboxItem && (
            <div className="relative flex flex-col h-full">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="w-full max-h-[60vh] md:max-h-[75vh] object-contain"
              />
              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-20"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
              {/* Prev / Next */}
              {lightboxIndex > 0 && (
                <button
                  onClick={prevLightbox}
                  className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 p-2 md:p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-20"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              )}
              {lightboxIndex < filtered.length - 1 && (
                <button
                  onClick={nextLightbox}
                  className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 p-2 md:p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-20"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              )}
              {/* Caption */}
              <div className="p-4 md:p-5 bg-gray-900 text-white flex-shrink-0">
                <h3 className="font-bold text-base md:text-lg mb-1">{lightboxItem.title}</h3>
                <p className="text-gray-300 text-xs md:text-sm line-clamp-2 md:line-clamp-none">{lightboxItem.description}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;