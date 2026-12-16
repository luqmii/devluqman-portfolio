"use client";

import React, { useState } from "react";
import { Calendar, Globe2, Users } from "lucide-react";

const COPY = {
  en: {
    dir: "ltr" as const,
    badge: "English (LTR)",
    brand: "SIDR Chalets",
    headline: "Private Mountain & Desert Chalet Retreats",
    subcopy:
      "Review chalet specifications, check seasonal availability, and submit your stay inquiry in seconds.",
    checkInLabel: "Preferred Check-In",
    checkInValue: "Thursday — Weekend Stay",
    guestsLabel: "Guests",
    guestsValue: "6 Guests • Private Pool",
    cta: "Request Reservation",
    note: "Demo booking preview showing LTR layout alignment.",
  },
  ar: {
    dir: "rtl" as const,
    badge: "العربية (RTL)",
    brand: "شاليهات سدر",
    headline: "إقامات شاليهات خاصة بإطلالات جبلية وصحراوية",
    subcopy:
      "استعرض مواصفات الشاليه، وتحقق من التوفر، وأرسل طلب الحجز بسهولة عبر واجهة عربية متكاملة.",
    checkInLabel: "تاريخ الوصول المفضل",
    checkInValue: "الخميس — إقامة نهاية الأسبوع",
    guestsLabel: "عدد الضيوف",
    guestsValue: "٦ ضيوف • مسبح خاص",
    cta: "إرسال طلب الحجز",
    note: "معاينة تفاعلية توضح دعم الاتجاه من اليمين إلى اليسار (RTL).",
  },
};

export function SidrRtlPreview() {
  const [lang, setLang] = useState<"en" | "ar">("ar");
  const content = COPY[lang];

  return (
    <div className="rounded-2xl border border-[#F5B91B]/30 bg-[#11151B]/90 p-6 backdrop-blur-md">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
          <Globe2 className="h-4 w-4 text-[#F5B91B]" aria-hidden="true" />
          <span>Interactive Bilingual Layout Preview</span>
        </div>

        <div
          className="inline-flex rounded-xl border border-white/10 bg-[#080A0D] p-1"
          role="group"
          aria-label="Preview language direction"
        >
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              lang === "en"
                ? "bg-[#F5B91B] text-[#080A0D]"
                : "text-[#A1A1AA] hover:text-[#F8FAFC]"
            }`}
          >
            English (LTR)
          </button>
          <button
            type="button"
            onClick={() => setLang("ar")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              lang === "ar"
                ? "bg-[#F5B91B] text-[#080A0D]"
                : "text-[#A1A1AA] hover:text-[#F8FAFC]"
            }`}
          >
            العربية (RTL)
          </button>
        </div>
      </div>

      <div
        dir={content.dir}
        lang={lang}
        className="rounded-xl border border-white/10 bg-[#080A0D] p-5 sm:p-6 transition-all"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#F5B91B]">{content.brand}</span>
          <span className="rounded-full border border-[#F5B91B]/30 bg-[#F5B91B]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#F5B91B]">
            {content.badge}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-[#F8FAFC]">
          {content.headline}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
          {content.subcopy}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#11151B] p-3.5">
            <Calendar className="h-4 w-4 shrink-0 text-[#F5B91B]" aria-hidden="true" />
            <div>
              <div className="text-[11px] text-[#A1A1AA]">{content.checkInLabel}</div>
              <div className="text-xs font-semibold text-[#F8FAFC]">
                {content.checkInValue}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#11151B] p-3.5">
            <Users className="h-4 w-4 shrink-0 text-[#F5B91B]" aria-hidden="true" />
            <div>
              <div className="text-[11px] text-[#A1A1AA]">{content.guestsLabel}</div>
              <div className="text-xs font-semibold text-[#F8FAFC]">
                {content.guestsValue}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#A1A1AA]">{content.note}</span>
          <span className="inline-flex items-center rounded-xl bg-[#F5B91B] px-4 py-2 text-xs font-bold text-[#080A0D]">
            {content.cta}
          </span>
        </div>
      </div>
    </div>
  );
}
