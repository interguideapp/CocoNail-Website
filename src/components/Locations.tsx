"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { locations } from "@/lib/data";

function LocationCard({ loc, index }: { loc: typeof locations[0]; index: number }) {
  const { t, lang } = useI18n();

  const getName = () => {
    if (lang === "th") return loc.nameTh;
    if (lang === "zh") return loc.nameZh;
    return loc.nameEn;
  };

  const getAddress = () => {
    if (lang === "th") return loc.addressTh;
    return loc.address;
  };

  const getHours = () => {
    if (lang === "th") return loc.hoursTh;
    return loc.hoursEn;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="glass-card rounded-2xl p-6 md:p-7 flex flex-col gap-4 hover:shadow-rose-lg hover:-translate-y-1 transition-all duration-300 border-blush/20 hover:border-rosegold/30"
    >
      {/* Location name */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-rosegold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
          <MapPin className="w-5 h-5 text-rosegold" />
        </div>
        <div>
          <h3 className="font-serif text-xl font-semibold text-darktext">{getName()}</h3>
          <p className="font-sans text-sm text-warmgray mt-0.5 leading-relaxed">{getAddress()}</p>
        </div>
      </div>

      {/* Hours */}
      <div className="flex items-center gap-3 text-sm font-sans">
        <div className="w-8 h-8 rounded-lg bg-blush/20 flex items-center justify-center flex-shrink-0">
          <Clock className="w-4 h-4 text-rosegold" />
        </div>
        <span className="text-warmgray">{getHours()}</span>
      </div>

      {/* Phone */}
      <div className="flex items-center gap-3 text-sm font-sans">
        <div className="w-8 h-8 rounded-lg bg-blush/20 flex items-center justify-center flex-shrink-0">
          <Phone className="w-4 h-4 text-rosegold" />
        </div>
        <a
          href={`tel:${loc.phone.replace(/\s/g, "")}`}
          className="text-rosegold hover:text-rosegold-dark font-medium transition-colors"
        >
          {loc.phone}
        </a>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-2">
        <a
          href={loc.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-rosegold hover:bg-rosegold-dark active:scale-95 text-white text-sm font-semibold text-center py-3 rounded-xl transition-all duration-200 hover:shadow-rose"
        >
          {t("locations_directions")}
        </a>
        <a
          href={`tel:${loc.phone.replace(/\s/g, "")}`}
          className="flex-1 bg-white hover:bg-cream-100 active:scale-95 text-rosegold border border-rosegold/30 text-sm font-semibold text-center py-3 rounded-xl transition-all duration-200 hover:border-rosegold"
        >
          {t("locations_call")}
        </a>
      </div>
    </motion.div>
  );
}

export default function Locations() {
  const { t } = useI18n();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="locations" className="py-20 md:py-28 bg-cream relative overflow-hidden">
      <div className="absolute -top-10 right-0 w-80 h-80 bg-rosegold/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="font-sans text-rosegold text-sm font-medium tracking-widest uppercase mb-3"
          >
            ✦ {t("locations_sub")} ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-darktext"
          >
            {t("locations_title")}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="mt-4 mx-auto w-16 h-0.5 rounded-full"
            style={{ background: "linear-gradient(90deg, #C8956C, #E8B4B8)" }}
          />
        </div>

        {/* Location cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locations.map((loc, i) => (
            <LocationCard key={loc.id} loc={loc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
