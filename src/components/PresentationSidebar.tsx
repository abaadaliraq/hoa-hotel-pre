"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  BedDouble,
  Calculator,
  CheckCircle2,
  Coffee,
  Home,
  Hotel,
  ImageIcon,
  Landmark,
  ReceiptText,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { id: "hero", label: "الرئيسية", icon: Home },
  { id: "idea", label: "فكرة المشروع", icon: Landmark },
  { id: "house-of-antiques", label: "بيت التحفيات", icon: Coffee },
  { id: "details", label: "المعلومات الأساسية", icon: Hotel },
  { id: "rooms", label: "وصف الغرف", icon: BedDouble },
  { id: "pricing", label: "التسعيرات", icon: BadgeDollarSign },
  { id: "expenses", label: "النفقات التشغيلية", icon: Wallet },
  { id: "monthly-revenue", label: "الإيرادات الشهرية", icon: ReceiptText },
  { id: "strengths", label: "نقاط القوة", icon: Sparkles },
  { id: "investment-preview", label: "تفصيل الاستثمار", icon: Calculator },
  { id: "roi", label: "العائد الاستثماري", icon: TrendingUp },
  { id: "summary", label: "الخلاصة", icon: CheckCircle2 },
  { id: "gallery", label: "معرض الصور", icon: ImageIcon },
];

export default function PresentationSidebar() {
  const [activeSection, setActiveSection] = useState("hero");

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActiveSection(id);
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const viewportMiddle = window.scrollY + window.innerHeight * 0.45;
      let currentSection = links[0].id;

      for (const link of links) {
        const section = document.getElementById(link.id);
        if (!section) continue;

        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (viewportMiddle >= sectionTop && viewportMiddle < sectionBottom) {
          currentSection = link.id;
          break;
        }
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="
        fixed left-5 top-1/2 z-50 hidden -translate-y-1/2
        rounded-full border border-[#650812]/20
        bg-[#07151C]/86 px-3 py-4
        shadow-[0_24px_90px_rgba(0,0,0,0.42)]
        backdrop-blur-2xl
        lg:block
      "
    >
      <nav className="relative flex flex-col gap-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = activeSection === link.id;

          return (
            <button
              key={link.id}
              type="button"
              onClick={() => handleScroll(link.id)}
              className={`
                group relative flex h-11 w-11 items-center justify-center
                rounded-full transition-all duration-300
                ${
                  isActive
                    ? "bg-[#650812] text-[#F4F1EA] shadow-[0_0_26px_rgba(101,8,18,0.42)]"
                    : "text-[#D8C4B2] hover:bg-[#F4F1EA] hover:text-[#07151C]"
                }
              `}
              aria-label={link.label}
              aria-current={isActive ? "true" : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="active-sidebar-marker"
                  className="
                    absolute -left-1.5 top-1/2 h-2.5 w-2.5
                    -translate-y-1/2 rounded-full bg-[#F4F1EA]
                    shadow-[0_0_16px_rgba(244,241,234,0.8)]
                  "
                  transition={{ duration: 0.28, ease: "easeOut" }}
                />
              )}

              <Icon size={18} strokeWidth={isActive ? 2 : 1.6} />

              <span
                className="
                  pointer-events-none absolute left-14 top-1/2
                  -translate-y-1/2 whitespace-nowrap rounded-full
                  border border-[#650812]/18 bg-[#F4F1EA]
                  px-4 py-2 text-xs font-semibold text-[#07151C]
                  opacity-0 shadow-xl backdrop-blur-xl
                  transition-all duration-300
                  group-hover:opacity-100
                "
              >
                {link.label}
              </span>
            </button>
          );
        })}
      </nav>
    </motion.aside>
  );
}