import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import ValuesSection from "@/components/home/ValuesSection";
import CurriculumSection from "@/components/home/CurriculumSection";
import EnrollmentSection from "@/components/home/EnrollmentSection";
import GetInvolvedSection from "@/components/home/GetInvolvedSection";
import PersonalizedRecommendations from "@/components/PersonalizedRecommendations";
import { useUserBehavior } from "@/hooks/useUserBehavior";
import { useEffect } from "react";

const Index = () => {
  const { trackEvent } = useUserBehavior();

  useEffect(() => {
    trackEvent('/', 'page_view');
  }, [trackEvent]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <HeroSection />
        <ValuesSection />
        <CurriculumSection />
        <EnrollmentSection />
        <GetInvolvedSection />
      </main>
      <Footer />
      <PersonalizedRecommendations />
    </div>
  );
};

export default Index;
