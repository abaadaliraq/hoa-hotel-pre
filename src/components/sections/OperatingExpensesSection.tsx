"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  Brush,
  Calculator,
  Megaphone,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  Wrench,
  Wifi,
} from "lucide-react";

const staff = [
  {
    role: "الاستقبال",
    count: 2,
    shift: "شفت نهاري + شفت مسائي",
    monthly: 1000,
    icon: UserRoundCheck,
  },
  {
    role: "الأمن",
    count: 2,
    shift: "حراسة نهارية + حراسة مسائية",
    monthly: 1000,
    icon: ShieldCheck,
  },
  {
    role: "التنظيف",
    count: 2,
    shift: "تنظيف صباحي + متابعة مسائية",
    monthly: 1000,
    icon: Brush,
  },
  {
    role: "المحاسبة",
    count: 2,
    shift: "متابعة مالية وتشغيلية على شفتين",
    monthly: 1000,
    icon: Calculator,
  },
];

const operatingItems = [
  {
    title: "الرواتب",
    value: 4000,
    note: "8 موظفين × 500$",
    icon: UserRoundCheck,
    highlight: true,
  },
  {
    title: "الصيانة والخدمات",
    value: 1200,
    note: "صيانة دورية وخدمات تشغيلية",
    icon: Wrench,
  },
  {
    title: "الكهرباء والماء والإنترنت",
    value: 1000,
    note: "استهلاك شهري أساسي",
    icon: Wifi,
  },
  {
    title: "التسويق والحجوزات",
    value: 800,
    note: "إعلانات ومنصات حجز",
    icon: Megaphone,
  },
  {
    title: "مستلزمات استهلاكية",
    value: 700,
    note: "ضيافة، تنظيف، مواد تشغيل يومية",
    icon: Sparkles,
  },
];

const totalStaff = staff.reduce((sum, item) => sum + item.count, 0);
const totalSalaries = staff.reduce((sum, item) => sum + item.monthly, 0);
const totalOperating = operatingItems.reduce((sum, item) => sum + item.value, 0);
const annualOperating = totalOperating * 12;

export default function OperatingExpensesSection() {
  return (
    <section
      id="expenses"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#F4F1EA] px-5 py-24 text-[#07151C] sm:px-8 lg:px-24 lg:pl-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081222,transparent_34%),radial-gradient(circle_at_bottom_left,#07151C14,transparent_38%)]" />
      <div className="absolute inset-0 opacity-[0.045] bg-[linear-gradient(90deg,#07151C_1px,transparent_1px),linear-gradient(180deg,#07151C_1px,transparent_1px)] [background-size:76px_76px]" />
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
              <BadgeDollarSign size={15} />
              النفقات التشغيلية الشهرية
            </span>

            <h2 className="font-serif text-4xl leading-[1.25] text-[#07151C] sm:text-5xl lg:text-7xl">
              تشغيل واقعي
              <span className="block text-[#650812]">بشفتات واضحة</span>
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-10 text-[#07151C]/72">
              تم تعديل بند الرواتب ليكون أكثر واقعية لفندق يعمل بنظام شفتات:
              استقبال، أمن، تنظيف، ومحاسبة. كل وظيفة تُغطى بموظفين لضمان
              استمرارية التشغيل اليومي وعدم الاعتماد على شخص واحد.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="rounded-[30px] border border-[#07151C]/10 bg-white p-6 text-right shadow-[0_18px_60px_rgba(7,21,28,0.08)]"
            >
              <p className="text-4xl font-semibold text-[#07151C]">
                {totalStaff}
              </p>
              <p className="mt-2 text-sm font-bold text-[#650812]">موظفين</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.18, duration: 0.7 }}
              className="rounded-[30px] border border-[#07151C]/10 bg-white p-6 text-right shadow-[0_18px_60px_rgba(7,21,28,0.08)]"
            >
              <p className="text-4xl font-semibold text-[#07151C]">
                ${totalSalaries.toLocaleString()}
              </p>
              <p className="mt-2 text-sm font-bold text-[#650812]">
                رواتب شهرية
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.26, duration: 0.7 }}
              className="rounded-[30px] border border-[#650812]/22 bg-[#650812] p-6 text-right text-white shadow-[0_18px_60px_rgba(101,8,18,0.18)]"
            >
              <p className="text-4xl font-semibold text-white">
                ${totalOperating.toLocaleString()}
              </p>
              <p className="mt-2 text-sm font-bold text-[#D8C4B2]">
                إجمالي شهري
              </p>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="rounded-[38px] border border-[#07151C]/10 bg-white p-6 shadow-[0_30px_100px_rgba(7,21,28,0.13)]"
          >
            <div className="mb-7 text-right">
              <p className="text-sm font-bold text-[#650812]">تفصيل الرواتب</p>
              <h3 className="mt-2 text-3xl font-semibold text-[#07151C]">
                توزيع الموظفين حسب الشفتات
              </h3>
            </div>

            <div className="space-y-4">
              {staff.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.role}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.65,
                      ease: "easeOut",
                    }}
                    className="rounded-[26px] border border-[#07151C]/10 bg-[#F4F1EA] p-5 text-right transition duration-300 hover:bg-white"
                  >
                    <div className="flex items-center justify-between gap-5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#650812] text-white">
                        <Icon size={21} strokeWidth={1.5} />
                      </span>

                      <div>
                        <h4 className="text-xl font-semibold text-[#07151C]">
                          {item.role}
                        </h4>
                        <p className="mt-1 text-sm text-[#07151C]/58">
                          {item.shift}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-white p-4">
                        <p className="text-sm font-bold text-[#650812]">
                          العدد
                        </p>
                        <p className="mt-1 text-2xl font-semibold text-[#07151C]">
                          {item.count}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white p-4">
                        <p className="text-sm font-bold text-[#650812]">
                          الكلفة
                        </p>
                        <p className="mt-1 text-2xl font-semibold text-[#07151C]">
                          ${item.monthly.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="rounded-[38px] border border-[#07151C]/10 bg-white p-6 shadow-[0_30px_100px_rgba(7,21,28,0.13)]"
          >
            <div className="mb-7 text-right">
              <p className="text-sm font-bold text-[#650812]">مصاريف التشغيل</p>
              <h3 className="mt-2 text-3xl font-semibold text-[#07151C]">
                النفقات الشهرية بعد تعديل الرواتب
              </h3>
            </div>

            <div className="space-y-4">
              {operatingItems.map((item, index) => {
                const Icon = item.icon;
                const percentage = (item.value / totalOperating) * 100;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.65,
                      ease: "easeOut",
                    }}
                    className={`rounded-[26px] border p-5 text-right ${
                      item.highlight
                        ? "border-[#650812]/24 bg-[#650812] text-white"
                        : "border-[#07151C]/10 bg-[#F4F1EA] text-[#07151C]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-5">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${
                          item.highlight
                            ? "bg-white/12 text-white"
                            : "bg-[#650812] text-white"
                        }`}
                      >
                        <Icon size={21} strokeWidth={1.5} />
                      </span>

                      <div>
                        <h4
                          className={`text-xl font-semibold ${
                            item.highlight ? "text-white" : "text-[#07151C]"
                          }`}
                        >
                          {item.title}
                        </h4>
                        <p
                          className={`mt-1 text-sm ${
                            item.highlight ? "text-white/62" : "text-[#07151C]/58"
                          }`}
                        >
                          {item.note}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-end justify-between gap-5">
                      <p
                        className={`text-3xl font-semibold ${
                          item.highlight ? "text-white" : "text-[#07151C]"
                        }`}
                      >
                        ${item.value.toLocaleString()}
                      </p>

                      <p
                        className={`text-sm font-bold ${
                          item.highlight ? "text-[#D8C4B2]" : "text-[#650812]"
                        }`}
                      >
                        {percentage.toFixed(1)}%
                      </p>
                    </div>

                    <div
                      className={`mt-4 h-2.5 overflow-hidden rounded-full ${
                        item.highlight ? "bg-white/14" : "bg-[#07151C]/10"
                      }`}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percentage}%` }}
                        viewport={{ once: true }}
                        transition={{
                          delay: 0.2 + index * 0.08,
                          duration: 1.1,
                          ease: "easeOut",
                        }}
                        className={`h-full rounded-full ${
                          item.highlight ? "bg-[#D8C4B2]" : "bg-[#650812]"
                        }`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 rounded-[28px] border border-[#650812]/24 bg-[#650812] p-6 text-right text-white">
              <p className="text-sm font-bold text-[#D8C4B2]">
                الإجمالي السنوي التشغيلي
              </p>
              <p className="mt-2 text-4xl font-semibold text-white">
                ${annualOperating.toLocaleString()}
              </p>
              <p className="mt-3 text-sm leading-8 text-white/66">
               يعكس هذا الرقم نموذج تشغيل يعتمد على توزيع وظيفي واضح ونظام شفتات يضمن استمرارية الخدمة على مدار اليوم، مع ضبط النفقات التشغيلية ضمن مستوى مناسب لحجم المشروع وطبيعته الفندقية.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}