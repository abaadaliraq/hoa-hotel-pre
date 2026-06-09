"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpLeft } from "lucide-react";
import { useEffect, useState } from "react";

const heroSlides = [
  "/images/hotel-hero-1.jpg",
  "/images/hotel-hero-2.jpg",
  "/images/hotel-hero-3.jpg",
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#F4F1EA] text-[#07151C]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={heroSlides[activeSlide]}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${heroSlides[activeSlide]})`,
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-[#07151C]/58" />
      <div className="absolute inset-0 bg-gradient-to-l from-[#07151C]/96 via-[#07151C]/62 to-[#07151C]/20" />

      <div className="absolute bottom-0 left-0 h-[25vh] w-full bg-[#F4F1EA]" />

      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="
          absolute right-0 top-[9vh] z-10
          w-[92%] rounded-bl-[54px]
          bg-[#650812]/94 px-6 py-10
          shadow-[0_30px_100px_rgba(0,0,0,0.38)]
          backdrop-blur-[2px]
          sm:w-[78%] sm:px-12 sm:py-12
          lg:w-[58%] lg:px-20 lg:py-14
        "
      >
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.38em] text-[#F4D7C4]/85">
          HOUSE OF ANTIQUES HOTEL
        </p>

        <h1 className="max-w-4xl text-right font-serif text-5xl font-bold leading-[1.08] text-white sm:text-6xl lg:text-8xl">
          بوتيك فندق
          <span className="block">بيت التحفيات</span>
        </h1>

        <div className="mt-7 h-px w-full bg-white/25" />

        <p className="mt-7 max-w-3xl text-right text-base leading-8 text-white/86 sm:text-lg lg:text-xl lg:leading-10">
          استثمار الأرض المجاورة لبيت التحفيات وفتحها على البيت التراثي
          القائم، ليصبح المشروع وجهة ضيافة بغدادية تجمع بين الفندق،
          المتحف، الرسبشن، الكافتيريا، والغرف التراثية ضمن تجربة واحدة.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-start gap-2">
          <button
            onClick={() => {
              document.getElementById("idea")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
         className="
  inline-flex items-center gap-2 rounded-full bg-white
  px-5 py-2.5 text-xs font-bold text-[#07151C]
  shadow-[0_14px_40px_rgba(0,0,0,0.22)]
  transition duration-300 hover:bg-[#F4F1EA]
"
          >
            ابدأ عرض الدراسة
            <ArrowUpLeft size={16} />
          </button>

          <button
            onClick={() => {
              document.getElementById("roi")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="
  rounded-full border border-white/35 bg-white/10
  px-5 py-2.5 text-xs font-bold text-white
  backdrop-blur-xl transition duration-300
  hover:bg-[#3D050B]
"
          >
            عرض العائد الاستثماري
          </button>
        </div>

        <div className="mt-8 flex justify-start gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "w-12 bg-white"
                  : "w-5 bg-white/35 hover:bg-white/70"
              }`}
              aria-label={`صورة ${index + 1}`}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 55 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32, duration: 0.9, ease: "easeOut" }}
        className="
          absolute bottom-0 right-0 z-20
          grid w-full grid-cols-1 overflow-hidden
          bg-[#F4F1EA] text-[#07151C]
          shadow-[0_-25px_80px_rgba(0,0,0,0.22)]
          md:grid-cols-[1.1fr_0.9fr_0.9fr_0.9fr]
        "
      >
        <div className="border-b border-[#07151C]/10 px-6 py-6 text-right md:border-b-0 md:border-l md:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#650812]">
            دراسة جدوى استثمارية
          </p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#07151C]/72">
            مشروع بوتيك فندق تراثي متصل مباشرة ببيت التحفيات في قلب بغداد.
          </p>
        </div>

        <div className="border-b border-[#07151C]/10 px-6 py-6 text-right md:border-b-0 md:border-l md:px-10">
          <p className="text-4xl font-bold text-[#650812]">30</p>
          <p className="mt-2 text-sm font-semibold text-[#07151C]/76">
            غرفة ضيافة
          </p>
        </div>

        <div className="border-b border-[#07151C]/10 px-6 py-6 text-right md:border-b-0 md:border-l md:px-10">
          <p className="text-4xl font-bold text-[#650812]">4 + 1</p>
          <p className="mt-2 text-sm font-semibold text-[#07151C]/76">
            طوابق غرف + تراس ومؤتمرات
          </p>
        </div>

        <div className="px-6 py-6 text-right md:px-10">
          <p className="text-4xl font-bold text-[#650812]">42.8%</p>
          <p className="mt-2 text-sm font-semibold text-[#07151C]/76">
            ROI تشغيلي متوقع
          </p>
        </div>
      </motion.div>

      <motion.button
        onClick={() => {
          document.getElementById("idea")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="
          absolute bottom-[33vh] left-6 z-20
          flex h-12 w-12 items-center justify-center
          rounded-full border border-white/35 bg-white/10
          text-white backdrop-blur-xl transition hover:bg-[#650812]
          sm:left-12 lg:left-28
        "
        aria-label="انتقل إلى القسم التالي"
      >
        <ArrowDown size={18} />
      </motion.button>
    </section>
  );
}