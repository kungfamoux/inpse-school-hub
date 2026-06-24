import { motion } from "framer-motion";
import { BookOpen, Calculator, Globe, Music, Palette, Monitor, Leaf, Languages } from "lucide-react";

const subjects = [
  {
    icon: BookOpen,
    title: "English Language",
    description: "Reading, writing, phonics, and communication skills that build a strong language foundation.",
  },
  {
    icon: Calculator,
    title: "Mathematics",
    description: "Number work, problem solving, and logical reasoning from foundational to advanced levels.",
  },
  {
    icon: Globe,
    title: "Social Studies",
    description: "Understanding our community, environment, civic values, and Nigerian heritage.",
  },
  {
    icon: Leaf,
    title: "Basic Science",
    description: "Hands-on exploration of nature, the human body, and the world around us.",
  },
  {
    icon: Monitor,
    title: "Computer Studies",
    description: "Digital literacy, typing, and introductory computing in our fully equipped computer lab.",
  },
  {
    icon: Languages,
    title: "French Language",
    description: "Early exposure to French to develop multilingual ability and global awareness.",
  },
  {
    icon: Music,
    title: "Music & Arts",
    description: "Vocal training, rhythm, and performance that nurture creativity and self-expression.",
  },
  {
    icon: Palette,
    title: "Creative Arts",
    description: "Drawing, painting, and creative projects that develop fine motor skills and imagination.",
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
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-600 bg-amber-50 rounded-full border border-amber-200">
            Academic Program
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Comprehensive <span className="text-amber-600">Curriculum</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A balanced educational program designed to develop every child academically, creatively, and socially
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <motion.div
                key={subject.title}
                variants={item}
                whileHover={{ y: -8 }}
                className="group rounded-2xl border border-slate-200 p-8 hover:shadow-xl transition-all duration-400 bg-slate-50 hover:bg-white"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{subject.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{subject.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CurriculumSection;
