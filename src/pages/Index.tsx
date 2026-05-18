import Navbar from "@/components/Navbar";
import Ticker from "@/components/Ticker";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import AboutSection from "@/components/AboutSection";
import QuickLinks from "@/components/QuickLinks";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Ticker />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <QuickLinks />
      <Footer />
    </div>
  );
};

export default Index;
