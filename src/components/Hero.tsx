"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const GlitterCanvas = dynamic(() => import("./GlitterCanvas"), { ssr: false });

// Floating decorative nail art elements
const FLOATERS = [
  { emoji: "💅", x: 8,  y: 72, dur: 4.2, delay: 0 },
  { emoji: "✨", x: 88, y: 22, dur: 3.8, delay: 0.8 },
  { emoji: "🌸", x: 14, y: 38, dur: 5.0, delay: 1.5 },
  { emoji: "💎", x: 84, y: 60, dur: 4.6, delay: 0.4 },
  { emoji: "✦",  x: 22, y: 82, dur: 3.4, delay: 1.2 },
  { emoji: "🌺", x: 78, y: 36, dur: 4.8, delay: 2.1 },
];

export default function Hero() {
  const { t } = useI18n();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToBooking = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-banner.jpg"
          alt="Coco Nails — beautiful nail art"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />

        {/* Strong layered overlays — critical for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-cream/88 via-cream/68 to-cream/92" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/78 via-transparent to-cream/78" />

        {/* Central radial spotlight that makes the text area luminous */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 90% 72% at 50% 46%, rgba(253,246,240,0.88) 0%, rgba(253,246,240,0.40) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Animated morphing blobs — 3D depth decorations ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div
          className="morph-blob absolute opacity-[0.18]"
          style={{
            width: "min(440px, 70vw)",
            height: "min(440px, 70vw)",
            background:
              "radial-gradient(circle, #E8B4B8 0%, #C8956C 50%, transparent 70%)",
            top: "8%",
            left: "3%",
            "--morph-duration": "11s",
          } as React.CSSProperties}
        />
        <div
          className="morph-blob absolute opacity-[0.14]"
          style={{
            width: "min(360px, 60vw)",
            height: "min(360px, 60vw)",
            background:
              "radial-gradient(circle, #D4AF37 0%, #E8B4B8 50%, transparent 70%)",
            bottom: "12%",
            right: "5%",
            "--morph-duration": "14s",
            animationDelay: "2s",
          } as React.CSSProperties}
        />
        <div
          className="morph-blob absolute opacity-[0.10]"
          style={{
            width: "min(280px, 50vw)",
            height: "min(280px, 50vw)",
            background:
              "radial-gradient(circle, #C8956C 0%, #D4AF37 50%, transparent 70%)",
            top: "55%",
            left: "60%",
            "--morph-duration": "9s",
            animationDelay: "4s",
          } as React.CSSProperties}
        />
      </div>

      {/* ── Glitter canvas ── */}
      {mounted && (
        <div className="absolute inset-0 z-10">
          <GlitterCanvas />
        </div>
      )}

      {/* ── Decorative sparkle dots ── */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="sparkle-dot absolute w-1.5 h-1.5 rounded-full bg-gold/60"
            style={{
              left: `${8 + i * 7}%`,
              top: `${12 + (i % 5) * 18}%`,
              "--duration": `${2.4 + (i % 3) * 0.9}s`,
              "--delay": `${(i * 0.28) % 2.2}s`,
            } as React.CSSProperties}
          />
        ))}

        {/* Floating nail-themed icons — hidden on very small screens */}
        {FLOATERS.map((f, i) => (
          <div
            key={`f-${i}`}
            className="float-emoji absolute text-xl select-none pointer-events-none hidden sm:block"
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              "--duration": `${f.dur}s`,
              "--delay": `${f.delay}s`,
            } as React.CSSProperties}
          >
            {f.emoji}
          </div>
        ))}
      </div>

      {/* ── Hero content ── */}
      <div className="relative z-20 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20 sm:pt-0">

        {/* Soft luminous halo behind the entire text block */}
        <div
          className="absolute inset-0 -z-10 rounded-[60px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 100% 90% at 50% 50%, rgba(255,252,248,0.60) 0%, transparent 100%)",
            filter: "blur(24px)",
          }}
        />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-5 sm:mb-6 flex justify-center"
        >
          <Image
            src="/images/logo.jpg"
            alt="Coco Lash & Nail Beauty Club"
            width={220}
            height={100}
            className="h-20 sm:h-26 md:h-32 w-auto drop-shadow-xl"
            priority
          />
        </motion.div>

        {/* Tagline — "Beauty is Our Passion" */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-4"
        >
          {/* Extra cream glow halo specifically behind the tagline */}
          <div
            className="absolute inset-x-0 -inset-y-3 -z-10 rounded-2xl pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 95% 160% at 50% 50%, rgba(253,246,240,0.72) 0%, transparent 100%)",
              filter: "blur(16px)",
            }}
          />
          <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light text-darktext leading-tight">
            <span className="shimmer-text font-semibold">{t("hero_tagline")}</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-warmgray text-sm sm:text-base md:text-lg lg:text-xl mb-8 sm:mb-10 max-w-xl sm:max-w-2xl mx-auto leading-relaxed px-2"
        >
          {t("hero_sub")}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
        >
          <button
            onClick={scrollToBooking}
            className="group flex items-center justify-center gap-2 bg-rosegold hover:bg-rosegold-dark text-white font-semibold text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-rose-lg hover:shadow-rose transition-all duration-300 hover:scale-105 btn-pulse w-full sm:w-auto max-w-[280px]"
          >
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            {t("hero_cta")}
          </button>
          <button
            onClick={scrollToServices}
            className="flex items-center justify-center gap-2 bg-white/75 backdrop-blur-sm hover:bg-white text-rosegold border border-rosegold/30 font-semibold text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-rose w-full sm:w-auto max-w-[280px]"
          >
            {t("hero_explore")}
          </button>
        </motion.div>

        {/* 3 Locations badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-6 sm:mt-8 flex items-center justify-center gap-2"
        >
          <div className="h-px w-6 sm:w-8 bg-rosegold/40" />
          <span className="text-warmgray text-xs sm:text-sm font-sans">
            3 locations in Chiang Mai · Thailand
          </span>
          <div className="h-px w-6 sm:w-8 bg-rosegold/40" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        onClick={scrollToServices}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-warmgray hover:text-rosegold transition-colors"
      >
        <span className="text-xs font-sans tracking-widest uppercase opacity-60 hidden sm:block">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.button>
    </section>
  );
}
