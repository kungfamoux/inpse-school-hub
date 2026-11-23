import { motion } from "framer-motion";
import { BookOpen, Calculator, Globe, Music, Palette, Monitor, Leaf, Languages } from "lucide-react";
import curriculumBg from "@/assets/classroom reading.jpg";

const subjects = [
  {
    icon: BookOpen,
    title: "English Language",
    description: "Strong reading, writing, and speaking skills help children express themselves clearly and confidently.",
  },
  {
    icon: Calculator,
    title: "Mathematics",
    description: "We build number sense, problem-solving, and logical thinking through practical examples and everyday situations.",
  },
  {
    icon: Globe,
    title: "Social Studies",
    description: "Children learn about their community, Nigerian history, and the world around them.",
  },
  {
    icon: Leaf,
    title: "Basic Science",
    description: "Simple experiments and observations help children understand how the world works.",
  },
  {
    icon: Monitor,
    title: "Computer Studies",
    description: "Pupils learn typing, digital safety, and basic computer skills in our ICT lab.",
  },
  {
    icon: Languages,
    title: "French Language",
    description: "Early French lessons introduce children to a second language and open doors to new cultures.",
  },
  {
    icon: Music,
    title: "Music & Arts",
    description: "Singing, rhythm, and performance help children build confidence and creativity.",
  },
  {
    icon: Palette,
    title: "Creative Arts",
    description: "Drawing, painting, and craft activities develop imagination and fine motor skills.",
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
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${curriculumBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/75 via-slate-950/85 to-slate-950/75" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-600 bg-amber-50 rounded-full border border-amber-200">
            What We Teach
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Learning That Prepares Children for <span className="text-amber-400">Life</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            From English and maths to music, French, and computer skills, our programme gives every child the tools to succeed.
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
