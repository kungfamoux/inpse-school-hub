import { Card, CardContent } from "@/components/ui/card";
import { Award, Heart, TrendingUp, Trophy, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import valuesBg from "@/assets/outdoor image of the school.jpg";

const ValuesSection = () => {
  const values = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Character First",
      description: "We teach honesty, respect, and discipline every day, so good habits become part of who our pupils are.",
      color: "from-amber-500 to-amber-600",
      link: "/about",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Parents Stay Close",
      description: "We keep families informed with regular updates, open communication, and a warm welcome at every event.",
      color: "from-slate-600 to-slate-700",
      link: "/about",
    },
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Results That Count",
      description: "Our pupils do well in exams and competitions, including the Mathematics Association of Nigeria Olympiad.",
      color: "from-amber-500 to-amber-600",
      link: "/news",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "A Long Record of Success",
      description: "Since 1985, INPSE graduates have gone on to thrive in secondary school and beyond.",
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
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${valuesBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-950/75 to-slate-950/85" />
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-600 bg-amber-50 rounded-full border border-amber-200">
            Why Parents Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            A School Built on <span className="text-amber-400">Trust and Tradition</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            For over four decades, INPSE has helped children grow into confident, capable young people. Here is what parents notice first.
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
                    Learn More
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
