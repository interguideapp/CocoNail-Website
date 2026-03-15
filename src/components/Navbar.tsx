"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useI18n, Language } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { key: "nav_services" as const, href: "#services" },
  { key: "nav_gallery" as const, href: "#gallery" },
  { key: "nav_reviews" as const, href: "#reviews" },
  { key: "nav_locations" as const, href: "#locations" },
];

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "th", label: "ไทย" },
  { code: "zh", label: "中文" },
];

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/92 backdrop-blur-xl shadow-rose border-b border-blush/30"
            : "bg-gradient-to-b from-cream/60 to-transparent backdrop-blur-[2px]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex-shrink-0"
            >
              <Image
                src="/images/logo.jpg"
                alt="Coco Lash & Nail Beauty Club"
                width={120}
                height={48}
                className="h-10 md:h-12 w-auto object-contain"
                priority
              />
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => handleNavClick(link.href)}
                  className="text-darktext/80 hover:text-rosegold font-sans text-sm font-medium transition-colors duration-200 relative group"
                >
                  {t(link.key)}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-rosegold transition-all duration-300 group-hover:w-full rounded-full" />
                </button>
              ))}
            </div>

            {/* Right: language + CTA */}
            <div className="hidden md:flex items-center gap-4">
              {/* Language switcher */}
              <div className="flex items-center gap-1 bg-cream-100/80 rounded-full px-2 py-1 border border-blush/30">
                {languages.map((l, i) => (
                  <span key={l.code} className="flex items-center">
                    <button
                      onClick={() => setLang(l.code)}
                      className={`text-xs font-medium px-2 py-0.5 rounded-full transition-all duration-200 ${
                        lang === l.code
                          ? "bg-rosegold text-white"
                          : "text-warmgray hover:text-rosegold"
                      }`}
                    >
                      {l.label}
                    </button>
                    {i < languages.length - 1 && (
                      <span className="text-blush/60 text-xs">|</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Book Now CTA */}
              <button
                onClick={() => handleNavClick("#booking")}
                className="bg-rosegold hover:bg-rosegold-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 shadow-rose hover:shadow-rose-lg hover:scale-105 btn-pulse"
              >
                {t("nav_book")}
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-full hover:bg-blush/20 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 text-rosegold" />
              ) : (
                <Menu className="w-5 h-5 text-rosegold" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-white/95 backdrop-blur-xl border-b border-blush/30 shadow-glass md:hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => handleNavClick(link.href)}
                  className="block w-full text-left text-darktext hover:text-rosegold font-sans text-base font-medium py-2 border-b border-cream-200/80 transition-colors"
                >
                  {t(link.key)}
                </button>
              ))}

              {/* Language switcher mobile */}
              <div className="flex items-center gap-2 pt-2">
                <span className="text-warmgray text-sm">Language:</span>
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`text-sm font-medium px-3 py-1 rounded-full border transition-all ${
                      lang === l.code
                        ? "bg-rosegold text-white border-rosegold"
                        : "border-blush text-warmgray hover:border-rosegold hover:text-rosegold"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleNavClick("#booking")}
                className="w-full bg-rosegold text-white font-semibold py-3 rounded-full shadow-rose hover:bg-rosegold-dark transition-colors mt-2"
              >
                {t("nav_book")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
