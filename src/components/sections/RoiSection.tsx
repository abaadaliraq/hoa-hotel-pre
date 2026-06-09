"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  Calculator,
  Clock3,
  Percent,
  TrendingUp,
  Wallet,
} from "lucide-react";

const monthlyRevenueAt80 = 61200;
const monthlyOperatingExpenses = 7700;
const monthlyNetProfit = monthlyRevenueAt80 - monthlyOperatingExpenses;
const annualNetProfit = monthlyNetProfit * 12;
const totalInvestment = 1500000;
const roi = (annualNetProfit / totalInvestment) * 100;
const paybackYears = totalInvestment / annualNetProfit;

const financialCards = [
  {
    title: "الإيراد الشهري المتوقع",
    value: monthlyRevenueAt80,
    suffix: "$",
    note: "بعد احتساب إشغال 80%",
    icon: Wallet,
  },
  {
    title: "النفقات التشغيلية الشهرية",
    value: monthlyOperatingExpenses,
    suffix: "$",
    note: "رواتب + خدمات + تسويق + مستلزمات",
    icon: BadgeDollarSign,
  },
  {
    title: "صافي الربح الشهري",
    value: monthlyNetProfit,
    suffix: "$",
    note: "بعد خصم النفقات التشغيلية",
    icon: TrendingUp,
  },
  {
    title: "صافي الربح السنوي",
    value: annualNetProfit,
    suffix: "$",
    note: "اعتماداً على نفس متوسط التشغيل",
    icon: Calculator,
  },
];

export default function RoiSection() {
  return (
    <section
      id="roi"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#F4F1EA] px-5 py-24 text-[#07151C] sm:px-8 lg:px-24 lg:pl-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081222,transparent_34%),radial-gradient(circle_at_bottom_left,#07151C14,transparent_38%)]" />

      <div className="absolute inset-0 opacity-[0.045] bg-[linear-gradient(90deg,#07151C_1px,transparent_1px),linear-gradient(180deg,#07151C_1px,transparent_1px)] [background-size:84px_84px]" />

      <div className="absolute left-0 top-0 h-full w-5 bg-[#650812]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end"
        >
          <div className="text-right">
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#650812]/18 bg-white px-5 py-2 text-xs tracking-[0.22em] text-[#650812] shadow-[0_14px_40px_rgba(7,21,28,0.06)]">
              <Percent size={15} />
              العائد على الاستثمار
            </span>

            <h2 className="font-serif text-4xl leading-[1.25] text-[#07151C] sm:text-5xl lg:text-7xl">
              ROI جديد
              <span className="block text-[#650812]">
                مبني على أرقام التشغيل المعدّلة
              </span>
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-10 text-[#07151C]/72">
  يعتمد احتساب العائد على سيناريو تشغيلي محافظ بنسبة إشغال 80%، مع
  تسعير حد أدنى ونفقات تشغيلية موزعة على شفتات واضحة. يوضح هذا النموذج
  قدرة المشروع على تحقيق عائد سنوي قوي مع قابلية زيادة الإيرادات في المواسم
  والفعاليات.
</p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: 0.12, duration: 0.85, ease: "easeOut" }}
            className="rounded-[38px] border border-[#650812]/22 bg-[#650812] p-7 text-right text-white shadow-[0_30px_100px_rgba(101,8,18,0.22)]"
          >
            <p className="text-sm font-bold text-[#D8C4B2]">النسبة الجديدة</p>

            <div className="mt-4 flex items-end justify-end gap-3">
              <motion.span
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25, duration: 0.8, ease: "easeOut" }}
                className="font-serif text-7xl font-bold text-white lg:text-8xl"
              >
                {roi.toFixed(1)}%
              </motion.span>
            </div>

            <p className="mt-5 text-sm leading-8 text-white/72">
              كل 100,000$ مستثمرة في المشروع يمكن أن تحقق تقريباً 42,800$
              صافي ربح سنوي وفق هذا السيناريو التشغيلي.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {financialCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  delay: index * 0.09,
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className="rounded-[32px] border border-[#07151C]/10 bg-white p-6 text-right shadow-[0_24px_80px_rgba(7,21,28,0.10)]"
              >
                <div className="mb-6 flex justify-end">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#650812] text-white">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>
                </div>

                <p className="text-sm font-bold text-[#650812]">{card.title}</p>

                <p className="mt-3 text-3xl font-semibold text-[#07151C]">
                  {card.suffix}
                  {card.value.toLocaleString()}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#07151C]/62">
                  {card.note}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="rounded-[40px] border border-[#07151C]/10 bg-white p-7 text-right shadow-[0_30px_100px_rgba(7,21,28,0.13)]"
          >
            <div className="mb-7 flex items-center justify-between gap-5">
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-[#650812] p-3 text-white">
                <Calculator size={24} strokeWidth={1.6} />
              </span>

              <div>
                <p className="text-sm font-bold text-[#650812]">المعادلة</p>
                <h3 className="text-3xl font-semibold text-[#07151C]">
                  حساب ROI
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[28px] border border-[#07151C]/10 bg-[#F4F1EA] p-6">
                <p className="text-sm font-bold text-[#650812]">الصيغة</p>
                <p className="mt-4 text-2xl font-semibold leading-relaxed text-[#07151C]">
                  نسبة العائد = صافي الربح السنوي ÷ إجمالي الاستثمار × 100
                </p>
              </div>

              <div className="rounded-[28px] border border-[#07151C]/10 bg-[#F4F1EA] p-6">
                <p className="text-sm font-bold text-[#650812]">
                  التطبيق على المشروع
                </p>
                <p className="mt-4 text-2xl font-semibold leading-relaxed text-[#07151C]">
                  {annualNetProfit.toLocaleString()} ÷{" "}
                  {totalInvestment.toLocaleString()} × 100 ={" "}
                  {roi.toFixed(1)}%
                </p>
              </div>

              <div className="rounded-[28px] bg-[#650812] p-6 text-white">
                <p className="text-sm font-semibold text-[#D8C4B2]">النتيجة</p>
                <p className="mt-2 text-5xl font-bold">{roi.toFixed(1)}%</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="rounded-[40px] border border-[#650812]/22 bg-[#650812] p-7 text-right text-white shadow-[0_30px_100px_rgba(101,8,18,0.22)]"
          >
            <div className="mb-7 flex items-center justify-between gap-5">
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-white/12 p-3 text-white">
                <Clock3 size={24} strokeWidth={1.6} />
              </span>

              <div>
                <p className="text-sm font-bold text-[#D8C4B2]">
                  مدة الاسترداد
                </p>
                <h3 className="text-3xl font-semibold text-white">
                  Payback Period
                </h3>
              </div>
            </div>

            <div className="rounded-[30px] border border-white/12 bg-[#07151C]/35 p-6">
              <p className="text-sm font-bold text-[#D8C4B2]">المعادلة</p>
              <p className="mt-4 text-2xl font-semibold leading-relaxed text-white">
                إجمالي الاستثمار ÷ صافي الربح السنوي
              </p>
            </div>

            <div className="mt-5 rounded-[30px] border border-white/12 bg-[#07151C]/35 p-6">
              <p className="text-sm font-bold text-[#D8C4B2]">التطبيق</p>
              <p className="mt-4 text-2xl font-semibold leading-relaxed text-white">
                {totalInvestment.toLocaleString()} ÷{" "}
                {annualNetProfit.toLocaleString()} = {paybackYears.toFixed(2)} سنة
              </p>
            </div>

            <div className="mt-5 rounded-[30px] bg-[#F4F1EA] p-7 text-[#07151C]">
              <p className="text-sm font-semibold opacity-70">
                مدة استرجاع رأس المال التقريبية
              </p>
              <p className="mt-3 text-5xl font-bold">سنتان و4 أشهر</p>
            </div>

            <p className="mt-6 text-sm leading-8 text-white/70">
              يمثل هذا الرقم سيناريو تشغيلياً متوقعاً يعتمد على متوسط إشغال
              80% وتسعير حد أدنى قابل للزيادة في المواسم والفعاليات.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}