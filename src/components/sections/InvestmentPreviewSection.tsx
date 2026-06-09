"use client";

import { motion } from "framer-motion";
import {
  ArrowUpLeft,
  BadgeDollarSign,
  Building2,
  Calculator,
  Hammer,
} from "lucide-react";
import Link from "next/link";

const previewItems = [
  {
    label: "شراء الأرض",
    value: "$584,000",
    note: "365 م² × 1,600$ للمتر",
    icon: BadgeDollarSign,
  },
  {
    label: "الهدم والبناء",
    value: "$600,000",
    note: "هدم، إنشاء، خدمات، وتشطيب",
    icon: Hammer,
  },
  {
    label: "التأثيث والتجهيز",
    value: "$220,000+",
    note: "غرف، حمامات، مكيفات، إضاءة",
    icon: Building2,
  },
];

export default function InvestmentPreviewSection() {
  return (
    <section
      id="investment-preview"
      dir="rtl"
      className="relative overflow-hidden bg-[#F4F1EA] px-5 py-24 text-[#07151C] sm:px-8 lg:px-24 lg:pl-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081222,transparent_34%),radial-gradient(circle_at_bottom_left,#07151C14,transparent_38%)]" />
      <div className="absolute left-0 top-0 h-full w-5 bg-[#650812]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: 38 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-right"
          >
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#650812]/18 bg-white px-5 py-2 text-xs tracking-[0.22em] text-[#650812] shadow-[0_14px_40px_rgba(7,21,28,0.06)]">
              <Calculator size={15} />
              تفصيل مبلغ الاستثمار
            </span>

            <h2 className="font-serif text-4xl leading-[1.25] text-[#07151C] sm:text-5xl lg:text-7xl">
              أين يذهب
              <span className="block text-[#650812]">مبلغ الاستثمار؟</span>
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-10 text-[#07151C]/72">
              يعرض هذا القسم توزيع مبلغ الاستثمار على شراء الأرض، الهدم،
              البناء، التأثيث، تجهيز الغرف والحمامات، التراس، قاعة الاجتماعات،
              الهوية التشغيلية، وأجور التصميم والإشراف.
            </p>

            <Link
              href="/investment-breakdown"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#650812] px-7 py-4 text-sm font-bold text-white shadow-[0_18px_60px_rgba(101,8,18,0.24)] transition duration-300 hover:bg-[#3D050B]"
            >
              عرض الدراسة التفصيلية
              <ArrowUpLeft size={17} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -38 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rounded-[42px] border border-[#07151C]/10 bg-white p-7 text-right shadow-[0_30px_100px_rgba(7,21,28,0.13)]"
          >
            <p className="text-sm font-bold text-[#650812]">
              إجمالي الاستثمار التقديري
            </p>

            <p className="mt-3 font-serif text-6xl font-bold text-[#07151C] lg:text-8xl">
              $1.5M
            </p>

            <p className="mt-4 text-sm leading-8 text-[#07151C]/62">
              الرقم لا يمثل كلفة بناء فقط، بل يشمل شراء أصل عقاري، إنشاء فندق
              قابل للتشغيل، وتجهيز تجربة ضيافة متكاملة.
            </p>

            <div className="mt-7 grid gap-3">
              {previewItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.6,
                      ease: "easeOut",
                    }}
                    className="grid grid-cols-[1fr_auto] items-center gap-4 border border-[#07151C]/10 bg-[#F4F1EA] p-5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#650812]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-3xl font-bold text-[#07151C]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm text-[#07151C]/56">
                        {item.note}
                      </p>
                    </div>

                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#650812] text-white">
                      <Icon size={21} strokeWidth={1.6} />
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}