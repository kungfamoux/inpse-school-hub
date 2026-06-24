import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, Target, Award, Users, Globe, Heart, Star, GraduationCap, Book, School, Home, MapPin, CheckCircle } from 'lucide-react';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useUserBehavior } from "@/hooks/useUserBehavior";
import { useEffect } from "react";

const About = () => {
  const { trackEvent } = useUserBehavior();

  useEffect(() => {
    trackEvent('/about', 'page_view');
  }, [trackEvent]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const coreValues = [
    { 
      icon: <Award className="w-8 h-8" />, 
      title: 'Excellence', 
      description: 'Striving for the highest standards in all we do',
      color: 'from-blue-500 to-indigo-600'
    },
    { 
      icon: <Heart className="w-8 h-8" />, 
      title: 'Integrity', 
      description: 'Upholding strong moral principles and ethics',
      color: 'from-rose-500 to-pink-600'
    },
    { 
      icon: <Users className="w-8 h-8" />, 
      title: 'Community', 
      description: 'Building strong relationships and partnerships',
      color: 'from-emerald-500 to-teal-600'
    },
    { 
      icon: <Globe className="w-8 h-8" />, 
      title: 'Innovation', 
      description: 'Embracing creativity and new ideas in education',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const stats = [
    { value: '500+', label: 'Students', icon: <GraduationCap /> },
    { value: 'High', label: 'Acceptance Rate', icon: <Star /> },
    { value: 'Enugu', label: 'Location', icon: <MapPin /> }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-gradient-to-r from-blue-600 to-indigo-700 text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.span 
                className="inline-block mb-4 px-4 py-1.5 text-sm font-medium bg-white/20 rounded-full backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Welcome to INPSE
              </motion.span>
              <motion.h1 
                className="text-4xl md:text-6xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Nurturing Young Minds for a Brighter Future
              </motion.h1>
              <motion.p 
                className="text-xl text-blue-100 max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Empowering students with quality education and strong values since our founding
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <span className="w-8 h-8">{stat.icon}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                  <p className="text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="p-8 md:p-12">
                <div className="flex items-center mb-8">
                  <div className="p-3 rounded-xl bg-blue-100 text-blue-600 mr-4">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
                </div>
                
                <div className="space-y-6 text-gray-700">
                  <p>
                    International Nursery and Primary School is an educational center for academic excellence based in Enugu State. 
                    We serve over 1,000 pupils across three major class divisions – Pre-nursery, Nursery, and Primary.
                  </p>
                  
                  <p>
                    Since our inception, INPS has continued to develop its academic, arts, and other extra-curricular programs 
                    that have elevated our pupils' strength of character, leading to the development of high-achieving individuals 
                    for the Nigerian society.
                  </p>
                  
                  <div className="p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <p className="text-blue-800 font-medium">
                      "Our mission is to be the first choice for families in Enugu who want a good character-centered pre-secondary education for their children."
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-8 mt-10">
                    <div>
                      <h3 className="text-xl font-semibold mb-4 flex items-center">
                        <School className="w-5 h-5 mr-2 text-blue-600" />
                        Our Approach
                      </h3>
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span><strong>Holistic Partnership:</strong> We forge an enduring partnership between church, home, and school to produce strong and effective young leaders.</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          <span><strong>Excellence Through Diligence:</strong> We foster excellence through hard work and diligence, grooming pupils into exemplary figures.</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                      <h3 className="text-xl font-semibold mb-4 flex items-center">
                        <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                        Visit Us
                      </h3>
                      <p className="mb-2 flex items-center">
                        <Home className="w-5 h-5 mr-2 text-gray-500" />
                        <span>17 Hill View, Trans Ekulu Enugu</span>
                      </p>
                      <p className="text-sm text-gray-500 mt-4">
                        We welcome visitors during school hours. Please contact us to schedule a tour of our facilities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium bg-blue-100 text-blue-600 rounded-full">
                Our Guiding Principles
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Building the Foundation for <span className="text-blue-600">Lifelong Success</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div 
                className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-8 shadow-xl"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-xl bg-white/20 mr-4">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">Our Vision</h3>
                </div>
                <p className="text-blue-100 leading-relaxed">
                  To be the leading educational institution in Nigeria, recognized for academic excellence, 
                  character development, and producing well-rounded individuals who contribute positively to society.
                </p>
              </motion.div>

              <motion.div 
                className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-xl bg-blue-100 text-blue-600 mr-4">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                </div>
                <p className="text-gray-700 mb-6">
                  To provide quality education in a nurturing environment where every child can discover their potential, 
                  develop critical thinking skills, and grow into responsible global citizens.
                </p>
                <ul className="space-y-3">
                  {[
                    'Foster academic excellence through innovative teaching',
                    'Instill strong moral values and character',
                    'Provide state-of-the-art facilities',
                    'Encourage global perspectives',
                    'Partner with parents in education'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium bg-blue-100 text-blue-600 rounded-full">
                What We Stand For
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our Core <span className="text-blue-600">Values</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The principles that guide our educational philosophy and daily operations
              </p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {coreValues.map((value, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group"
                >
                  <div className="h-full bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} text-white flex items-center justify-center mb-6`}>
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;