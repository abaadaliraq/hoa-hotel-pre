"use client";

import { motion } from "framer-motion";
import {
  ArrowUpLeft,
  Coffee,
  Globe,
  Landmark,
  Menu,
  ShoppingBag,
  Sparkles,
  Video,
} from "lucide-react";

const links = [
  {
    title: "الموقع الإلكتروني",
    text: "تعريف بالبيت، تاريخه، رؤيته، وصور من المكان.",
    href: "https://www.houseof-antiques.com/",
    icon: Globe,
  },
  {
    title: "متجر بيت التحفيات",
    text: "واجهة رقمية لعرض القطع والتحف والمقتنيات.",
    href: "https://www.houseofantiques.store/",
    icon: ShoppingBag,
  },
  {
    title: "الجولة الافتراضية",
    text: "تجربة رقمية تسمح للزائر باستكشاف البيت قبل الوصول.",
    href: "https://my.matterport.com/show/?m=rUWyUPkBTgF",
    icon: Video,
  },
  {
    title: "منيو الطعام",
    text: "قائمة الطعام والمشروبات الخاصة بالكافتيريا.",
    href: "https://hoa-menu.vercel.app/",
    icon: Menu,
  },
];

const features = [
  {
    title: "رسبشن بطابع تراثي",
    text: "بدل استقبال تقليدي، يدخل الضيف إلى بيت بغدادي حقيقي يحمل ذاكرة المكان.",
    icon: Landmark,
  },
  {
    title: "كافتيريا داخل البيت",
    text: "المقهى يصبح جزءاً من التجربة، وليس خدمة جانبية منفصلة عن هوية المشروع.",
    icon: Coffee,
  },
  {
    title: "قيمة تسويقية جاهزة",
    text: "وجود موقع، متجر، منيو وجولة افتراضية يعطي الفندق حضوراً رقمياً قبل الافتتاح.",
    icon: Sparkles,
  },
];

export default function HouseOfAntiquesSection() {
  return (
    <section
      id="house-of-antiques"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#07151C] px-5 py-24 text-white sm:px-8 lg:px-24 lg:pl-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081266,transparent_34%),radial-gradient(circle_at_bottom_left,#F4F1EA16,transparent_36%)]" />
      <div className="absolute inset-0 opacity-[0.055] bg-[linear-gradient(90deg,#F4F1EA_1px,transparent_1px),linear-gradient(180deg,#F4F1EA_1px,transparent_1px)] [background-size:84px_84px]" />
      <div className="absolute left-0 top-0 h-full w-5 bg-[#650812]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
        className="absolute left-16 top-20 hidden h-44 w-44 rounded-full border border-white/8 lg:block"
      />

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 right-20 hidden h-56 w-56 rounded-full border border-[#650812]/30 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="text-right"
          >
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-5 py-2 text-xs tracking-[0.22em] text-[#D8C4B2] backdrop-blur-xl">
              <Landmark size={15} />
              بيت التحفيات داخل تجربة الفندق
            </span>

            <h2 className="font-serif text-4xl leading-[1.25] text-white sm:text-5xl lg:text-7xl">
              الرسبشن والكافتيريا
              <span className="block text-[#D8C4B2]">
                داخل بيت تراثي حقيقي
              </span>
            </h2>

            <p className="mt-7 max-w-3xl text-lg leading-10 text-white/76">
              في هذا المشروع لا يكون بيت التحفيات مجرد مبنى مجاور، بل يصبح
              بوابة الفندق الأولى: استقبال، كافتيريا، ومساحة تعريفية تمنح
              الضيف إحساساً فورياً بتاريخ بغداد وذاكرتها.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-9 text-white/62">
              هذه الإضافة تعطي الفندق قيمة لا يستطيع الفندق التقليدي تقديمها:
              ضيافة مرتبطة ببيت بغدادي قائم، له حضور تراثي ورقمي، ويحوّل
              لحظة الوصول من إجراء فندقي عادي إلى تجربة ثقافية قابلة للتسويق.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.045] p-7 text-right backdrop-blur-xl shadow-[0_30px_100px_rgba(0,0,0,0.24)]"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-[#650812]" />

            <p className="text-sm font-bold text-[#D8C4B2]">
              القيمة المضافة للفندق
            </p>

           <h3 className="mt-4 font-serif text-4xl font-bold leading-tight text-white">
  نقطة استقبال
  <span className="block text-[#D8C4B2]">بقيمة تراثية وتشغيلية</span>
</h3>

            <p className="mt-5 text-sm leading-8 text-white/64">
              اعتماد بيت التحفيات كرسبشن وكافتيريا يقلل الحاجة إلى بناء تجربة
              استقبال منفصلة، وفي نفس الوقت يرفع قيمة المشروع أمام الضيف
              والمستثمر لأنه يربط الإقامة بمكان تراثي موجود فعلاً.
            </p>
          </motion.div>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-6 text-right backdrop-blur-xl transition duration-300 hover:border-[#D8C4B2]/35 hover:bg-white/[0.07]"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#650812] text-white shadow-[0_18px_50px_rgba(101,8,18,0.32)]">
                  <Icon size={20} strokeWidth={1.7} />
                </span>

                <h3 className="text-xl font-bold text-white">{item.title}</h3>

                <p className="mt-3 text-sm leading-8 text-white/62">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="overflow-hidden rounded-[40px] border border-white/10 bg-[#F4F1EA] p-6 text-[#07151C] shadow-[0_30px_100px_rgba(0,0,0,0.22)]"
        >
          <div className="mb-6 flex flex-col gap-3 text-right md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold text-[#650812]">
                الروابط الرقمية لبيت التحفيات
              </p>

              <h3 className="mt-2 font-serif text-3xl font-bold text-[#07151C] lg:text-4xl">
                حضور رقمي جاهز يدعم إطلاق الفندق
              </h3>
            </div>

            <p className="max-w-xl text-sm leading-7 text-[#07151C]/58">
              هذه الروابط تساعد المستثمر على رؤية أن المشروع لا يبدأ من الصفر،
              بل يستند إلى بيت له واجهات رقمية وتجربة قابلة للعرض.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {links.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.65,
                    ease: "easeOut",
                  }}
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.25 },
                  }}
                  className="group rounded-[30px] border border-[#07151C]/10 bg-white p-5 text-right shadow-[0_18px_60px_rgba(7,21,28,0.08)] transition duration-300 hover:border-[#650812]/30"
                >
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#650812] text-white">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>

                    <ArrowUpLeft
                      size={18}
                      className="text-[#650812] transition duration-300 group-hover:-translate-x-1 group-hover:translate-y-1"
                    />
                  </div>

                  <h4 className="text-lg font-bold text-[#07151C]">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#07151C]/58">
                    {item.text}
                  </p>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}