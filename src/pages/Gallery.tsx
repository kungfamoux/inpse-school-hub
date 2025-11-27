import { useState, useEffect } from 'react';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Heart, Eye, Share2, Star, Smile, BookOpen, Music, Calendar, Home, Award } from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';

// Import images
import communion from "@/assets/communion.jpg";
import french2 from "@/assets/french2.jpg";
import french3 from "@/assets/french3.jpg";
import inpse from "@/assets/inpse.jpg";
import library from "@/assets/library.jpeg";
import matching from "@/assets/matching.jpg";
import music from "@/assets/music.jpg";

type GalleryItem = {
  id: number;
  src: string;
  title: string;
  description: string;
  category: string;
  date: string;
  likes: number;
};

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [likedItems, setLikedItems] = useState<Record<number, boolean>>({});
  const [showFunFact, setShowFunFact] = useState<number | null>(null);
  
  // Fun facts related to school activities
  const funFacts = [
    "Did you know? Learning a second language makes your brain stronger!",
    "Music helps us learn better and makes us happy!",
    "Reading books takes us on amazing adventures!",
    "Playing games helps us learn to solve problems!",
    "Art lets us express our feelings and ideas!",
    "Science is all around us, every single day!",
    "Working together helps us learn from each other!"
  ];
  
  // Toggle like status
  const toggleLike = (id: number) => {
    setLikedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  
  // Show a fun fact for a few seconds
  const showTemporaryFunFact = (id: number) => {
    setShowFunFact(id);
    setTimeout(() => setShowFunFact(null), 3000);
  };
  
  const galleryItems: GalleryItem[] = [
    { 
      id: 1, 
      src: communion, 
      title: "First Holy Communion",
      description: "Our students celebrating their First Holy Communion, a significant milestone in their spiritual journey.",
      category: "events",
      date: "May 2023",
      likes: 128
    },
    { 
      id: 2, 
      src: french2, 
      title: "French Language Day",
      description: "Students engaging in interactive French language activities during our annual French Language Day.",
      category: "academics",
      date: "March 2023",
      likes: 95
    },
    { 
      id: 3, 
      src: french3, 
      title: "French Cultural Exchange",
      description: "Exploring French culture through traditional games and activities with our language partners.",
      category: "academics",
      date: "February 2023",
      likes: 112
    },
    { 
      id: 4, 
      src: inpse, 
      title: "Our Beautiful Campus",
      description: "A view of our state-of-the-art facilities designed to inspire learning and creativity.",
      category: "campus",
      date: "January 2023",
      likes: 156
    },
    { 
      id: 5, 
      src: library, 
      title: "Learning Resource Center",
      description: "Students exploring knowledge in our well-stocked library with a wide range of educational resources.",
      category: "facilities",
      date: "April 2023",
      likes: 88
    },
    { 
      id: 6, 
      src: matching, 
      title: "Cognitive Development",
      description: "Enhancing memory and cognitive skills through fun matching games in our early years program.",
      category: "activities",
      date: "March 2023",
      likes: 104
    },
    { 
      id: 7, 
      src: music, 
      title: "Musical Expressions",
      description: "Students discovering the joy of music and rhythm in our well-equipped music room.",
      category: "arts",
      date: "February 2023",
      likes: 142
    }
  ];

  const categories = [
    { id: 'all', name: 'All Photos', icon: <Star className="w-4 h-4 mr-2" /> },
    { id: 'events', name: 'Events', icon: <Calendar className="w-4 h-4 mr-2" /> },
    { id: 'academics', name: 'Academics', icon: <BookOpen className="w-4 h-4 mr-2" /> },
    { id: 'activities', name: 'Activities', icon: <Smile className="w-4 h-4 mr-2" /> },
    { id: 'arts', name: 'Arts & Music', icon: <Music className="w-4 h-4 mr-2" /> },
    { id: 'campus', name: 'Campus', icon: <Home className="w-4 h-4 mr-2" /> },
    { id: 'achievements', name: 'Achievements', icon: <Award className="w-4 h-4 mr-2" /> }
  ];
  
  // Animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5
      }
    })
  };

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.h1 
              className="text-5xl md:text-6xl font-bold mb-4 font-comic drop-shadow-md"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              Our <span className="text-yellow-300">Adventure</span> Gallery
            </motion.h1>
            <motion.p 
              className="text-xl max-w-3xl mx-auto mb-8 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Discover the Magic of Learning at INPSE! 🎨✨
            </motion.p>
            <motion.div 
              className="max-w-2xl mx-auto relative"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <input
                type="text"
                placeholder="What are you looking for? 🔍"
                className="w-full px-6 py-4 rounded-full bg-white/20 backdrop-blur-sm text-white placeholder-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 pr-14 text-lg border-2 border-white/30 hover:border-white/50 transition-all"
              />
              <Search className="absolute right-5 top-1/2 transform -translate-y-1/2 text-white/90" size={20} />
            </motion.div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-12 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4">
            {/* Category Filter */}
            <motion.div 
              className="flex flex-wrap justify-center gap-3 mb-12 overflow-x-auto pb-4 px-2"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-100'
                  }`}
                >
                  {category.icon}
                  {category.name}
                </motion.button>
              ))}
            </motion.div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {filteredItems.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-white border border-gray-100"
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    custom={index % 6}
                    whileHover={{ y: -5 }}
                  >
                    <div className="aspect-square overflow-hidden relative">
                      <img 
                        src={item.src} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onClick={() => showTemporaryFunFact(item.id)}
                      />
                      
                      {/* Like Button */}
                      <button 
                        className="absolute top-3 right-3 p-2 rounded-full bg-white/90 shadow-md hover:bg-white transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(item.id);
                        }}
                        aria-label={likedItems[item.id] ? 'Unlike this photo' : 'Like this photo'}
                      >
                        <Heart 
                          className={`w-5 h-5 ${likedItems[item.id] ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} 
                        />
                      </button>
                      
                      {/* Fun Fact Indicator */}
                      {showFunFact === item.id && (
                        <motion.div 
                          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white text-sm"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                        >
                          <div className="flex items-start">
                            <span className="text-yellow-300 mr-2">✨</span>
                            <p>{funFacts[item.id % funFacts.length]}</p>
                          </div>
                        </motion.div>
                      )}
                    </div>
                    
                    {/* Bottom Bar */}
                    <div className="p-4 bg-white">
                      <h3 className="font-bold text-gray-800 mb-1 text-lg">{item.title}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full">
                          {item.date}
                        </span>
                        <div className="flex items-center space-x-2">
                          <button 
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center group"
                            onClick={() => showTemporaryFunFact(item.id)}
                          >
                            <span className="mr-1">💡</span>
                            <span className="hidden sm:inline">Fun Fact</span>
                          </button>
                          <button 
                            className="p-1.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                            title={`Share ${item.title}`}
                            aria-label={`Share ${item.title}`}
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Load More Button */}
            <motion.div 
              className="mt-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Button 
                  variant="outline" 
                  className="px-8 py-4 rounded-full border-2 border-indigo-500 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-600 hover:text-indigo-700 font-medium text-base"
                >
                  Load More Adventures! 🚀
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
