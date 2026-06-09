"use client";

import { motion, type Variants } from "framer-motion";import {
  BadgeDollarSign,
  Building2,
  CheckCircle2,
  Landmark,
  MapPinned,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const summaryPoints = [
  {
    title: "مشروع بضمانة الهوية",
    text: "الفندق لا يبدأ من مبنى صامت، بل من بيت التحفيات كذاكرة قائمة وتجربة ثقافية جاهزة للتسويق.",
    icon: Landmark,
  },
  {
    title: "موقع يستفيد من عودة الحركة",
    text: "وجود المشروع بين أبو نؤاس والسعدون يمنحه قابلية للاستفادة من عودة الاهتمام بالمناطق النهرية والفندقية في قلب بغداد.",
    icon: MapPinned,
  },
  {
    title: "تشغيل قابل للدفاع",
    text: "الأرقام مبنية على إشغال 80% وليس على إشغال كامل، مع نفقات تشغيلية محسوبة على شفتات واقعية.",
    icon: CheckCircle2,
  },
  {
    title: "عائد استثماري قوي",
    text: "وفق السيناريو المعدّل، يصل صافي الربح السنوي المتوقع إلى 642,000$، وبعائد استثماري يقارب 42.8%.",
    icon: TrendingUp,
  },
];

const finalNumbers = [
  {
    label: "إجمالي الاستثمار",
    value: "$1.5M",
    icon: Building2,
  },
  {
    label: "صافي شهري متوقع",
    value: "$53.5K",
    icon: BadgeDollarSign,
  },
  {
    label: "صافي سنوي متوقع",
    value: "$642K",
    icon: TrendingUp,
  },
  {
    label: "ROI تقريبي",
    value: "42.8%",
    icon: Sparkles,
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const cardMotion: Variants = {
  hidden: { opacity: 0, y: 34, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function FinalSummarySection() {
  return (
    <section
      id="summary"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#F4F1EA] px-5 py-24 text-[#07151C] sm:px-8 lg:px-24 lg:pl-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081222,transparent_34%),radial-gradient(circle_at_bottom_left,#07151C14,transparent_38%)]" />

      <motion.div
        animate={{
          opacity: [0.06, 0.11, 0.06],
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hotel-hero-2.jpg')",
          }}
        />
      </motion.div>

      <div className="absolute inset-0 bg-[#F4F1EA]/88" />

      <motion.div
        animate={{
          backgroundPosition: ["0px 0px", "90px 90px"],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 opacity-[0.045] bg-[linear-gradient(90deg,#07151C_1px,transparent_1px),linear-gradient(180deg,#07151C_1px,transparent_1px)] [background-size:90px_90px]"
      />

      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute left-0 top-0 h-full w-5 origin-top bg-[#650812]"
      />

      <motion.div
        animate={{
          y: [0, -18, 0],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[8%] top-[12%] h-72 w-72 rounded-full bg-[#650812]/20 blur-3xl"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          opacity: [0.06, 0.13, 0.06],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[8%] left-[10%] h-80 w-80 rounded-full bg-[#07151C]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="mx-auto max-w-5xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="mb-7 flex justify-center"
          >
            <span className="inline-flex items-center gap-3 rounded-full border border-[#650812]/18 bg-white px-5 py-2 text-xs tracking-[0.22em] text-[#650812] shadow-[0_14px_40px_rgba(7,21,28,0.06)]">
              <CheckCircle2 size={15} />
              الخلاصة الاستثمارية
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18, duration: 0.75, ease: "easeOut" }}
            className="font-serif text-4xl leading-[1.25] text-[#07151C] sm:text-5xl lg:text-7xl"
          >
            المشروع ليس فندقاً فقط
            <span className="block text-[#650812]">
              بل وجهة تراثية قابلة للنمو
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.28, duration: 0.75, ease: "easeOut" }}
            className="mx-auto mt-8 max-w-4xl text-lg leading-10 text-[#07151C]/72"
          >
            يقدم بوتيك فندق بيت التحفيات فرصة مختلفة عن الاستثمار الفندقي
            التقليدي؛ فهو يجمع بين الضيافة، الذاكرة البغدادية، والموقع الحيوي
            ضمن منطقة بدأت تستعيد حضورها العمراني والسياحي تدريجياً. لذلك لا
            تُقاس قيمة المشروع بعدد الغرف فقط، بل بقدرته على تحويل الإقامة إلى
            تجربة ثقافية قابلة للتسويق بسعر أعلى.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        >
          {finalNumbers.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                variants={cardMotion}
                whileHover={{
                  y: -10,
                  scale: 1.025,
                  transition: { duration: 0.25 },
                }}
                className="group relative overflow-hidden rounded-[34px] border border-[#07151C]/10 bg-white p-7 text-right shadow-[0_24px_90px_rgba(7,21,28,0.10)]"
              >
                <motion.div
                  className="absolute inset-x-0 top-0 h-1 bg-[#650812]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.25 + index * 0.12,
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  style={{ transformOrigin: "right" }}
                />

                <motion.div
                  className="absolute -left-12 -top-12 h-32 w-32 rounded-full bg-[#650812]/10 blur-2xl"
                  animate={{
                    opacity: [0.25, 0.55, 0.25],
                    scale: [1, 1.18, 1],
                  }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    delay: index * 0.35,
                    ease: "easeInOut",
                  }}
                />

                <div className="relative z-10">
                  <div className="mb-6 flex justify-end">
                    <motion.span
                      whileHover={{ rotate: -8, scale: 1.12 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#650812] text-white shadow-[0_14px_38px_rgba(101,8,18,0.28)]"
                    >
                      <Icon size={21} strokeWidth={1.5} />
                    </motion.span>
                  </div>

                  <p className="text-sm font-bold text-[#650812]">
                    {item.label}
                  </p>

                  <motion.p
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.3 + index * 0.1,
                      duration: 0.55,
                      ease: "easeOut",
                    }}
                    className="mt-3 text-4xl font-semibold text-[#07151C]"
                  >
                    {item.value}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid gap-5 md:grid-cols-2"
        >
          {summaryPoints.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={cardMotion}
                whileHover={{
                  y: -8,
                  scale: 1.018,
                  transition: { duration: 0.25 },
                }}
                className="group relative overflow-hidden rounded-[34px] border border-[#07151C]/10 bg-white p-7 text-right shadow-[0_24px_90px_rgba(7,21,28,0.10)]"
              >
                <motion.div
                  className="absolute right-0 top-0 h-full w-1 bg-[#650812]"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.2 + index * 0.1,
                    duration: 0.65,
                    ease: "easeOut",
                  }}
                  style={{ transformOrigin: "top" }}
                />

                <motion.div
                  className="absolute -left-10 -bottom-10 h-28 w-28 rounded-full bg-[#650812]/10 blur-2xl"
                  animate={{
                    opacity: [0.2, 0.5, 0.2],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    delay: index * 0.3,
                    ease: "easeInOut",
                  }}
                />

                <div className="relative z-10">
                  <div className="mb-6 flex justify-end">
                    <motion.span
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      className="flex h-13 w-13 items-center justify-center rounded-full bg-[#650812] p-3 text-white"
                    >
                      <Icon size={23} strokeWidth={1.5} />
                    </motion.span>
                  </div>

                  <h3 className="text-2xl font-semibold text-[#07151C]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[#07151C]/64">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{
            scale: 1.01,
            transition: { duration: 0.25 },
          }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.15, duration: 0.85, ease: "easeOut" }}
          className="group relative mt-10 overflow-hidden rounded-[42px] border border-[#650812]/22 bg-[#650812] p-8 text-right text-white shadow-[0_30px_110px_rgba(101,8,18,0.22)]"
        >
          <motion.div
            className="absolute inset-y-0 right-0 w-1 bg-[#D8C4B2]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.8, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
          />

          <motion.div
            className="absolute -left-20 -top-20 h-52 w-52 rounded-full bg-white/10 blur-3xl"
            animate={{
              opacity: [0.2, 0.45, 0.2],
              scale: [1, 1.18, 1],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
              className="text-sm font-bold text-[#D8C4B2]"
            >
              الرسالة الأخيرة للمستثمر
            </motion.p>

            <motion.h3
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.75, ease: "easeOut" }}
              className="mt-4 max-w-6xl text-2xl font-semibold leading-[1.8] text-white lg:text-4xl"
            >
              الاستثمار هنا ليس في بناء غرف فقط، بل في خلق وجهة ضيافة تحمل
              شخصية بغداد، وتستفيد من موقع يعاود جذب الحركة، ومن بيت تراثي
              قائم يمنح المشروع قصة وتسويقاً وقيمة يصعب تقليدها.
            </motion.h3>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-8 flex flex-wrap justify-end gap-3"
            >
              {["بوتيك فندق", "بيت التحفيات", "قلب بغداد", "عائد قابل للنمو"].map(
                (tag) => (
                  <motion.span
                    key={tag}
                    variants={cardMotion}
                    whileHover={{ y: -4, scale: 1.05 }}
                    className="rounded-full border border-white/16 bg-white/10 px-5 py-3 text-sm text-white"
                  >
                    {tag}
                  </motion.span>
                )
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}