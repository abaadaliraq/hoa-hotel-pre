"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  BedDouble,
  CalendarDays,
  Hotel,
  Percent,
  ReceiptText,
  TrendingUp,
  Wallet,
} from "lucide-react";

const roomsRevenue = [
  {
    type: "غرفة مفردة",
    rooms: 10,
    price: 60,
    days: 30,
    monthly: 18000,
    note: "دخل مستقر من الزوار الفرديين ورجال الأعمال",
    icon: Hotel,
    bar: 24,
  },
  {
    type: "غرفة مزدوجة",
    rooms: 15,
    price: 90,
    days: 30,
    monthly: 40500,
    note: "أقوى مصدر إيراد بسبب عدد الغرف وسعر الليلة",
    icon: BedDouble,
    bar: 53,
  },
  {
    type: "جناح بغدادي صغير",
    rooms: 5,
    price: 120,
    days: 30,
    monthly: 18000,
    note: "قيمة أعلى للضيوف الباحثين عن تجربة تراثية خاصة",
    icon: BadgeDollarSign,
    bar: 24,
  },
];

const fullMonthlyRevenue = roomsRevenue.reduce(
  (sum, item) => sum + item.monthly,
  0
);
const occupancyRate = 0.8;
const expectedMonthlyRevenue = fullMonthlyRevenue * occupancyRate;
const monthlyOperatingExpenses = 7700;
const expectedNetMonthlyProfit =
  expectedMonthlyRevenue - monthlyOperatingExpenses;
const annualNetProfit = expectedNetMonthlyProfit * 12;

export default function MonthlyRevenueSection() {
  return (
    <section
      id="monthly-revenue"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#F4F1EA] px-5 py-24 text-[#07151C] sm:px-8 lg:px-24 lg:pl-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081222,transparent_34%),radial-gradient(circle_at_bottom_left,#07151C14,transparent_38%)]" />
      <div className="absolute inset-0 opacity-[0.045] bg-[linear-gradient(90deg,#07151C_1px,transparent_1px),linear-gradient(180deg,#07151C_1px,transparent_1px)] [background-size:82px_82px]" />
      <div className="absolute left-0 top-0 h-full w-5 bg-[#650812]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end"
        >
          <div className="text-right">
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#650812]/18 bg-white px-5 py-2 text-xs tracking-[0.22em] text-[#650812] shadow-[0_14px_40px_rgba(7,21,28,0.06)]">
              <ReceiptText size={15} />
              الإيرادات الشهرية
            </span>

            <h2 className="font-serif text-4xl leading-[1.25] text-[#07151C] sm:text-5xl lg:text-7xl">
              دخل شهري
              <span className="block text-[#650812]">
                مبني على تسعير واقعي
              </span>
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-10 text-[#07151C]/72">
              بعد رفع الحد الأدنى للأسعار، يصبح المشروع أقوى مالياً من
              الدراسة الأولية. الحساب أدناه يعتمد على 30 يوم تشغيل، ثم يطبّق
              نسبة إشغال 80% للوصول إلى رقم أكثر تحفظاً وقابل للدفاع أمام
              المستثمر.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="border border-[#07151C]/10 bg-white p-6 text-right shadow-[0_18px_60px_rgba(7,21,28,0.08)]"
            >
              <p className="text-sm font-bold text-[#650812]">
                الإيراد عند إشغال كامل
              </p>
              <p className="mt-2 text-4xl font-semibold text-[#07151C]">
                ${fullMonthlyRevenue.toLocaleString()}
              </p>
              <p className="mt-2 text-sm text-[#07151C]/52">شهرياً</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.18, duration: 0.7 }}
              className="border border-[#650812]/22 bg-[#650812] p-6 text-right shadow-[0_18px_60px_rgba(101,8,18,0.18)]"
            >
              <p className="text-sm font-bold text-[#D8C4B2]">
                الإيراد المتوقع عند 80%
              </p>
              <p className="mt-2 text-4xl font-semibold text-white">
                ${expectedMonthlyRevenue.toLocaleString()}
              </p>
              <p className="mt-2 text-sm text-white/62">شهرياً</p>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="overflow-hidden border border-[#07151C]/10 bg-white shadow-[0_30px_100px_rgba(7,21,28,0.13)]"
          >
            <div className="grid grid-cols-[1.2fr_0.75fr_0.75fr_1fr] border-b border-[#07151C]/10 bg-[#07151C] px-6 py-5 text-right text-sm text-[#D8C4B2] max-lg:hidden">
              <span>نوع الغرفة</span>
              <span>العدد</span>
              <span>سعر الليلة</span>
              <span>الدخل الشهري</span>
            </div>

            <div className="divide-y divide-[#07151C]/10">
              {roomsRevenue.map((room, index) => {
                const Icon = room.icon;

                return (
                  <motion.div
                    key={room.type}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      delay: index * 0.12,
                      duration: 0.7,
                      ease: "easeOut",
                    }}
                    className="grid gap-5 px-6 py-7 text-right transition duration-300 hover:bg-[#F4F1EA] lg:grid-cols-[1.2fr_0.75fr_0.75fr_1fr] lg:items-center"
                  >
                    <div className="flex items-start justify-between gap-5 lg:block">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#650812] text-white lg:mb-4">
                        <Icon size={21} strokeWidth={1.5} />
                      </span>

                      <div>
                        <h3 className="text-2xl font-semibold text-[#07151C]">
                          {room.type}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-[#07151C]/56">
                          {room.note}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#650812] lg:hidden">
                        عدد الغرف
                      </p>
                      <p className="text-2xl font-semibold text-[#07151C]">
                        {room.rooms}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#650812] lg:hidden">
                        سعر الليلة
                      </p>
                      <p className="text-2xl font-semibold text-[#07151C]">
                        ${room.price}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#650812] lg:hidden">
                        الدخل الشهري
                      </p>
                      <p className="text-2xl font-semibold text-[#07151C]">
                        ${room.monthly.toLocaleString()}
                      </p>
                      <p className="mt-1 text-xs text-[#07151C]/48">
                        {room.rooms} × ${room.price} × {room.days} يوم
                      </p>

                      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#07151C]/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${room.bar}%` }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.25 + index * 0.1,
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="space-y-5"
          >
            <div className="border border-[#07151C]/10 bg-white p-7 text-right shadow-[0_30px_100px_rgba(7,21,28,0.1)]">
              <div className="mb-6 flex items-center justify-between gap-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#650812] text-white">
                  <Percent size={22} strokeWidth={1.5} />
                </span>

                <div>
                  <p className="text-sm font-bold text-[#650812]">
                    سيناريو محافظ
                  </p>
                  <h3 className="text-2xl font-semibold text-[#07151C]">
                    احتساب إشغال 80%
                  </h3>
                </div>
              </div>

              <div className="border border-[#07151C]/10 bg-[#F4F1EA] p-5">
                <p className="text-sm text-[#07151C]/58">المعادلة</p>
                <p className="mt-3 text-2xl font-semibold leading-relaxed text-[#07151C]">
                  ${fullMonthlyRevenue.toLocaleString()} × 80% = $
                  {expectedMonthlyRevenue.toLocaleString()}
                </p>
              </div>

              <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#07151C]/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "80%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.3, ease: "easeOut" }}
                  className="h-full rounded-full bg-[#650812]"
                />
              </div>
            </div>

            <div className="border border-[#650812]/22 bg-[#650812] p-7 text-right text-white shadow-[0_30px_100px_rgba(101,8,18,0.2)]">
              <div className="mb-6 flex items-center justify-between gap-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white">
                  <Wallet size={22} strokeWidth={1.5} />
                </span>

                <div>
                  <p className="text-sm font-bold text-[#D8C4B2]">
                    بعد خصم التشغيل
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    صافي الربح الشهري المتوقع
                  </h3>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-[#07151C]/35 p-5">
                  <p className="text-sm text-[#D8C4B2]">إيراد متوقع</p>
                  <p className="mt-2 text-3xl font-semibold text-white">
                    ${expectedMonthlyRevenue.toLocaleString()}
                  </p>
                </div>

                <div className="bg-[#07151C]/35 p-5">
                  <p className="text-sm text-[#D8C4B2]">نفقات تشغيل</p>
                  <p className="mt-2 text-3xl font-semibold text-white">
                    ${monthlyOperatingExpenses.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="mt-5 bg-[#F4F1EA] p-6 text-[#07151C]">
                <p className="text-sm font-semibold opacity-70">
                  الصافي الشهري المتوقع
                </p>
                <p className="mt-2 text-5xl font-bold">
                  ${expectedNetMonthlyProfit.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="border border-[#07151C]/10 bg-white p-6 text-right shadow-[0_30px_100px_rgba(7,21,28,0.1)]">
              <div className="mb-4 flex justify-end">
                <TrendingUp className="text-[#650812]" size={26} />
              </div>

              <p className="text-sm font-bold text-[#650812]">
                قراءة سنوية سريعة
              </p>
              <h3 className="mt-2 text-3xl font-semibold text-[#07151C]">
                ${annualNetProfit.toLocaleString()}
              </h3>
              <p className="mt-3 text-sm leading-8 text-[#07151C]/62">
                صافي ربحي سنوي تقريبي إذا استمر متوسط الإشغال عند 80% مع نفس
                هيكل النفقات التشغيلية.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-8 border border-[#07151C]/10 bg-white p-6 text-right shadow-[0_20px_70px_rgba(7,21,28,0.08)]"
        >
          <div className="flex items-start justify-end gap-4">
            <div>
              <h3 className="text-xl font-semibold text-[#07151C]">
                ملاحظة مهمة حول التسعير
              </h3>
              <p className="mt-3 text-sm leading-8 text-[#07151C]/62">
                هذه الحسابات مبنية على الحد الأدنى للأسعار. في المواسم
                السياحية، الزيارات الرسمية، الفعاليات، والمؤتمرات يمكن رفع
                متوسط سعر الليلة، وبالتالي تحسين الإيراد الشهري والصافي.
              </p>
            </div>

            <CalendarDays className="mt-1 shrink-0 text-[#650812]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}