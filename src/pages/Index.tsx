import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import ValuesSection from "@/components/home/ValuesSection";
import CurriculumSection from "@/components/home/CurriculumSection";
import GetInvolvedSection from "@/components/home/GetInvolvedSection";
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
        <GetInvolvedSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
