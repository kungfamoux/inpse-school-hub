import { motion } from "framer-motion";
import { FileText, UserPlus, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Submit Application",
    description: "Complete the enrollment form with your child's details and preferred class level at our office.",
  },
  {
    icon: UserPlus,
    step: "02",
    title: "Provide Documents",
    description: "Submit birth certificate, passport photographs, and previous school records where applicable.",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Receive Confirmation",
    description: "Get your acceptance letter and welcome pack with everything needed for the first day.",
  },
];

const EnrollmentSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 px-5 py-2 text-sm font-semibold tracking-wider uppercase text-amber-400 bg-amber-400/10 rounded-full border border-amber-400/30">
            Admissions Open
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Begin Your <span className="text-amber-400">Journey</span> With Us
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A straightforward enrollment process designed to welcome your family into our community
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((s, index) => {
            const Icon = s.icon;
            return (
              <motion.div key={index} variants={item} whileHover={{ y: -8 }}>
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-amber-400/30 transition-all duration-400 h-full group">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 shadow-lg shadow-amber-500/20 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-5xl font-black text-white/10 leading-none">{s.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{s.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-bold px-12 py-5 rounded-lg text-lg shadow-xl shadow-amber-500/20 hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 group border-2 border-amber-400/50"
            asChild
          >
            <Link to="/contact">
              Start Enrollment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform tracking-tight" />
            </Link>
          </Button>
          <p className="text-slate-400 text-sm mt-4">
            Questions? <Link to="/contact" className="text-amber-400 hover:text-amber-300 underline hover:no-underline">Contact our admissions team</Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EnrollmentSection;