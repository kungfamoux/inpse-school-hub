import { motion } from "framer-motion";
import { BookOpen, Calculator, Globe, Music, Palette, Monitor, Leaf, Languages } from "lucide-react";

const subjects = [
  {
    icon: BookOpen,
    title: "Literacy & English",
    description: "Reading, writing, phonics, and communication skills that build a strong language foundation.",
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
  },
  {
    icon: Calculator,
    title: "Numeracy & Maths",
    description: "Number work, problem solving, and logical reasoning from foundational to advanced levels.",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Globe,
    title: "Social Studies",
    description: "Understanding our community, environment, civic values, and Nigerian heritage.",
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
  },
  {
    icon: Leaf,
    title: "Basic Science",
    description: "Hands-on exploration of nature, the human body, and the world around us.",
    color: "from-green-500 to-lime-600",
    bg: "bg-green-50",
  },
  {
    icon: Monitor,
    title: "ICT & Computing",
    description: "Digital literacy, typing, and introductory computing in our fully equipped computer lab.",
    color: "from-purple-500 to-violet-600",
    bg: "bg-purple-50",
  },
  {
    icon: Languages,
    title: "French Language",
    description: "Early exposure to French to develop multilingual ability and global awareness.",
    color: "from-rose-500 to-pink-600",
    bg: "bg-rose-50",
  },
  {
    icon: Music,
    title: "Music & Performing Arts",
    description: "Vocal training, rhythm, and performance that nurture creativity and self-expression.",
    color: "from-yellow-500 to-amber-500",
    bg: "bg-yellow-50",
  },
  {
    icon: Palette,
    title: "Arts & Crafts",
    description: "Drawing, painting, and creative projects that develop fine motor skills and imagination.",
    color: "from-fuchsia-500 to-purple-600",
    bg: "bg-fuchsia-50",
  },
];

const CurriculumSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium bg-blue-100 text-blue-700 rounded-full">
            Our Curriculum
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            A Well-Rounded Education
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            We offer a broad and balanced curriculum designed to develop every child academically, creatively, and socially.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <motion.div
                key={subject.title}
                variants={item}
                className="group rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-300 bg-white"
              >
                <div className={`w-12 h-12 rounded-xl ${subject.bg} flex items-center justify-center mb-4`}>
                  <div className={`bg-gradient-to-br ${subject.color} p-2 rounded-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{subject.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{subject.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CurriculumSection;
