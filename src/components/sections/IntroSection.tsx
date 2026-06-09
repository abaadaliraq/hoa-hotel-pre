"use client";

import { motion } from "framer-motion";
import { Coffee, Hotel, Landmark } from "lucide-react";

const points = [
  {
    number: "01",
    title: "دمج مباشر مع بيت التحفيات",
    text: "استثمار القيمة الثقافية للبيت وفتحها على الأرض المجاورة.",
    icon: Landmark,
  },
  {
    number: "02",
    title: "بوتيك فندق لا يشبه التقليدي",
    text: "ضيافة تراثية بغدادية داخل تجربة ثقافية لا داخل مبنى بارد.",
    icon: Hotel,
  },
  {
    number: "03",
    title: "الرسبشن والكافتيريا داخل البيت",
    text: "البيت يصبح نقطة استقبال ومقهى، والأرض المجاورة للغرف والملحقات.",
    icon: Coffee,
  },
];

export default function IntroSection() {
  return (
    <section
      id="idea"
      dir="rtl"
      className="
        relative overflow-hidden bg-[#07151C] px-5 py-16 text-white
        sm:px-8 lg:min-h-screen lg:px-24 lg:pl-36
      "
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081255,transparent_34%),radial-gradient(circle_at_bottom_left,#F4F1EA16,transparent_34%)]" />
      <div className="absolute right-0 top-0 h-full w-5 bg-[#650812]" />
      <div className="absolute left-[8%] top-[14%] h-[460px] w-[460px] rounded-full border border-white/5" />
      <div className="absolute bottom-[10%] right-[18%] h-[260px] w-[260px] rounded-full border border-[#650812]/25" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="text-right"
        >
          <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#D8C4B2]">
            مقدمة المشروع
          </p>

          <h2 className="mt-5 max-w-4xl font-serif text-4xl font-bold leading-[1.16] text-white sm:text-5xl lg:text-6xl">
            من أرض مجاورة
            <span className="block text-[#D8C4B2]">
              إلى وجهة ضيافة تراثية
            </span>
          </h2>

          <div className="mt-7 h-px w-full max-w-3xl bg-white/16" />

          <p className="mt-7 max-w-3xl text-base leading-9 text-white/78 lg:text-lg">
            تقوم فكرة المشروع على استثمار الأرض المجاورة لبيت التحفيات وفتحها
            على البيت القائم، بحيث يتحول المكان إلى بوتيك فندق تراثي يحمل روح
            بغداد القديمة ويستفيد من قيمة بيت التحفيات كمتحف حي ورمز ثقافي.
          </p>

          <p className="mt-4 max-w-3xl text-base leading-9 text-white/66 lg:text-lg">
            يكون بيت التحفيات بوابة التجربة: الرسبشن، الكافتيريا، والهوية
            الثقافية الأولى. أما الأرض المجاورة فتُخصص للغرف الفندقية والملحقات
            والخدمات، لتقليل الكلفة ورفع قيمة التجربة أمام الزائر والمستثمر.
          </p>

         <div className="mt-8 grid gap-3 md:grid-cols-3">
  {points.map((item, index) => {
    const Icon = item.icon;

    return (
      <motion.div
        key={item.title}
        initial={{ opacity: 0, y: 34, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{
          delay: index * 0.12,
          duration: 0.7,
          ease: "easeOut",
        }}
        whileHover={{
          y: -8,
          scale: 1.025,
          transition: { duration: 0.25 },
        }}
        className="
          group relative overflow-hidden border border-white/10
          bg-white/[0.035] p-5 text-right backdrop-blur-sm
          transition-colors duration-300 hover:border-[#D8C4B2]/35
          hover:bg-white/[0.065]
        "
      >
        <motion.div
          className="absolute inset-x-0 top-0 h-1 bg-[#650812]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.25 + index * 0.12,
            duration: 0.75,
            ease: "easeOut",
          }}
          style={{ transformOrigin: "right" }}
        />

        <motion.div
          className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-[#650812]/20 blur-2xl"
          animate={{
            opacity: [0.25, 0.55, 0.25],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: index * 0.4,
            ease: "easeInOut",
          }}
        />

        <div className="relative z-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <motion.span
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.2 + index * 0.12,
                duration: 0.55,
              }}
              className="text-3xl font-black text-[#D8C4B2]/24 transition duration-300 group-hover:text-[#D8C4B2]/40"
            >
              {item.number}
            </motion.span>

            <motion.span
              whileHover={{ rotate: -8, scale: 1.08 }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#650812] text-white shadow-[0_14px_35px_rgba(101,8,18,0.35)]"
            >
              <Icon size={17} strokeWidth={1.7} />
            </motion.span>
          </div>

          <h3 className="text-base font-bold leading-snug text-white">
            {item.title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-white/58">
            {item.text}
          </p>

          <motion.div
            className="mt-5 h-px bg-[#D8C4B2]/35"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{
              delay: 0.35 + index * 0.12,
              duration: 0.75,
              ease: "easeOut",
            }}
          />
        </div>
      </motion.div>
    );
  })}
</div>
        </motion.div>

        {/* Museum art object */}
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative mx-auto max-w-[520px]">
            <div className="absolute -right-6 -top-6 h-full w-full border border-[#D8C4B2]/20" />
            <div className="absolute -left-6 -bottom-6 h-full w-full bg-[#650812]/34" />

            <div className="relative overflow-hidden bg-[#F4F1EA] p-3 shadow-[0_32px_120px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="/images/intro.jpg"
                  alt="بوتيك فندق بيت التحفيات"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#07151C]/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 right-0 w-full p-6 text-right">
                  <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-[#D8C4B2]">
                    HOUSE OF ANTIQUES HOTEL
                  </p>

                  <h3 className="mt-3 font-serif text-3xl font-bold leading-tight text-white">
                    الفندق كامتداد
                    <span className="block text-[#D8C4B2]">لذاكرة المكان</span>
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-3 border-t border-[#07151C]/10 bg-[#F4F1EA] text-center">
                <div className="border-l border-[#07151C]/10 p-4">
                  <p className="text-xl font-bold text-[#650812]">30</p>
                  <p className="mt-1 text-[11px] font-bold text-[#07151C]/55">
                    غرفة
                  </p>
                </div>

                <div className="border-l border-[#07151C]/10 p-4">
                  <p className="text-xl font-bold text-[#650812]">4+1</p>
                  <p className="mt-1 text-[11px] font-bold text-[#07151C]/55">
                    طوابق
                  </p>
                </div>

                <div className="p-4">
                  <p className="text-xl font-bold text-[#650812]">تراث</p>
                  <p className="mt-1 text-[11px] font-bold text-[#07151C]/55">
                    هوية
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}