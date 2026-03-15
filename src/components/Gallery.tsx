"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { X, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "/images/hero-banner.jpg",
    alt: "Coco Nails — nail art collection",
    // Desktop: wide featured tile (2 cols, 2 rows) | Mobile: full-width
    className: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/images/eyelash-promo.jpg",
    alt: "Eyelash extension — Classic lashes",
    // Desktop: tall portrait tile | Mobile: full-width
    className: "sm:col-span-1 sm:row-span-2",
  },
  {
    src: "/images/hero-banner.jpg",
    alt: "Gel nail art — French tips",
    className: "sm:col-span-1 sm:row-span-1",
  },
  {
    src: "/images/eyelash-promo.jpg",
    alt: "Eyelash lift & tint styling",
    className: "sm:col-span-1 sm:row-span-1",
  },
];

export default function Gallery() {
  const { t } = useI18n();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      className="py-20 md:py-28 bg-gradient-to-b from-cream to-[#FFF0E8] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blush/40 to-transparent" />

      {/* Decorative orbs */}
      <div className="absolute -top-10 left-1/4 w-64 h-64 bg-blush/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-rosegold/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-12 sm:mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-sans text-rosegold text-sm font-medium tracking-widest uppercase mb-3"
          >
            ✦ {t("gallery_sub")} ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-darktext"
          >
            {t("gallery_title")}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 mx-auto w-16 h-0.5 rounded-full"
            style={{ background: "linear-gradient(90deg, #C8956C, #E8B4B8)" }}
          />
        </div>

        {/* Gallery grid
            Mobile: 2 equal columns, equal-height tiles
            Desktop (sm+): 3 columns with spanning featured tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 auto-rows-[160px] sm:auto-rows-[220px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.93 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-xl sm:rounded-2xl group cursor-pointer ${img.className}`}
              onClick={() => setLightbox(img.src)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 50vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-rosegold/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/85 backdrop-blur-sm rounded-full p-2.5 sm:p-3 shadow-rose">
                  <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5 text-rosegold" />
                </div>
              </div>
              {/* Mobile: always-visible subtle gradient at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-rosegold/20 to-transparent sm:hidden" />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8 sm:mt-10"
        >
          <a
            href="https://www.instagram.com/coconails_thailand/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/70 hover:bg-white border border-blush/30 hover:border-rosegold/30 text-rosegold font-sans text-sm font-medium px-5 py-2.5 rounded-full shadow-glass transition-all duration-200 group"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            <span>@coconails_thailand</span>
            <span className="text-warmgray hidden sm:inline">— Follow us for more</span>
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.88 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.88 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative max-w-4xl max-h-[88vh] w-full rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox}
                alt="Gallery"
                width={1200}
                height={800}
                className="object-contain w-full h-full max-h-[88vh]"
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-black/30 backdrop-blur-sm rounded-full p-2 text-white hover:bg-black/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
