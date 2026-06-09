"use client";

import { motion } from "framer-motion";
import {
  Bath,
  Bike,
  Building2,
  Coffee,
  Landmark,
  MapPinned,
  Sparkles,
  UsersRound,
} from "lucide-react";

const strengths = [
  {
    title: "الربط المباشر مع بيت التحفيات",
    text: "الميزة الأقوى في المشروع. الفندق لا يبيع غرفة فقط، بل يبيع تجربة مرتبطة بمكان تراثي حقيقي له ذاكرة وهوية.",
    icon: Landmark,
    metric: "هوية ثقافية",
  },
  {
    title: "تقليل كلفة الرسبشن والكافتيريا",
    text: "استخدام بيت التحفيات كمدخل واستقبال وكافتيريا يقلل كلفة إنشاء مرافق منفصلة داخل الأرض الجديدة.",
    icon: Coffee,
    metric: "خفض كلفة",
  },
  {
    title: "حمام بغدادي كعنصر جذب",
    text: "الحمام البغدادي يعطي الفندق نقطة اختلاف واضحة، ويضيف تجربة قابلة للتسويق للسياح والزوار المحليين.",
    icon: Bath,
    metric: "تجربة نادرة",
  },
  {
    title: "موقع بين أبو نؤاس والسعدون",
    text: "الموقع يخدم الضيوف القادمين للتجول في قلب بغداد، ويجعل الوصول إلى مناطق الحركة والثقافة أسهل.",
    icon: MapPinned,
    metric: "موقع حيوي",
  },
  {
    title: "تأجير دراجات وسكوترات",
    text: "خدمة بسيطة لكنها ذكية، لأنها تضيف دخلاً جانبياً وتحوّل الإقامة إلى تجربة حركة واكتشاف.",
    icon: Bike,
    metric: "دخل إضافي",
  },
  {
    title: "قاعة مؤتمرات وتراس",
    text: "الطابق الخامس يمكن أن يخدم اجتماعات، فعاليات صغيرة، لقاءات ثقافية، وعروض خاصة، وليس مجرد مساحة ثانوية.",
    icon: UsersRound,
    metric: "فعاليات",
  },
];

export default function StrengthsSection() {
  return (
    <section
      id="strengths"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#F4F1EA] px-5 py-24 text-[#07151C] sm:px-8 lg:px-24 lg:pl-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081222,transparent_34%),radial-gradient(circle_at_bottom_left,#07151C14,transparent_42%)]" />

      <div className="absolute inset-0 opacity-[0.08]">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hotel-hero-1.jpg')",
          }}
        />
      </div>

      <div className="absolute inset-0 bg-[#F4F1EA]/88" />
      <div className="absolute left-0 top-0 h-full w-5 bg-[#650812]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        className="absolute left-14 top-20 hidden h-36 w-36 rounded-full border border-[#650812]/14 lg:block"
      />

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 right-20 hidden h-48 w-48 rounded-full border border-[#07151C]/8 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end"
        >
          <div className="text-right">
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#650812]/18 bg-white px-5 py-2 text-xs tracking-[0.22em] text-[#650812] shadow-[0_14px_40px_rgba(7,21,28,0.06)]">
              <Sparkles size={15} />
              نقاط القوة والتميّز
            </span>

            <h2 className="font-serif text-4xl leading-[1.25] text-[#07151C] sm:text-5xl lg:text-7xl">
              لماذا هذا المشروع
              <span className="block text-[#650812]">ليس فندقاً عادياً؟</span>
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-10 text-[#07151C]/72">
              قوة المشروع ليست بعدد الغرف فقط، بل في قدرته على تحويل بيت
              التحفيات إلى بوابة ضيافة وثقافة، وربط الفندق بقصة مكان موجود
              فعلاً في بغداد. هذا هو الفرق الذي يجب أن يفهمه المستثمر فوراً.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: 0.12, duration: 0.85, ease: "easeOut" }}
            className="rounded-[36px] border border-[#650812]/22 bg-[#650812] p-7 text-right text-white shadow-[0_30px_100px_rgba(101,8,18,0.22)]"
          >
            <div className="mb-6 flex justify-end">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F1EA] text-[#07151C]">
                <Building2 size={25} strokeWidth={1.6} />
              </span>
            </div>

            <p className="text-sm font-bold text-[#D8C4B2]">
              الفكرة الاستثمارية المختصرة
            </p>
            <h3 className="mt-3 text-3xl font-semibold leading-snug text-white">
              كل غرفة تستفيد من قيمة بيت التحفيات، وليس من مساحة الفندق فقط.
            </h3>

            <p className="mt-5 text-sm leading-8 text-white/70">
              هذا يعطي المشروع قدرة تسعير أعلى، تسويق أسهل، وتجربة يصعب
              نسخها من فندق جديد بلا قصة أو هوية.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.72,
                  ease: "easeOut",
                }}
                className="group relative overflow-hidden rounded-[34px] border border-[#07151C]/10 bg-white p-7 text-right shadow-[0_22px_80px_rgba(7,21,28,0.10)] transition duration-300 hover:-translate-y-1 hover:border-[#650812]/35 hover:bg-[#F4F1EA]"
              >
                <div className="absolute left-0 top-0 h-24 w-24 rounded-br-[60px] bg-[#650812]/10 transition duration-300 group-hover:bg-[#650812]/18" />

                <div className="relative z-10">
                  <div className="mb-7 flex items-center justify-between gap-5">
                    <span className="rounded-full border border-[#650812]/18 bg-[#650812]/6 px-4 py-2 text-xs font-bold text-[#650812]">
                      {item.metric}
                    </span>

                    <span className="flex h-13 w-13 items-center justify-center rounded-full bg-[#650812] p-3 text-white transition duration-300 group-hover:scale-110">
                      <Icon size={23} strokeWidth={1.5} />
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold leading-snug text-[#07151C]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[#07151C]/64">
                    {item.text}
                  </p>

                  <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-[#07151C]/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${68 + index * 4}%` }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.25 + index * 0.08,
                        duration: 1.1,
                        ease: "easeOut",
                      }}
                      className="h-full rounded-full bg-[#650812]"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
          className="mt-10 rounded-[38px] border border-[#650812]/22 bg-white p-7 text-right shadow-[0_30px_100px_rgba(7,21,28,0.10)]"
        >
          <p className="text-sm font-bold text-[#650812]">
            الخلاصة داخل هذا القسم
          </p>

          <h3 className="mt-3 max-w-5xl text-2xl font-semibold leading-[1.7] text-[#07151C] lg:text-3xl">
            نقطة القوة الحقيقية أن المشروع لا يعتمد فقط على سوق الفنادق، بل
            يدخل سوق التجربة التراثية والثقافية، وهذا يفتح باباً لتسعير أعلى
            وتسويق أقوى وشراكات مستقبلية مع فعاليات وسياحة وثقافة.
          </h3>
        </motion.div>
      </div>
    </section>
  );
}