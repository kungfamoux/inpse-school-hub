import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import ValuesSection from "@/components/home/ValuesSection";
import CurriculumSection from "@/components/home/CurriculumSection";
import FacilitiesSection from "@/components/home/FacilitiesSection";
import EnrollmentSection from "@/components/home/EnrollmentSection";
import GetInvolvedSection from "@/components/home/GetInvolvedSection";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <HeroSection />
        <ValuesSection />
        <CurriculumSection />
        <FacilitiesSection />
        <EnrollmentSection />
        <GetInvolvedSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
