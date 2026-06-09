"use client";

import { motion } from "framer-motion";
import { BedDouble, DoorOpen, Lamp, Bath, Sparkles } from "lucide-react";

const roomFeatures = [
  {
    title: "غرف مفردة",
    count: "10",
    text: "مناسبة للزائر الفردي، رجال الأعمال، أو الضيوف الباحثين عن إقامة قصيرة داخل موقع تراثي هادئ.",
    icon: DoorOpen,
  },
  {
    title: "غرف مزدوجة",
    count: "15",
    text: "الخيار التشغيلي الأهم في الفندق، لأنها تخدم الأزواج والسياح والزوار القادمين للإقامة المتوسطة.",
    icon: BedDouble,
  },
  {
    title: "أجنحة بغدادية صغيرة",
    count: "5",
    text: "غرف أعلى قيمة، بتفاصيل تراثية وتجربة أكثر خصوصية، مناسبة للضيوف الباحثين عن إقامة مميزة.",
    icon: Lamp,
  },
];

export default function RoomsDescriptionSection() {
  return (
    <section
      id="rooms"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#0D181E] px-5 py-24 text-[#EFF8C2] sm:px-8 lg:px-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#6D2F1D66,transparent_34%),radial-gradient(circle_at_bottom_left,#20382E,transparent_36%)]" />
      <div className="absolute inset-0 opacity-[0.09] bg-[linear-gradient(135deg,#EFF8C2_1px,transparent_1px)] [background-size:38px_38px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="text-right"
          >
            <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#EFF8C2]/15 bg-[#061014]/55 px-5 py-2 text-xs tracking-[0.22em] text-[#CDB08A] backdrop-blur-xl">
              <BedDouble size={15} />
              وصف الغرف
            </span>

            <h2 className="font-serif text-4xl leading-[1.25] text-[#EFF8C2] sm:text-5xl lg:text-7xl">
              غرف تراثية
              <span className="block text-[#CDB08A]">بقيمة تشغيلية واضحة</span>
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-10 text-[#F8F2E5]/78">
              لا تُعامل الغرف هنا كمساحات نوم فقط، بل كجزء من تجربة بيت
              التحفيات. التصميم يجب أن يعكس الحوش البغدادي، الخشب، السجاد،
              الإضاءة الدافئة، والتفاصيل التي تجعل الضيف يشعر أنه داخل
              ذاكرة بغداد وليس داخل فندق تقليدي.
            </p>

            <p className="mt-5 max-w-3xl text-lg leading-10 text-[#F8F2E5]/68">
              التوزيع المقترح يحافظ على توازن ذكي بين الغرف الاقتصادية
              والغرف الأعلى سعراً، حتى لا يعتمد المشروع على نوع واحد من
              الزبائن أو موسم واحد فقط.
            </p>

            <div className="mt-10 grid max-w-3xl grid-cols-3 gap-3">
              <div className="rounded-[26px] border border-[#EFF8C2]/12 bg-[#061014]/50 p-5 text-right backdrop-blur-xl">
                <p className="text-3xl font-semibold text-[#EFF8C2]">30</p>
                <p className="mt-1 text-sm text-[#CDB08A]">غرفة إجمالية</p>
              </div>

              <div className="rounded-[26px] border border-[#EFF8C2]/12 bg-[#061014]/50 p-5 text-right backdrop-blur-xl">
                <p className="text-3xl font-semibold text-[#EFF8C2]">3</p>
                <p className="mt-1 text-sm text-[#CDB08A]">أنواع إقامة</p>
              </div>

              <div className="rounded-[26px] border border-[#EFF8C2]/12 bg-[#061014]/50 p-5 text-right backdrop-blur-xl">
                <p className="text-3xl font-semibold text-[#EFF8C2]">4</p>
                <p className="mt-1 text-sm text-[#CDB08A]">طوابق غرف</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="relative"
          >
            <div className="rounded-[44px] border border-[#EFF8C2]/14 bg-[#061014]/50 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.42)] backdrop-blur-2xl">
              <div className="relative min-h-[560px] overflow-hidden rounded-[34px]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/images/room.jpg')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061014] via-[#061014]/55 to-transparent" />

                <div className="absolute bottom-0 right-0 p-8 text-right">
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#6D2F1D]/80 text-[#EFF8C2]">
                    <Bath size={22} strokeWidth={1.5} />
                  </span>

                  <h3 className="font-serif text-4xl leading-tight text-[#EFF8C2]">
                    إقامة داخل
                    <span className="block text-[#CDB08A]">مزاج بغدادي</span>
                  </h3>

                  <p className="mt-5 max-w-md text-sm leading-8 text-[#F8F2E5]/74">
                    الغرفة ليست منتجاً منفصلاً، بل امتداد للتجربة: بيت،
                    متحف، فندق، ومكان يحمل حكاية.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {roomFeatures.map((room, index) => {
            const Icon = room.icon;

            return (
              <motion.div
                key={room.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className="group rounded-[34px] border border-[#EFF8C2]/12 bg-[#061014]/52 p-7 text-right shadow-[0_22px_80px_rgba(0,0,0,0.3)] backdrop-blur-2xl transition duration-300 hover:border-[#CDB08A]/45 hover:bg-[#11231B]/70"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-5xl font-semibold text-[#EFF8C2]/18">
                    {room.count}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6D2F1D]/80 text-[#EFF8C2] transition duration-300 group-hover:scale-110">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-[#EFF8C2]">
                  {room.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#F8F2E5]/68">
                  {room.text}
                </p>

                <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-[#EFF8C2]/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(Number(room.count) / 30) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + index * 0.12, duration: 1 }}
                    className="h-full rounded-full bg-[#CDB08A]"
                  />
                </div>

                <p className="mt-3 text-xs text-[#CDB08A]">
                  من إجمالي 30 غرفة
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute left-12 top-24 hidden h-28 w-28 rounded-full border border-[#EFF8C2]/10 lg:block"
      >
        <Sparkles className="absolute left-1/2 top-[-9px] -translate-x-1/2 text-[#CDB08A]" size={18} />
      </motion.div>
    </section>
  );
}