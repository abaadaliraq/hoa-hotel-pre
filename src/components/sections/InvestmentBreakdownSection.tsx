"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  Bath,
  BedDouble,
  BriefcaseBusiness,
  Building2,
  Calculator,
  Hammer,
  Hotel,
  Lightbulb,
  Printer,
  Sofa,
  Wrench,
} from "lucide-react";

const investmentItems = [
  {
    category: "شراء الأرض",
    title: "قيمة الأرض",
    detail: "365 م² × 1,600$ للمتر",
    amount: 584000,
    icon: BadgeDollarSign,
    highlight: true,
  },
  {
    category: "الهدم والتهيئة",
    title: "هدم المبنى الحالي وتهيئة الموقع",
    detail: "إزالة، تنظيف، نقل مخلفات، وتجهيز الموقع للبناء",
    amount: 60000,
    icon: Hammer,
  },
  {
    category: "البناء الأساسي",
    title: "الأعمال الإنشائية والمدنية",
    detail: "هيكل، طوابق، جدران، صبات، عزل، سلالم، وخدمات أساسية",
    amount: 420000,
    icon: Building2,
  },
  {
    category: "الخدمات الهندسية",
    title: "الكهرباء والميكانيك والصحيات",
    detail: "تمديدات كهرباء، ماء، صرف صحي، تهوية، أنظمة تشغيل وخدمات",
    amount: 75000,
    icon: Wrench,
  },
  {
    category: "الواجهة والتشطيب",
    title: "تشطيب خارجي وداخلي بطابع بغدادي",
    detail: "واجهة، شبابيك، أبواب، أرضيات، دهان، تفاصيل تراثية وإضاءة واجهة",
    amount: 45000,
    icon: Hotel,
  },
  {
    category: "تأثيث الغرف",
    title: "تأثيث 10 غرف مفردة",
    detail: "سرير، خزانة، مكتب، إضاءة جانبية، ستائر، ديكور أساسي",
    amount: 25000,
    icon: BedDouble,
  },
  {
    category: "تأثيث الغرف",
    title: "تأثيث 15 غرفة مزدوجة",
    detail: "أسرّة، خزائن، طاولات، إضاءة، ستائر، عناصر ضيافة وغرفة كاملة",
    amount: 52500,
    icon: BedDouble,
  },
  {
    category: "تأثيث الأجنحة",
    title: "تأثيث 5 أجنحة بغدادية",
    detail: "أثاث أعلى جودة، جلسة صغيرة، إضاءة خاصة، ديكور تراثي أكثر تفصيلاً",
    amount: 30000,
    icon: Sofa,
  },
  {
    category: "الحمامات",
    title: "تجهيز حمامات الغرف",
    detail: "سيراميك، مغاسل، خلاطات، مرايا، إنارة، إكسسوارات حمام لكل غرفة",
    amount: 30000,
    icon: Bath,
  },
  {
    category: "المكيفات والإضاءة",
    title: "مكيفات، إنارة، ومفاتيح تشغيل",
    detail: "مكيفات للغرف والمساحات، إنارة داخلية، سبوتات، إضاءة ممرات",
    amount: 45000,
    icon: Lightbulb,
  },
  {
    category: "الحمام البغدادي",
    title: "بناء وتجهيز الحمام البغدادي",
    detail: "بناء داخلي، عزل، بخار، حجر/رخام، تمديدات، مقاعد، وتجهيزات تشغيل",
    amount: 38000,
    icon: Bath,
  },
  {
    category: "التراس والاجتماعات",
    title: "قاعة اجتماعات وتراس",
    detail: "جلسات، طاولات، شاشة عرض، صوتيات بسيطة، تجهيز تراس واستضافة صغيرة",
    amount: 28000,
    icon: BriefcaseBusiness,
  },
  {
    category: "الهوية والمطبوعات",
    title: "بزنس كارد، مطبوعات، لافتات وهوية تشغيلية",
    detail: "بطاقات، منيو، فولدرات، لوحات إرشاد، قرطاسية، مواد تعريفية للضيوف",
    amount: 8500,
    icon: Printer,
  },
  {
    category: "التشغيل الأولي",
    title: "مناشف، مفارش، أدوات ضيافة ومواد Disposable",
    detail: "مناشف، شراشف، مخدات، نعال، أدوات حمام، أكياس، مواد ضيافة أولية",
    amount: 11500,
    icon: Sofa,
  },
  {
    category: "هندسة وإشراف",
    title: "أجور مهندسين، تصميم، إشراف، ومتابعة تنفيذ",
    detail: "مخططات، إشراف هندسي، متابعة تنفيذ، مراجعة مواد وتشطيبات",
    amount: 23000,
    icon: Calculator,
  },
  {
    category: "تراخيص وإدارية",
    title: "تراخيص، معاملات، واستشارات إدارية",
    detail: "إجراءات رسمية، معاملات بلدية، استشارات تشغيلية، موافقات، ومصاريف تأسيسية",
    amount: 20000,
    icon: BriefcaseBusiness,
  },
  {
    category: "احتياطي محدود",
    title: "احتياطي فروقات أسعار",
    detail: "هامش لتغطية فروقات أسعار أو تعديلات تنفيذية غير متوقعة",
    amount: 4500,
    icon: BadgeDollarSign,
  },
];

const totalInvestment = investmentItems.reduce(
  (sum, item) => sum + item.amount,
  0
);

const summaryCards = [
  {
    label: "شراء الأرض",
    value: 584000,
    note: "365 م² × 1,600$",
  },
  {
    label: "الهدم والبناء",
    value: 600000,
    note: "هدم + إنشاء + خدمات + تشطيب",
  },
  {
    label: "التأثيث والتجهيز",
    value: 182500,
    note: "غرف + حمامات + مكيفات + إضاءة",
  },
  {
    label: "التجربة والتشغيل",
    value: 133500,
    note: "حمام + تراس + مطبوعات + إشراف + تراخيص",
  },
];

export default function InvestmentBreakdownSection() {
  return (
    <section
      id="investment-breakdown"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#F4F1EA] px-5 py-24 text-[#07151C] sm:px-8 lg:px-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081222,transparent_34%),radial-gradient(circle_at_bottom_left,#07151C14,transparent_38%)]" />
      <div className="absolute left-0 top-0 h-full w-5 bg-[#650812]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div className="text-right">
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#650812]/18 bg-white px-5 py-2 text-xs tracking-[0.22em] text-[#650812] shadow-[0_14px_40px_rgba(7,21,28,0.06)]">
              <Calculator size={15} />
              دراسة تفصيلية لمبلغ الاستثمار
            </span>

            <h1 className="font-serif text-4xl leading-[1.25] text-[#07151C] sm:text-5xl lg:text-7xl">
              أين يذهب
              <span className="block text-[#650812]">مبلغ الاستثمار؟</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-10 text-[#07151C]/72">
              يوضح هذا القسم توزيع مبلغ الاستثمار على شراء الأرض، الهدم،
              البناء، التأثيث، تجهيز الغرف والحمامات، التراس، قاعة الاجتماعات،
              الهوية التشغيلية، أجور التصميم والإشراف، والتراخيص والمعاملات
              الرسمية.
            </p>
          </div>

          <div className="rounded-[38px] border border-[#650812]/22 bg-[#650812] p-7 text-right text-white shadow-[0_30px_100px_rgba(101,8,18,0.22)]">
            <p className="text-sm font-bold text-[#D8C4B2]">
              إجمالي الاستثمار التقديري
            </p>

            <p className="mt-4 font-serif text-6xl font-bold text-white lg:text-8xl">
              ${totalInvestment.toLocaleString()}
            </p>

            <p className="mt-5 text-sm leading-8 text-white/72">
              الرقم موزع على بنود واضحة حتى يكون القرار الاستثماري مبنياً على
              معرفة دقيقة بمسار الصرف، وليس على رقم إجمالي غير مفسّر.
            </p>
          </div>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((item) => (
            <div
              key={item.label}
              className="relative overflow-hidden rounded-[34px] border border-[#07151C]/10 bg-white p-6 text-right shadow-[0_24px_80px_rgba(7,21,28,0.10)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-[#650812]" />

              <p className="text-sm font-bold text-[#650812]">{item.label}</p>
              <p className="mt-3 text-4xl font-semibold text-[#07151C]">
                ${item.value.toLocaleString()}
              </p>
              <p className="mt-3 text-sm leading-7 text-[#07151C]/58">
                {item.note}
              </p>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="overflow-hidden rounded-[40px] border border-[#07151C]/10 bg-white shadow-[0_30px_100px_rgba(7,21,28,0.13)]"
        >
          <div className="grid grid-cols-[1fr_1.6fr_0.75fr] border-b border-[#07151C]/10 bg-[#07151C] px-6 py-5 text-right text-sm font-bold text-[#D8C4B2] max-lg:hidden">
            <span>البند</span>
            <span>التفصيل</span>
            <span>المبلغ</span>
          </div>

          <div className="divide-y divide-[#07151C]/10">
            {investmentItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={`${item.category}-${item.title}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    delay: Math.min(index * 0.035, 0.45),
                    duration: 0.55,
                    ease: "easeOut",
                  }}
                  className={`grid gap-5 px-6 py-5 text-right transition duration-300 lg:grid-cols-[1fr_1.6fr_0.75fr] lg:items-center ${
                    item.highlight
                      ? "bg-[#650812] text-white"
                      : "hover:bg-[#F4F1EA]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-5 lg:block">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full lg:mb-3 ${
                        item.highlight
                          ? "bg-white/12 text-white"
                          : "bg-[#650812] text-white"
                      }`}
                    >
                      <Icon size={19} strokeWidth={1.6} />
                    </span>

                    <div>
                      <p
                        className={`text-xs font-bold ${
                          item.highlight ? "text-[#D8C4B2]" : "text-[#650812]"
                        }`}
                      >
                        {item.category}
                      </p>

                      <h3
                        className={`mt-1 text-xl font-semibold ${
                          item.highlight ? "text-white" : "text-[#07151C]"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p
                    className={`text-sm leading-8 ${
                      item.highlight ? "text-white/70" : "text-[#07151C]/62"
                    }`}
                  >
                    {item.detail}
                  </p>

                  <div>
                    <p
                      className={`text-xs font-bold lg:hidden ${
                        item.highlight ? "text-[#D8C4B2]" : "text-[#650812]"
                      }`}
                    >
                      المبلغ
                    </p>

                    <p
                      className={`text-2xl font-bold ${
                        item.highlight ? "text-white" : "text-[#07151C]"
                      }`}
                    >
                      ${item.amount.toLocaleString()}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}