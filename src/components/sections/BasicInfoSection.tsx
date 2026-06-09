"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  Building2,
  DoorOpen,
  Hammer,
  Hotel,
  Landmark,
  Layers3,
  MapPin,
  Ruler,
} from "lucide-react";

const infoItems = [
  {
    title: "نوع المشروع",
    value: "بوتيك فندق تراثي",
    detail: "بطابع بغدادي تقليدي مرتبط ببيت التحفيات",
    icon: Landmark,
  },
  {
    title: "الموقع",
    value: "قلب بغداد",
    detail: "فرع يربط بين شارع أبو نؤاس وشارع السعدون",
    icon: MapPin,
  },
  {
    title: "مساحة الأرض",
    value: "365 م²",
    detail: "واجهة تقريبية 10 متر",
    icon: Ruler,
  },
  {
    title: "سعر المتر",
    value: "1,600$",
    detail: "حسب دراسة الجدوى الحالية",
    icon: BadgeDollarSign,
  },
  {
    title: "الوضع الحالي",
    value: "مبنى متهالك",
    detail: "يحتاج إلى هدم كامل وإعادة بناء",
    icon: Hammer,
  },
  {
    title: "تكلفة الهدم والبناء",
    value: "600,000$",
    detail: "تكلفة مبدئية قبل التجهيز والترخيص",
    icon: Building2,
  },
];

const floors = [
  {
    number: "01",
    title: "الطابق الأول",
    text: "غرف ضيافة وخدمات تشغيلية مرتبطة بحركة الدخول والخروج.",
  },
  {
    number: "02",
    title: "الطابق الثاني",
    text: "غرف تراثية بتصميم بغدادي هادئ ومناسب للإقامة القصيرة.",
  },
  {
    number: "03",
    title: "الطابق الثالث",
    text: "غرف إضافية لرفع الطاقة التشغيلية وتحقيق دخل مستقر.",
  },
  {
    number: "04",
    title: "الطابق الرابع",
    text: "غرف مبيت وأجنحة صغيرة بطابع تراثي أكثر خصوصية.",
  },
  {
    number: "05",
    title: "الطابق الخامس",
    text: "قاعة مؤتمرات وتراس لاستقبال الفعاليات والاجتماعات الصغيرة.",
  },
];

export default function BasicInfoSection() {
  return (
    <section
      id="details"
      dir="rtl"
      className="
        relative overflow-hidden bg-[#F4F1EA] px-5 py-16 text-[#07151C]
        sm:px-8 lg:min-h-screen lg:px-24 lg:pl-36
      "
    >
      <div className="absolute left-0 top-0 h-full w-5 bg-[#650812]" />
      <div className="absolute right-0 top-0 h-[42%] w-[34%] bg-[#650812]/8" />
      <div className="absolute bottom-0 left-24 h-72 w-72 rounded-full bg-[#07151C]/8 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#650812]">
              معلومات أساسية
            </p>

            <h2 className="mt-4 max-w-5xl font-serif text-4xl font-bold leading-[1.15] text-[#07151C] sm:text-5xl lg:text-6xl">
              أرقام واضحة
              <span className="block text-[#650812]">
                قبل الدخول بالتفاصيل
              </span>
            </h2>
          </div>

          <div className="hidden h-px w-64 bg-[#07151C]/18 lg:block" />
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          {/* Left feature panel */}
          <motion.div
            initial={{ opacity: 0, x: 42 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.28 }}
            transition={{ duration: 0.82, ease: "easeOut" }}
            className="
              relative overflow-hidden bg-[#07151C] p-7 text-right text-white
              shadow-[0_28px_90px_rgba(7,21,28,0.22)]
            "
          >
            <div className="absolute inset-0 opacity-[0.18]">
              <div
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: "url('/images/hotel-hero-2.jpg')" }}
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#07151C] via-[#07151C]/82 to-[#07151C]/58" />
            <div className="absolute right-0 top-0 h-full w-2 bg-[#650812]" />

            <div className="relative z-10 flex min-h-[520px] flex-col justify-between">
              <div>
                <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#650812] text-white shadow-[0_18px_50px_rgba(101,8,18,0.36)]">
                  <Layers3 size={24} strokeWidth={1.6} />
                </span>

                <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#D8C4B2]">
                  Project Structure
                </p>

                <h3 className="mt-5 font-serif text-4xl font-bold leading-tight text-white lg:text-5xl">
                  4 طوابق غرف
                  <span className="block text-[#D8C4B2]">
                    + الخامس مؤتمرات وتراس
                  </span>
                </h3>

                <p className="mt-6 text-sm leading-8 text-white/68">
                  هذا التوزيع يعطي المشروع وضوحاً تشغيلياً: الطاقة الفندقية
                  الأساسية تكون في أربعة طوابق، بينما يتحول الطابق الخامس إلى
                  مساحة قيمة للفعاليات والاجتماعات والتراس.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-3 border border-white/10 bg-white/[0.04]">
                <div className="border-l border-white/10 p-4">
                  <p className="text-2xl font-bold text-[#D8C4B2]">365</p>
                  <p className="mt-1 text-[11px] font-bold text-white/48">
                    متر مربع
                  </p>
                </div>

                <div className="border-l border-white/10 p-4">
                  <p className="text-2xl font-bold text-[#D8C4B2]">10m</p>
                  <p className="mt-1 text-[11px] font-bold text-white/48">
                    واجهة
                  </p>
                </div>

                <div className="p-4">
                  <p className="text-2xl font-bold text-[#D8C4B2]">5</p>
                  <p className="mt-1 text-[11px] font-bold text-white/48">
                    طوابق
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main content card */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.82, ease: "easeOut" }}
            className="bg-white p-6 shadow-[0_28px_90px_rgba(7,21,28,0.13)] lg:p-8"
          >
            <p className="max-w-4xl text-right text-base leading-9 text-[#07151C]/72 lg:text-lg">
              يعتمد المشروع على أرض مساحتها 365 متر مربع في موقع حيوي بين
              شارع أبو نؤاس وشارع السعدون. الوضع الحالي للمبنى يتطلب الهدم
              وإعادة البناء، مع الحفاظ على هوية المشروع كامتداد ثقافي مباشر
              لبيت التحفيات.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {infoItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 26, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      delay: index * 0.07,
                      duration: 0.62,
                      ease: "easeOut",
                    }}
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.22 },
                    }}
                    className="
                      group relative overflow-hidden border border-[#07151C]/10
                      bg-[#F4F1EA] p-5 text-right transition duration-300
                      hover:border-[#650812]/28 hover:bg-white
                    "
                  >
                    <motion.div
                      className="absolute inset-x-0 top-0 h-1 bg-[#650812]"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.18 + index * 0.07,
                        duration: 0.62,
                        ease: "easeOut",
                      }}
                      style={{ transformOrigin: "right" }}
                    />

                    <div className="relative z-10">
                      <div className="mb-5 flex items-center justify-between gap-4">
                        <span className="text-xs font-bold text-[#650812]">
                          {item.title}
                        </span>

                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#650812] text-white shadow-[0_14px_36px_rgba(101,8,18,0.22)]">
                          <Icon size={17} strokeWidth={1.7} />
                        </span>
                      </div>

                      <h3 className="text-2xl font-black text-[#07151C]">
                        {item.value}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#07151C]/58">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-7 border-t border-[#07151C]/10 pt-6">
              <div className="mb-5 flex items-center justify-between gap-4 text-right">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#650812] text-white">
                  <DoorOpen size={20} strokeWidth={1.6} />
                </span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#650812]">
                    Floor Distribution
                  </p>
                  <h3 className="mt-1 text-2xl font-black text-[#07151C]">
                    قراءة سريعة لتوزيع الطوابق
                  </h3>
                </div>
              </div>

              <div className="grid gap-3 lg:grid-cols-5">
                {floors.map((floor, index) => (
                  <motion.div
                    key={floor.number}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      delay: 0.12 + index * 0.07,
                      duration: 0.6,
                      ease: "easeOut",
                    }}
                    className="
                      group border border-[#07151C]/10 bg-[#F4F1EA] p-4
                      text-right transition duration-300 hover:bg-[#07151C]
                    "
                  >
                    <p className="text-3xl font-black text-[#650812] transition duration-300 group-hover:text-[#D8C4B2]">
                      {floor.number}
                    </p>

                    <h4 className="mt-4 text-base font-bold text-[#07151C] transition duration-300 group-hover:text-white">
                      {floor.title}
                    </h4>

                    <p className="mt-3 text-xs leading-6 text-[#07151C]/56 transition duration-300 group-hover:text-white/60">
                      {floor.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}