"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { reviews } from "@/lib/data";

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#FBBC04] fill-current" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: typeof reviews[0]; index: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: cy * -8, y: cx * 8 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      animate={{
        y: hovered ? -4 : [0, -6, 0],
      }}
      style={
        hovered
          ? {}
          : {
              animation: `float ${3 + index * 0.7}s ease-in-out ${index * 0.5}s infinite`,
            }
      }
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: hovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
        }}
        className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
          hovered ? "shadow-rose-lg border-rosegold/40" : "shadow-glass"
        }`}
      >
        {/* Review screenshot image */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-900">
          <Image
            src={review.image}
            alt={`Review by ${review.name}`}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {/* Elegant overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white/90 to-transparent" />
        </div>

        {/* Card body */}
        <div className="p-5">
          {/* Google badge + stars */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              {/* Google G icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="text-xs text-warmgray font-sans font-medium">Google Review</span>
            </div>
            <StarRating count={review.rating} />
          </div>

          {/* Reviewer name & badge */}
          <div className="mb-2">
            <p className="font-sans font-semibold text-darktext text-sm">{review.name}</p>
            <p className="font-sans text-xs text-warmgray">{review.badge} · {review.timeAgo}</p>
          </div>

          {/* Service tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {review.services.map((s) => (
              <span
                key={s}
                className="text-xs font-sans bg-blush/20 text-rosegold-dark px-2.5 py-0.5 rounded-full border border-blush/30"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Reviews() {
  const { t } = useI18n();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      id="reviews"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #FFF0E8 0%, #FDF6F0 50%, #FFF0F2 100%)" }}
    >
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-rosegold/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-blush/15 rounded-full blur-3xl pointer-events-none" />

      {/* Floating sparkles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute sparkle-dot w-1 h-1 rounded-full bg-gold/50"
          style={{
            left: `${5 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
            "--duration": `${2 + (i % 3) * 0.8}s`,
            "--delay": `${(i * 0.4) % 2}s`,
          } as React.CSSProperties}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-sans text-rosegold text-sm font-medium tracking-widest uppercase mb-3"
          >
            ✦ {t("reviews_sub")} ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-darktext"
          >
            {t("reviews_title")}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 mx-auto w-16 h-0.5 rounded-full"
            style={{ background: "linear-gradient(90deg, #C8956C, #E8B4B8)" }}
          />
          {/* Overall rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 inline-flex items-center gap-3 bg-white/70 backdrop-blur-sm border border-blush/30 rounded-full px-6 py-2.5 shadow-glass"
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-[#FBBC04] fill-current" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="font-sans text-sm text-warmgray font-medium">5.0 · Google Reviews</span>
          </motion.div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {reviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
