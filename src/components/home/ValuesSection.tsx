import { Card, CardContent } from "@/components/ui/card";
import { Award, Heart, TrendingUp, Trophy, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ValuesSection = () => {
  const values = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Core Values",
      description: "We instill integrity, discipline, and excellence in every student, building character that lasts a lifetime.",
      color: "from-amber-500 to-amber-600",
      link: "/about",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Parent Trust",
      description: "Our reputation for excellence and commitment to each child's individual growth has earned parents' confidence.",
      color: "from-slate-600 to-slate-700",
      link: "/about",
    },
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Academic Excellence",
      description: "Consistent top performance in national competitions and assessments, including MAN Olympiad achievements.",
      color: "from-amber-500 to-amber-600",
      link: "/news",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Proven Results",
      description: "Two decades of producing outstanding students who excel academically and demonstrate strong character.",
      color: "from-slate-600 to-slate-700",
      link: "/about",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-600 bg-amber-50 rounded-full border border-amber-200">
            Our Distinction
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Excellence in <span className="text-amber-600">Every Aspect</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover the pillars that make INPSE the premier choice for your child's educational journey
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {values.map((value, index) => (
            <motion.div key={index} variants={item} whileHover={{ y: -8 }} className="h-full">
              <Card className="h-full border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-400 overflow-hidden group">
                <div className={`h-1.5 bg-gradient-to-r ${value.color}`} />
                <CardContent className="pt-8 pb-8 px-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.color} text-white flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-5">{value.description}</p>
                  <Link
                    to={value.link}
                    className="inline-flex items-center text-amber-600 font-semibold group-hover:translate-x-1 transition-transform duration-300 text-sm"
                  >
                    Discover More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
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