import { Card, CardContent } from "@/components/ui/card";
import { Award, Heart, TrendingUp, Trophy, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const ValuesSection = () => {
  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Our Values",
      description: "We instill hard-work and honesty in every student, creating a foundation for lifelong success.",
      color: "from-pink-500 to-rose-500",
      emoji: "✨"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Why Parents Choose Us",
      description: "Our reputation for excellence and commitment to each child's individual growth sets us apart.",
      color: "from-blue-500 to-indigo-600",
      emoji: "👪"
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: "Award-Winning Excellence",
      description: "Recent winner of the Mathematics Nigerian Award, demonstrating our academic excellence.",
      color: "from-amber-400 to-yellow-500",
      emoji: "🏆"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Proven Track Record",
      description: "Consistently producing outstanding results in academics and character development.",
      color: "from-emerald-500 to-teal-600",
      emoji: "📈"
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
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium bg-blue-100 text-blue-600 rounded-full">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why INPSE? <span className="text-blue-600">Excellence in Education</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes our school the perfect choice for your child's educational journey
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {values.map((value, index) => (
            <motion.div 
              key={index}
              variants={item}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className={`h-2 bg-gradient-to-r ${value.color}`} />
                <CardContent className="pt-8 pb-8 px-6">
                  <div className="flex items-center mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${value.color} text-white mr-4`}>
                      {value.icon}
                    </div>
                    <span className="text-3xl" role="img" aria-hidden="true">
                      {value.emoji}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                  <div className="mt-4 flex items-center text-blue-600 font-medium group-hover:translate-x-1 transition-transform duration-300">
                    Learn more
                    <svg 
                      className="w-4 h-4 ml-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ValuesSection;