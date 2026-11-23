import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, GraduationCap, CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import involvedBg from "@/assets/assembly.jpg";

const items = [
  {
    icon: Users,
    title: "Parent Seminars",
    description:
      "We hold sessions on topics like supporting homework, child development, and digital safety. Dates are shared in the newsletter.",
    cta: "Register Interest",
    link: "/contact",
  },
  {
    icon: GraduationCap,
    title: "Parent Workshops",
    description:
      "Practical workshops help parents learn how to guide their children at home, from reading together to managing screen time.",
    cta: "Learn More",
    link: "/contact",
  },
  {
    icon: CalendarDays,
    title: "PTA Meetings",
    description:
      "We meet regularly to discuss school progress, answer questions, and hear your ideas.",
    cta: "View Schedule",
    link: "/news",
  },
];

const GetInvolvedSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${involvedBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/80 to-slate-950/85" />
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-600 bg-amber-50 rounded-full border border-amber-200">
            Parents & Community
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            You Are Part of Your Child's <span className="text-amber-400">Education</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            At INPSE, parents and teachers are partners. Here is how you can stay involved in your child's learning.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {items.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div key={index} variants={item} whileHover={{ y: -8 }}>
                <Card className="border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-400 h-full">
                  <CardContent className="pt-10 pb-10 px-8 text-center flex flex-col h-full">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
                    <p className="text-slate-600 flex-grow mb-6 leading-relaxed">{card.description}</p>
                    <Button 
                      variant="outline" 
                      asChild 
                      className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white transition-colors w-full"
                    >
                      <Link to={card.link}>
                        {card.cta}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;
