"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import { locations } from "@/lib/data";
import { MapPin } from "lucide-react";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-darktext text-white relative overflow-hidden">
      {/* Subtle rose gradient overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ background: "linear-gradient(135deg, #C8956C 0%, #E8B4B8 100%)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <div>
            <div className="bg-white/10 rounded-xl p-3 inline-block mb-4">
              <Image
                src="/images/logo.jpg"
                alt="Coco Lash & Nail Beauty Club"
                width={120}
                height={50}
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="font-sans text-sm text-white/60 leading-relaxed mb-4">
              {t("footer_by")}
            </p>
            <div className="flex items-center gap-1.5 text-white/50 text-sm font-sans">
              <MapPin className="w-4 h-4 text-rosegold flex-shrink-0" />
              <span>{t("footer_tagline")}</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4 text-rosegold">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: t("nav_services"), id: "#services" },
                { label: t("nav_gallery"), id: "#gallery" },
                { label: t("nav_reviews"), id: "#reviews" },
                { label: t("nav_locations"), id: "#locations" },
                { label: t("nav_book"), id: "#booking" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="font-sans text-sm text-white/60 hover:text-rosegold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations column */}
          <div>
            <h4 className="font-serif text-base font-semibold text-rosegold mb-4">Locations</h4>
            <ul className="space-y-4">
              {locations.map((loc) => (
                <li key={loc.id}>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                  >
                    <p className="font-sans text-sm font-medium text-white/80 group-hover:text-rosegold transition-colors">
                      {loc.nameEn}
                    </p>
                    <p className="font-sans text-xs text-white/40 mt-0.5">{loc.phone} · {loc.hoursEn}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-white/40">
            © {year} Coco Lash & Nail Beauty Club. {t("footer_rights")}
          </p>
          <div className="flex items-center gap-4">
            {/* Social icons */}
            <a
              href="https://www.instagram.com/coconails_thailand/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-rosegold transition-colors flex items-center justify-center"
            >
              <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/p/Coco-Lash-Nail-Beauty-Club-61555460001420/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#1877F2] transition-colors flex items-center justify-center"
            >
              <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
