"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const GlitterCanvas = dynamic(() => import("./GlitterCanvas"), { ssr: false });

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
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-banner.jpg"
          alt="Coco Nails — beautiful nail art"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Warm cream overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-cream/60 via-cream/40 to-cream/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/50 via-transparent to-cream/50" />
      </div>

      {/* 3D Glitter particles */}
      {mounted && (
        <div className="absolute inset-0 z-10">
          <GlitterCanvas />
        </div>
      )}

      {/* Decorative sparkle dots */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="sparkle-dot absolute w-1.5 h-1.5 rounded-full bg-gold/60"
            style={{
              left: `${10 + i * 8}%`,
              top: `${15 + (i % 4) * 20}%`,
              "--duration": `${2.5 + (i % 3) * 0.8}s`,
              "--delay": `${(i * 0.3) % 2}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 flex justify-center"
        >
          <Image
            src="/images/logo.jpg"
            alt="Coco Lash & Nail Beauty Club"
            width={220}
            height={100}
            className="h-24 md:h-32 w-auto drop-shadow-lg"
            priority
          />
        </motion.div>

        {/* Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-light mb-4 text-darktext"
        >
          <span className="shimmer-text font-semibold">{t("hero_tagline")}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-warmgray text-base md:text-lg lg:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {t("hero_sub")}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={scrollToBooking}
            className="group flex items-center gap-2 bg-rosegold hover:bg-rosegold-dark text-white font-semibold text-base px-8 py-4 rounded-full shadow-rose-lg hover:shadow-rose transition-all duration-300 hover:scale-105 btn-pulse"
          >
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            {t("hero_cta")}
          </button>
          <button
            onClick={scrollToServices}
            className="flex items-center gap-2 bg-white/70 backdrop-blur-sm hover:bg-white text-rosegold border border-rosegold/30 font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-rose"
          >
            {t("hero_explore")}
          </button>
        </motion.div>

        {/* 3 Locations badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-8 flex items-center justify-center gap-2"
        >
          <div className="h-px w-8 bg-rosegold/40" />
          <span className="text-warmgray text-sm font-sans">
            3 locations in Chiang Mai · Thailand
          </span>
          <div className="h-px w-8 bg-rosegold/40" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-warmgray hover:text-rosegold transition-colors group"
      >
        <span className="text-xs font-sans tracking-widest uppercase opacity-60">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.button>
    </section>
  );
}
