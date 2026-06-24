import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, GraduationCap, CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const items = [
  {
    icon: Users,
    title: "Parent Seminars",
    description:
      "Regular educational seminars designed to help parents support their children's learning journey effectively.",
    cta: "Register Interest",
    link: "/contact",
  },
  {
    icon: GraduationCap,
    title: "Training Programs",
    description:
      "Specialized sessions on child development, digital literacy, and effective parenting strategies.",
    cta: "Learn More",
    link: "/contact",
  },
  {
    icon: CalendarDays,
    title: "PTA Meetings",
    description:
      "Monthly Parent-Teacher Association meetings to keep you informed and engaged in your child's progress.",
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
            Community Engagement
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Join Our <span className="text-amber-600">Community</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Partnership between school and home is at the heart of the INPSE experience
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