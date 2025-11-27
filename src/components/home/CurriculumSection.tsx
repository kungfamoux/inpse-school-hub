import { motion } from 'framer-motion';
import { BookOpen, Pencil, Globe, CheckCircle, ChevronRight } from 'lucide-react';

const CurriculumSection = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Books & Materials",
      description: "Comprehensive learning resources aligned with international standards",
      details: [
        "Wide range of textbooks and digital resources",
        "Interactive learning materials",
        "Regularly updated curriculum content"
      ],
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: Pencil,
      title: "Stationery & Tools",
      description: "Quality learning tools and supplies for every student",
      details: [
        "Premium writing materials",
        "Art and craft supplies",
        "Scientific calculators and geometry sets"
      ],
      color: "from-emerald-500 to-teal-600"
    },
    {
      icon: Globe,
      title: "Global Classroom",
      description: "Educational excursions and international competitions",
      details: [
        "International student exchange programs",
        "Global virtual classroom sessions",
        "Participation in worldwide competitions"
      ],
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: CheckCircle,
      title: "Fully Equipped",
      description: "State-of-the-art facilities and modern learning equipment",
      details: [
        "Smart classrooms with projectors",
        "Science and computer labs",
        "Library with digital resources"
      ],
      color: "from-purple-500 to-pink-500"
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium bg-blue-100 text-blue-600 rounded-full">
            Learning Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Comprehensive <span className="text-blue-600">Curriculum</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Designed to nurture academic excellence and holistic development through innovative learning experiences
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index}
                variants={item}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <div className="h-full bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                  <div className={`h-2 bg-gradient-to-r ${feature.color}`} />
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.color} text-white mr-4`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4">
                      {feature.description}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {feature.details.map((detail, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <button className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors">
                      Learn more
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CurriculumSection;