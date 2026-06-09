"use client";

import { motion } from "framer-motion";
import { BadgeDollarSign, CalendarDays, TrendingUp } from "lucide-react";

const rooms = [
  {
    type: "غرفة مفردة",
    count: 10,
    price: 60,
    monthly: 18000,
    note: "للإقامة الفردية ورجال الأعمال",
  },
  {
    type: "غرفة مزدوجة",
    count: 15,
    price: 90,
    monthly: 40500,
    note: "الأقوى تشغيلياً بسبب العدد والطلب",
  },
  {
    type: "جناح بغدادي صغير",
    count: 5,
    price: 120,
    monthly: 18000,
    note: "تجربة أعلى قيمة للضيف المميز",
  },
];

const totalRooms = rooms.reduce((sum, item) => sum + item.count, 0);
const totalMonthly = rooms.reduce((sum, item) => sum + item.monthly, 0);
const expectedAt80 = totalMonthly * 0.8;

export default function PricingSection() {
  return (
    <section
      id="pricing"
      dir="rtl"
      className="
        relative overflow-hidden bg-[#F4F1EA] px-5 py-16 text-[#07151C]
        sm:px-8 lg:min-h-screen lg:px-24 lg:pl-36
      "
    >
      <div className="absolute right-0 top-0 h-full w-5 bg-[#650812]" />
      <div className="absolute left-0 top-0 h-[44%] w-[38%] bg-[#650812]/8" />
      <div className="absolute bottom-0 right-24 h-80 w-80 rounded-full bg-[#07151C]/8 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[0.75fr_1.25fr]">
        {/* Summary side */}
        <motion.div
          initial={{ opacity: 0, x: 42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative overflow-hidden bg-[#07151C] p-7 text-right text-white shadow-[0_28px_90px_rgba(7,21,28,0.24)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#65081266,transparent_40%)]" />
          <div className="absolute left-0 top-0 h-full w-2 bg-[#650812]" />

          <div className="relative z-10">
            <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#650812] text-white shadow-[0_18px_50px_rgba(101,8,18,0.36)]">
              <BadgeDollarSign size={25} strokeWidth={1.7} />
            </span>

            <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#D8C4B2]">
              Pricing Strategy
            </p>

            <h2 className="mt-5 font-serif text-4xl font-bold leading-[1.1] text-white lg:text-6xl">
              جدول أسعار
              <span className="block text-[#D8C4B2]">
                بحد أدنى قابل للنمو
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-white/68">
              الأسعار التالية تمثل الحد الأدنى المقترح للتشغيل، ويمكن رفعها
              حسب الموسم، المناسبات، الفعاليات، الإشغال، ونوع التجربة المقدمة
              داخل بيت التحفيات.
            </p>

            <div className="mt-8 grid grid-cols-3 border border-white/10 bg-white/[0.04]">
              <div className="border-l border-white/10 p-4">
                <p className="text-2xl font-bold text-[#D8C4B2]">
                  {totalRooms}
                </p>
                <p className="mt-1 text-[11px] font-bold text-white/48">
                  غرفة
                </p>
              </div>

              <div className="border-l border-white/10 p-4">
                <p className="text-2xl font-bold text-[#D8C4B2]">
                  ${totalMonthly.toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] font-bold text-white/48">
                  إشغال كامل
                </p>
              </div>

              <div className="p-4">
                <p className="text-2xl font-bold text-[#D8C4B2]">
                  ${expectedAt80.toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] font-bold text-white/48">
                  عند 80%
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pricing table card */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.82, ease: "easeOut" }}
          className="bg-white p-6 shadow-[0_28px_90px_rgba(7,21,28,0.13)] lg:p-8"
        >
          <div className="mb-6 flex items-end justify-between gap-6 border-b border-[#07151C]/10 pb-5">
            <div className="text-right">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#650812]">
                Room Pricing
              </p>
              <h3 className="mt-2 text-3xl font-black text-[#07151C]">
                التسعيرات المقترحة
              </h3>
            </div>

            <div className="hidden text-left lg:block">
              <p className="text-4xl font-black text-[#650812]">
                ${expectedAt80.toLocaleString()}
              </p>
              <p className="mt-1 text-xs font-bold text-[#07151C]/50">
                إيراد شهري متوقع عند إشغال 80%
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {rooms.map((room, index) => (
              <motion.div
                key={room.type}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.62,
                  ease: "easeOut",
                }}
                whileHover={{ x: -6, transition: { duration: 0.22 } }}
                className="
                  group grid gap-4 border border-[#07151C]/10 bg-[#F4F1EA]
                  p-5 text-right transition duration-300 hover:border-[#650812]/30
                  hover:bg-white lg:grid-cols-[1fr_0.45fr_0.45fr_0.65fr]
                  lg:items-center
                "
              >
                <div>
                  <div className="mb-2 flex items-center justify-end gap-3">
                    <span className="text-xs font-black tracking-[0.22em] text-[#650812]/45">
                      0{index + 1}
                    </span>
                    <h4 className="text-xl font-black text-[#07151C]">
                      {room.type}
                    </h4>
                  </div>
                  <p className="text-sm leading-7 text-[#07151C]/56">
                    {room.note}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#650812]">العدد</p>
                  <p className="mt-1 text-2xl font-black text-[#07151C]">
                    {room.count}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#650812]">
                    سعر الليلة
                  </p>
                  <p className="mt-1 text-2xl font-black text-[#07151C]">
                    ${room.price}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#650812]">
                    دخل شهري
                  </p>
                  <p className="mt-1 text-2xl font-black text-[#07151C]">
                    ${room.monthly.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="border border-[#07151C]/10 bg-[#07151C] p-5 text-right text-white"
            >
              <div className="mb-4 flex justify-end">
                <CalendarDays className="text-[#D8C4B2]" size={22} />
              </div>
              <h4 className="text-lg font-black">الأسعار موسمية</h4>
              <p className="mt-2 text-sm leading-7 text-white/62">
                يمكن رفع الأسعار في المواسم، المناسبات، المؤتمرات، والفعاليات.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.28, duration: 0.6 }}
              className="border border-[#650812]/20 bg-[#650812] p-5 text-right text-white"
            >
              <div className="mb-4 flex justify-end">
                <TrendingUp className="text-[#F4F1EA]" size={22} />
              </div>
              <h4 className="text-lg font-black">قابلية رفع متوسط السعر</h4>
              <p className="mt-2 text-sm leading-7 text-white/68">
                ربط الفندق ببيت التحفيات يسمح بتسعير أعلى من فندق عادي.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}