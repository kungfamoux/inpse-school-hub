import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, Target, Award, Users, Heart, CheckCircle, MapPin, Home } from 'lucide-react';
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const coreValues = [
    { 
      icon: <Award className="w-6 h-6" />, 
      title: 'Excellence', 
      description: 'Striving for the highest standards in all we do',
      color: 'from-amber-500 to-amber-600'
    },
    { 
      icon: <Heart className="w-6 h-6" />, 
      title: 'Integrity', 
      description: 'Upholding strong moral principles and ethics',
      color: 'from-slate-600 to-slate-700'
    },
    { 
      icon: <Users className="w-6 h-6" />, 
      title: 'Community', 
      description: 'Building strong relationships and partnerships',
      color: 'from-amber-500 to-amber-600'
    },
    { 
      icon: <Lightbulb className="w-6 h-6" />, 
      title: 'Innovation', 
      description: 'Embracing creativity and new ideas in education',
      color: 'from-slate-600 to-slate-700'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.span 
                className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-400 bg-amber-400/10 rounded-full border border-amber-400/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                About INPSE
              </motion.span>
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Nurturing Excellence <span className="text-amber-400">Since 1985</span>
              </motion.h1>
              <motion.p 
                className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Empowering students with quality education and strong character development in Enugu
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center mb-8">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white mr-4 shadow-lg shadow-amber-500/20">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Story</h2>
              </div>
              
              <div className="space-y-6 text-slate-700 leading-relaxed">
                <p className="text-lg">
                  International Nursery and Primary School is an educational center for academic excellence based in Enugu State. 
                  We serve over 500 pupils across three major class divisions – Pre-nursery, Nursery, and Primary.
                </p>
                
                <p className="text-lg">
                  Since our inception, INPS has continued to develop its academic, arts, and other extra-curricular programs 
                  that have elevated our pupils' strength of character, leading to the development of high-achieving individuals 
                  for the Nigerian society.
                </p>
                
                <div className="p-6 bg-amber-50 rounded-xl border-l-4 border-amber-500">
                  <p className="text-amber-900 font-medium text-lg">
                    "Our mission is to be the first choice for families in Enugu who want a good character-centered pre-secondary education for their children."
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 mt-10">
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h3 className="text-xl font-semibold mb-4 flex items-center text-slate-900">
                      <MapPin className="w-5 h-5 mr-2 text-amber-600" />
                      Visit Us
                    </h3>
                    <p className="mb-2 flex items-center text-slate-700">
                      <Home className="w-5 h-5 mr-2 text-slate-500" />
                      <span>17 Hill View, Trans Ekulu Enugu</span>
                    </p>
                    <p className="text-sm text-slate-600 mt-4">
                      We welcome visitors during school hours. Please contact us to schedule a tour of our facilities.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="py-20 md:py-28 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-600 bg-amber-50 rounded-full border border-amber-200">
                Our Guiding Principles
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Building the Foundation for <span className="text-amber-600">Lifelong Success</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div 
                className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-8 md:p-10 shadow-xl"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400 mr-4">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">Our Vision</h3>
                </div>
                <p className="text-slate-300 leading-relaxed text-lg">
                  To be the leading educational institution in Nigeria, recognized for academic excellence, 
                  character development, and producing well-rounded individuals who contribute positively to society.
                </p>
              </motion.div>

              <motion.div 
                className="bg-white rounded-2xl p-8 md:p-10 shadow-xl border border-slate-200"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-xl bg-amber-100 text-amber-600 mr-4">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed text-lg">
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
                      <CheckCircle className="w-5 h-5 text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-600 bg-amber-50 rounded-full border border-amber-200">
                What We Stand For
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Our Core <span className="text-amber-600">Values</span>
              </h2>
              <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                The principles that guide our educational philosophy and daily operations
              </p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {coreValues.map((value, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <div className="h-full bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-400">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.color} text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{value.description}</p>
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