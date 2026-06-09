import InvestmentBreakdownSection from "@/components/sections/InvestmentBreakdownSection";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function InvestmentBreakdownPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F4F1EA] text-[#07151C]">
      <div className="fixed right-5 top-5 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-3 rounded-full border border-[#650812]/18 bg-white px-5 py-3 text-sm font-bold text-[#650812] shadow-[0_14px_40px_rgba(7,21,28,0.08)] transition hover:bg-[#650812] hover:text-white"
        >
          <ArrowRight size={17} />
          العودة للعرض الرئيسي
        </Link>
      </div>

      <InvestmentBreakdownSection />
    </main>
  );
}