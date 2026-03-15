"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { Sparkles, CheckCircle, AlertCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { services, locations } from "@/lib/data";

type BookingFormData = {
  fullName: string;
  phone: string;
  service: string;
  location: string;
  date: string;
  message: string;
};

export default function BookingForm() {
  const { t, lang } = useI18n();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>();

  const onSubmit = (data: BookingFormData) => {
    const message = encodeURIComponent(
      `Hello Coco Lash & Nail Beauty Club! 💅\n\n` +
      `I'd like to book an appointment:\n\n` +
      `👤 Full Name: ${data.fullName}\n` +
      `📱 Phone: ${data.phone}\n` +
      `💅 Service: ${data.service}\n` +
      `📍 Location: ${data.location}\n` +
      `📅 Date & Time: ${data.date}\n` +
      (data.message ? `📝 Notes: ${data.message}\n` : "") +
      `\n⚠️ I understand that a deposit of 100 Baht is required to confirm my booking.`
    );
    window.open(`https://wa.me/66832356646?text=${message}`, "_blank");
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 5000);
  };

  const getServiceName = (s: typeof services[0]) => {
    if (lang === "th") return `${s.nameEn} (${s.nameTh})`;
    if (lang === "zh") return `${s.nameEn} (${s.nameZh})`;
    return s.nameEn;
  };

  const getLocationName = (l: typeof locations[0]) => {
    if (lang === "th") return l.nameTh;
    if (lang === "zh") return l.nameZh;
    return l.nameEn;
  };

  const inputClass =
    "w-full bg-white/80 border border-blush/40 rounded-xl px-4 py-3 font-sans text-sm text-darktext placeholder-warmgray/60 transition-all duration-200 focus:border-rosegold focus:bg-white";
  const labelClass = "block font-sans text-sm font-medium text-darktext/80 mb-1.5";

  return (
    <section
      id="booking"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #FFF8F4 0%, #FDF6F0 50%, #FFF0F2 100%)" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blush/50 to-transparent" />
      <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-rosegold/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="font-sans text-rosegold text-sm font-medium tracking-widest uppercase mb-3"
          >
            ✦ {t("booking_sub")} ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold text-darktext"
          >
            {t("booking_title")}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="mt-4 mx-auto w-16 h-0.5 rounded-full"
            style={{ background: "linear-gradient(90deg, #C8956C, #E8B4B8)" }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* ─── Left: Form ─── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Deposit notice banner */}
            <div className="flex items-start gap-3 bg-rosegold/10 border border-rosegold/25 rounded-xl p-4 mb-6">
              <AlertCircle className="w-5 h-5 text-rosegold flex-shrink-0 mt-0.5" />
              <p className="font-sans text-sm text-darktext/80 leading-relaxed">
                <strong className="text-rosegold">Deposit Required:</strong>{" "}
                {t("booking_deposit_notice")}
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-2xl p-10 text-center"
              >
                <CheckCircle className="w-14 h-14 text-rosegold mx-auto mb-4" />
                <h3 className="font-serif text-2xl font-semibold text-darktext mb-2">
                  {lang === "th" ? "ส่งคำขอแล้ว!" : lang === "zh" ? "请求已发送!" : "Request Sent!"}
                </h3>
                <p className="font-sans text-warmgray">{t("booking_success")}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className={labelClass}>
                    {t("booking_name")} <span className="text-rosegold">*</span>
                  </label>
                  <input
                    {...register("fullName", { required: true, minLength: 2 })}
                    placeholder={lang === "th" ? "ชื่อ-นามสกุล" : lang === "zh" ? "全名" : "Your full name"}
                    className={`${inputClass} ${errors.fullName ? "border-red-300" : ""}`}
                  />
                  {errors.fullName && (
                    <p className="text-red-400 text-xs mt-1 font-sans">Please enter your full name</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className={labelClass}>
                    {t("booking_phone")} <span className="text-rosegold">*</span>
                  </label>
                  <input
                    {...register("phone", { required: true })}
                    placeholder="+66 8X XXX XXXX"
                    className={`${inputClass} ${errors.phone ? "border-red-300" : ""}`}
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1 font-sans">Please enter your phone number</p>
                  )}
                </div>

                {/* Service */}
                <div>
                  <label className={labelClass}>
                    {t("booking_service")} <span className="text-rosegold">*</span>
                  </label>
                  <select
                    {...register("service", { required: true })}
                    className={`${inputClass} ${errors.service ? "border-red-300" : ""}`}
                  >
                    <option value="">{t("booking_select_service")}</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.nameEn}>
                        {getServiceName(s)}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-red-400 text-xs mt-1 font-sans">Please select a service</p>
                  )}
                </div>

                {/* Location */}
                <div>
                  <label className={labelClass}>
                    {t("booking_location")} <span className="text-rosegold">*</span>
                  </label>
                  <select
                    {...register("location", { required: true })}
                    className={`${inputClass} ${errors.location ? "border-red-300" : ""}`}
                  >
                    <option value="">{t("booking_select_location")}</option>
                    {locations.map((l) => (
                      <option key={l.id} value={l.nameEn}>
                        {getLocationName(l)}
                      </option>
                    ))}
                  </select>
                  {errors.location && (
                    <p className="text-red-400 text-xs mt-1 font-sans">Please select a location</p>
                  )}
                </div>

                {/* Date & Time */}
                <div>
                  <label className={labelClass}>
                    {t("booking_date")} <span className="text-rosegold">*</span>
                  </label>
                  <input
                    {...register("date", { required: true })}
                    type="datetime-local"
                    className={`${inputClass} ${errors.date ? "border-red-300" : ""}`}
                  />
                  {errors.date && (
                    <p className="text-red-400 text-xs mt-1 font-sans">Please select a date</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className={labelClass}>{t("booking_message")}</label>
                  <textarea
                    {...register("message")}
                    rows={3}
                    placeholder={
                      lang === "th"
                        ? "แจ้งรายละเอียดเพิ่มเติม เช่น แบบเล็บที่ต้องการ..."
                        : lang === "zh"
                        ? "其他说明，例如您想要的美甲设计..."
                        : "E.g. specific nail design, allergies, etc."
                    }
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-rosegold hover:bg-rosegold-dark text-white font-semibold text-base py-4 rounded-xl shadow-rose hover:shadow-rose-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 mt-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106" />
                  </svg>
                  {t("booking_submit")}
                </button>
              </form>
            )}
          </motion.div>

          {/* ─── Right: QR Codes ─── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            {/* Deposit QR */}
            <div className="glass-card rounded-2xl p-6 text-center border-blush/20">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="h-px flex-1 bg-blush/30" />
                <span className="font-serif text-lg font-semibold text-darktext">
                  {lang === "th" ? "สแกนชำระมัดจำ 100 บาท" : lang === "zh" ? "扫码支付100泰铢订金" : "Scan to Pay 100 Baht Deposit"}
                </span>
                <div className="h-px flex-1 bg-blush/30" />
              </div>
              <div className="relative w-48 h-48 mx-auto rounded-xl overflow-hidden shadow-glass border-2 border-rosegold/20">
                <Image
                  src="/images/whatsapp-qr.png"
                  alt="Deposit QR Code"
                  fill
                  sizes="192px"
                  className="object-contain p-2"
                />
              </div>
              <p className="font-sans text-xs text-warmgray mt-3">
                {lang === "th"
                  ? "* QR สำหรับชำระมัดจำเพื่อยืนยันการจอง"
                  : lang === "zh"
                  ? "* 扫码支付订金以确认预约"
                  : "* Scan to pay deposit and confirm your booking"}
              </p>
            </div>

            {/* LINE Contact */}
            <div className="glass-card rounded-2xl p-6 flex items-center gap-5 border-blush/20">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #00B900, #00D100)" }}>
                <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M19.365 9.863c.349 0 .63.285.63.63 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
                </svg>
              </div>
              <div>
                <p className="font-serif text-base font-semibold text-darktext">
                  {t("booking_or")}
                </p>
                <p className="font-sans text-sm text-warmgray mt-0.5">
                  {t("contact_line_id")}: <span className="text-rosegold font-semibold">coconail456</span>
                </p>
                <a
                  href="https://line.me/ti/p/coconail456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-rosegold hover:underline mt-1 font-sans"
                >
                  Add on LINE →
                </a>
              </div>
            </div>

            {/* WhatsApp contact */}
            <div className="glass-card rounded-2xl p-6 flex items-center gap-5 border-blush/20">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}>
                <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106" />
                </svg>
              </div>
              <div>
                <p className="font-serif text-base font-semibold text-darktext">WhatsApp</p>
                <p className="font-sans text-sm text-warmgray mt-0.5">+66 83 235 6646</p>
                <a
                  href="https://wa.me/66832356646"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-rosegold hover:underline mt-1 font-sans"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
