import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import CompetenciesSection from "@/components/portfolio/CompetenciesSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import TechStackSection from "@/components/portfolio/TechStackSection";
import PhilosophySection from "@/components/portfolio/PhilosophySection";
import FinancialSection from "@/components/portfolio/FinancialSection";
import CreativeSection from "@/components/portfolio/CreativeSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CompetenciesSection />
      <ProjectsSection />
      <TechStackSection />
      <PhilosophySection />
      <FinancialSection />
      <CreativeSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
