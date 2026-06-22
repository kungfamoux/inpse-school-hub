import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, GraduationCap, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const items = [
  {
    icon: Users,
    title: "Parent Seminars",
    description:
      "Regular educational seminars to help parents support their children's learning journey at home and at school.",
    cta: "Register Interest",
    link: "/contact",
  },
  {
    icon: GraduationCap,
    title: "Training Programs",
    description:
      "Specialised training sessions on child development, digital literacy, and effective parenting strategies.",
    cta: "Learn More",
    link: "/contact",
  },
  {
    icon: CalendarDays,
    title: "PTA Meetings",
    description:
      "Monthly Parent-Teacher Association meetings to keep you informed and involved in your child's progress.",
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 90 } },
  };

  return (
    <section className="py-16 md:py-20 bg-accent">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium bg-white/30 text-white rounded-full">
            Community
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-3">
            Get Involved!
          </h2>
          <p className="text-accent-foreground/80 max-w-2xl mx-auto text-lg">
            Partnership between school and home is at the heart of the INPSE experience.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {items.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div key={index} variants={item}>
                <Card className="border-none shadow-lg h-full">
                  <CardContent className="pt-8 pb-8 px-6 text-center flex flex-col h-full">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{card.title}</h3>
                    <p className="text-muted-foreground flex-grow mb-6">{card.description}</p>
                    <Button variant="outline" asChild className="border-primary text-primary hover:bg-primary hover:text-white transition-colors">
                      <Link to={card.link}>{card.cta}</Link>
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