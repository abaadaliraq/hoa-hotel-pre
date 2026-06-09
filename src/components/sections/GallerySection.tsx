"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const galleryImages = [
  {
    src: "/images/gallery/intro.jpg",
    title: "واجهة المشروع",
  },
  {
    src: "/images/gallery/gallery-1.jpg",
    title: "بيت التحفيات",
  },
  {
    src: "/images/gallery/gallery-3.jpg",
    title: "تفاصيل تراثية",
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    title: "تصور الفندق",
  },
  {
    src: "/images/gallery/gallery-5.jpg",
    title: "الغرف والضيافة",
  },
  {
    src: "/images/gallery/gallery-6.jpg",
    title: "المساحات الداخلية",
  },
  {
    src: "/images/gallery/gallery-7.jpg",
    title: "الهوية المعمارية",
  },
  {
    src: "/images/gallery/gallery-8.jpg",
    title: "مزاج بيت التحفيات",
  },
];

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeImage =
    activeIndex !== null ? galleryImages[activeIndex] : null;

  const closeLightbox = () => setActiveIndex(null);

  const nextImage = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % galleryImages.length);
  };

  const prevImage = () => {
    if (activeIndex === null) return;
    setActiveIndex(
      activeIndex === 0 ? galleryImages.length - 1 : activeIndex - 1
    );
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (activeIndex === null) return;

      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") prevImage();
      if (event.key === "ArrowLeft") nextImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  return (
    <section
      id="gallery"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#F4F1EA] px-5 py-24 text-[#07151C] sm:px-8 lg:px-24 lg:pl-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#65081222,transparent_34%),radial-gradient(circle_at_bottom_left,#07151C14,transparent_38%)]" />

      <div className="absolute inset-0 opacity-[0.045] bg-[linear-gradient(90deg,#07151C_1px,transparent_1px),linear-gradient(180deg,#07151C_1px,transparent_1px)] [background-size:86px_86px]" />

      <div className="absolute left-0 top-0 h-full w-5 bg-[#650812]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="mb-12 text-right"
        >
          <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#650812]/18 bg-white px-5 py-2 text-xs tracking-[0.22em] text-[#650812] shadow-[0_14px_40px_rgba(7,21,28,0.06)]">
            <ImageIcon size={15} />
            معرض الصور
          </span>

          <h2 className="font-serif text-4xl leading-[1.25] text-[#07151C] sm:text-5xl lg:text-7xl">
            صور مرجعية
            
          </h2>

          
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                delay: index * 0.06,
                duration: 0.65,
                ease: "easeOut",
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.25 },
              }}
              className="group relative aspect-square overflow-hidden rounded-[30px] border border-[#07151C]/10 bg-white shadow-[0_22px_80px_rgba(7,21,28,0.12)]"
              aria-label={`فتح صورة ${image.title}`}
            >
              <img
                src={image.src}
                alt={image.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#07151C]/88 via-[#07151C]/10 to-transparent opacity-76 transition duration-300 group-hover:opacity-95" />

              <motion.div
                className="absolute inset-x-0 top-0 h-1 bg-[#650812]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.18 + index * 0.05,
                  duration: 0.65,
                  ease: "easeOut",
                }}
                style={{ transformOrigin: "right" }}
              />

              <div className="absolute bottom-0 right-0 p-5 text-right">
                <p className="text-sm font-semibold text-white">
                  {image.title}
                </p>
              </div>

              <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/14 text-white opacity-0 backdrop-blur-xl transition duration-300 group-hover:opacity-100">
                <Maximize2 size={17} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#07151C]/92 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#07151C]/80 text-white backdrop-blur-xl transition hover:bg-[#650812]"
              aria-label="إغلاق الصورة"
            >
              <X size={22} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              className="absolute left-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#07151C]/80 text-white backdrop-blur-xl transition hover:bg-[#650812]"
              aria-label="الصورة التالية"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={prevImage}
              className="absolute right-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#07151C]/80 text-white backdrop-blur-xl transition hover:bg-[#650812]"
              aria-label="الصورة السابقة"
            >
              <ChevronRight size={24} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative w-full max-w-6xl"
            >
              <div className="overflow-hidden rounded-[34px] border border-white/14 bg-[#07151C] shadow-[0_40px_140px_rgba(0,0,0,0.65)]">
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="max-h-[78vh] w-full object-contain"
                />
              </div>

              <div className="mt-5 text-center">
                <p className="text-lg font-semibold text-white">
                  {activeImage.title}
                </p>
                <p className="mt-2 text-sm text-[#D8C4B2]">
                  {activeIndex + 1} / {galleryImages.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}