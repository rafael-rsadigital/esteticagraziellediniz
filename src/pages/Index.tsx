import HeroSection from "@/components/HeroSection";
import GiftSection from "@/components/GiftSection";
import ProceduresSection from "@/components/ProceduresSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import MapSection from "@/components/MapSection";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <GiftSection />
      <ProceduresSection />
      <TestimonialsSection />
      <MapSection />
      <CTASection />
    </div>
  );
};

export default Index;
