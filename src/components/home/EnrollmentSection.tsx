import { motion } from "framer-motion";
import { FileText, UserPlus, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Apply Online",
    description: "Complete our simple online enrollment form with your child's details and preferred class level.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: UserPlus,
    step: "02",
    title: "Submit Documents",
    description: "Provide birth certificate, passport photograph, and previous school records where applicable.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Get Confirmed",
    description: "Receive your acceptance letter and welcome pack with everything you need for day one.",
    color: "from-amber-500 to-orange-500",
  },
];

const EnrollmentSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 90 } },
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/5 rounded-full" />
      <div className="absolute -bottom-16 -right-16 w-96 h-96 bg-white/5 rounded-full" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-3 px-4 py-1.5 text-sm font-medium bg-white/20 text-white rounded-full backdrop-blur-sm">
            Admissions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Enroll Your Child Today
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Three simple steps to give your child the foundation they deserve
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {steps.map((s, index) => {
            const Icon = s.icon;
            return (
              <motion.div key={index} variants={item}>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-colors duration-300 h-full">
                  <div className="flex items-start gap-4 mb-5">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${s.color} shadow-lg flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-5xl font-black text-white/20 leading-none">{s.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-blue-100 leading-relaxed">{s.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Button
            size="lg"
            className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-10 py-6 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-300 group"
            asChild
          >
            <Link to="/contact">
              Start Enrollment Process
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <p className="text-blue-200 text-sm mt-4">
            Questions? <Link to="/contact" className="text-white underline hover:no-underline">Contact our admissions team</Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EnrollmentSection;