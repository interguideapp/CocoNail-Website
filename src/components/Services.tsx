"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { services } from "@/lib/data";

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { lang } = useI18n();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const getName = () => {
    if (lang === "th") return service.nameTh;
    if (lang === "zh") return service.nameZh;
    return service.nameEn;
  };

  const getDesc = () => {
    if (lang === "th") return service.descTh;
    if (lang === "zh") return service.descZh;
    return service.descEn;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: cy * -10, y: cx * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: hovered ? "transform 0.1s ease-out" : "transform 0.4s ease-out",
        }}
        className={`card-shine glass-card rounded-2xl p-6 cursor-default transition-all duration-300 ${
          hovered
            ? "shadow-rose-lg border-rosegold/40 -translate-y-1"
            : "shadow-glass border-blush/20"
        }`}
      >
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-all duration-300 ${
          hovered ? "bg-rosegold/15 scale-110" : "bg-cream-200/80"
        }`}>
          {service.icon}
        </div>

        {/* Name */}
        <h3 className="font-serif text-lg font-semibold text-darktext mb-2 leading-tight">
          {getName()}
        </h3>

        {/* Description */}
        <p className="font-sans text-warmgray text-sm leading-relaxed">
          {getDesc()}
        </p>

        {/* Hover accent line */}
        <div className={`mt-4 h-0.5 rounded-full transition-all duration-300 ${
          hovered ? "bg-rosegold-gradient w-full opacity-100" : "w-0 opacity-0"
        }`}
          style={hovered ? { background: "linear-gradient(90deg, #C8956C, #E8B4B8)" } : {}}
        />
      </div>
    </motion.div>
  );
}

export default function Services() {
  const { t } = useI18n();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="services" className="py-20 md:py-28 bg-cream relative overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-blush/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-rosegold/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-sans text-rosegold text-sm font-medium tracking-widest uppercase mb-3"
          >
            ✦ {t("services_sub")} ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-darktext"
          >
            {t("services_title")}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 mx-auto w-16 h-0.5 rounded-full"
            style={{ background: "linear-gradient(90deg, #C8956C, #E8B4B8)" }}
          />
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
