"use client";

import React, { createContext, useContext, useState } from "react";

export type Language = "en" | "th" | "zh";

export const translations = {
  en: {
    nav_services: "Services",
    nav_gallery: "Gallery",
    nav_reviews: "Reviews",
    nav_locations: "Locations",
    nav_book: "Book Now",
    hero_tagline: "Beauty is Our Passion",
    hero_sub: "Professional nail, lash & beauty services by experienced technicians",
    hero_cta: "Book an Appointment",
    hero_explore: "Explore Services",
    services_title: "Our Services",
    services_sub: "Expert beauty treatments crafted with care",
    gallery_title: "Our Work",
    gallery_sub: "Beautifully crafted nails and lashes",
    reviews_title: "What Our Clients Say",
    reviews_sub: "Real experiences from our happy customers",
    reviews_google: "Google Review",
    locations_title: "Find Us",
    locations_sub: "3 convenient locations in Chiang Mai",
    locations_directions: "Get Directions",
    locations_call: "Call",
    booking_title: "Book an Appointment",
    booking_sub: "Reserve your spot with a 100 Baht deposit to secure your booking",
    booking_deposit_notice: "A deposit of 100 Baht is required to confirm your booking. Please scan the QR code below after submitting your request.",
    booking_name: "Full Name",
    booking_phone: "Phone / WhatsApp",
    booking_service: "Service",
    booking_location: "Preferred Location",
    booking_date: "Preferred Date & Time",
    booking_message: "Additional Notes",
    booking_submit: "Send Booking Request via WhatsApp",
    booking_or: "Or book via LINE",
    booking_select_service: "Select a service...",
    booking_select_location: "Select a location...",
    booking_success: "Your booking request has been sent! We'll confirm your appointment shortly.",
    contact_title: "Contact Us",
    contact_sub: "We'd love to hear from you",
    contact_whatsapp: "WhatsApp",
    contact_line: "LINE",
    contact_scan: "Scan to contact",
    contact_line_id: "LINE ID",
    footer_tagline: "3 Locations in Chiang Mai, Thailand",
    footer_rights: "All rights reserved.",
    footer_by: "By professional & experienced technicians",
  },
  th: {
    nav_services: "บริการ",
    nav_gallery: "ผลงาน",
    nav_reviews: "รีวิว",
    nav_locations: "สาขา",
    nav_book: "จองคิว",
    hero_tagline: "ความงามคือความหลงใหลของเรา",
    hero_sub: "บริการเล็บ ขนตา และความงาม โดยช่างมืออาชีพที่มีประสบการณ์",
    hero_cta: "จองนัดหมาย",
    hero_explore: "ดูบริการทั้งหมด",
    services_title: "บริการของเรา",
    services_sub: "การดูแลความงามอย่างพิถีพิถัน",
    gallery_title: "ผลงานของเรา",
    gallery_sub: "เล็บและขนตาที่สวยงาม",
    reviews_title: "ลูกค้าพูดถึงเรา",
    reviews_sub: "ประสบการณ์จริงจากลูกค้าที่มีความสุข",
    reviews_google: "รีวิว Google",
    locations_title: "หาเราได้ที่",
    locations_sub: "3 สาขาสะดวกในเชียงใหม่",
    locations_directions: "นำทาง",
    locations_call: "โทร",
    booking_title: "จองนัดหมาย",
    booking_sub: "จองคิวพร้อมมัดจำ 100 บาท เพื่อยืนยันการจอง",
    booking_deposit_notice: "ต้องชำระมัดจำ 100 บาท เพื่อยืนยันการจองของคุณ กรุณาสแกน QR Code หลังส่งคำขอ",
    booking_name: "ชื่อ-นามสกุล",
    booking_phone: "เบอร์โทร / WhatsApp",
    booking_service: "บริการ",
    booking_location: "สาขาที่ต้องการ",
    booking_date: "วันและเวลาที่ต้องการ",
    booking_message: "หมายเหตุเพิ่มเติม",
    booking_submit: "ส่งคำขอจองผ่าน WhatsApp",
    booking_or: "หรือจองผ่าน LINE",
    booking_select_service: "เลือกบริการ...",
    booking_select_location: "เลือกสาขา...",
    booking_success: "ส่งคำขอจองแล้ว! เราจะยืนยันนัดหมายในไม่ช้า",
    contact_title: "ติดต่อเรา",
    contact_sub: "ยินดีให้บริการ",
    contact_whatsapp: "วอทส์แอป",
    contact_line: "ไลน์",
    contact_scan: "สแกนเพื่อติดต่อ",
    contact_line_id: "ไลน์ไอดี",
    footer_tagline: "3 สาขา ในเชียงใหม่ ประเทศไทย",
    footer_rights: "สงวนลิขสิทธิ์",
    footer_by: "โดยช่างมืออาชีพที่มีประสบการณ์",
  },
  zh: {
    nav_services: "服务",
    nav_gallery: "作品集",
    nav_reviews: "评价",
    nav_locations: "门店",
    nav_book: "立即预约",
    hero_tagline: "美丽是我们的热情",
    hero_sub: "由经验丰富的专业技师提供美甲、睫毛及美容服务",
    hero_cta: "预约服务",
    hero_explore: "查看所有服务",
    services_title: "我们的服务",
    services_sub: "精心打造的专业美容护理",
    gallery_title: "我们的作品",
    gallery_sub: "精美的美甲和睫毛作品",
    reviews_title: "客户评价",
    reviews_sub: "来自满意客户的真实体验",
    reviews_google: "谷歌评价",
    locations_title: "找到我们",
    locations_sub: "清迈3个便利门店",
    locations_directions: "导航",
    locations_call: "致电",
    booking_title: "预约服务",
    booking_sub: "支付100泰铢订金以确认预约",
    booking_deposit_notice: "需要支付100泰铢订金以确认您的预约。提交请求后，请扫描下方二维码支付。",
    booking_name: "全名",
    booking_phone: "电话 / WhatsApp",
    booking_service: "服务项目",
    booking_location: "选择门店",
    booking_date: "首选日期和时间",
    booking_message: "附加说明",
    booking_submit: "通过WhatsApp发送预约请求",
    booking_or: "或通过LINE预约",
    booking_select_service: "选择服务...",
    booking_select_location: "选择门店...",
    booking_success: "预约请求已发送！我们将尽快确认您的预约。",
    contact_title: "联系我们",
    contact_sub: "我们很乐意为您服务",
    contact_whatsapp: "WhatsApp",
    contact_line: "LINE",
    contact_scan: "扫码联系",
    contact_line_id: "LINE ID",
    footer_tagline: "泰国清迈3个门店",
    footer_rights: "版权所有",
    footer_by: "由专业经验丰富的技师服务",
  },
};

type TranslationKey = keyof typeof translations.en;

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextType>({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  const t = (key: TranslationKey): string => {
    return translations[lang][key] || translations.en[key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
