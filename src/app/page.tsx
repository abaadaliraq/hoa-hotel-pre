import HeroSection from "@/components/HeroSection";
import PresentationSidebar from "@/components/PresentationSidebar";
import IntroSection from "@/components/sections/IntroSection";
import BasicInfoSection from "@/components/sections/BasicInfoSection";
import RoomsDescriptionSection from "@/components/sections/RoomsDescriptionSection";
import PricingSection from "@/components/sections/PricingSection";
import OperatingExpensesSection from "@/components/sections/OperatingExpensesSection";
import MonthlyRevenueSection from "@/components/sections/MonthlyRevenueSection";
import StrengthsSection from "@/components/sections/StrengthsSection";
import RoiSection from "@/components/sections/RoiSection";
import FinalSummarySection from "@/components/sections/FinalSummarySection";
import GallerySection from "@/components/sections/GallerySection";
import InvestmentPreviewSection from "@/components/sections/InvestmentPreviewSection";
import HouseOfAntiquesSection from "@/components/sections/HouseOfAntiquesSection";
export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#0D181E] text-[#EFF8C2]">
      <PresentationSidebar />
      <HeroSection />
      <IntroSection />
            <HouseOfAntiquesSection />

      <BasicInfoSection />

      <RoomsDescriptionSection />
      <PricingSection />
      <OperatingExpensesSection />
      <MonthlyRevenueSection />
      <StrengthsSection />
      <InvestmentPreviewSection />

      <RoiSection />
      <FinalSummarySection />
      <GallerySection />
    </main>
  );
}