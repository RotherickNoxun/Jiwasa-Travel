"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { COMPANY_INFO } from "@/data/jiwasaData";

const DISMISSED_STORAGE_KEY = "jiwasa_whatsapp_tooltip_dismissed";

export default function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const [showTooltip, setShowTooltip] = useState(false);

  // Proposal 5: Show tooltip only once, never reopen once dismissed, and auto-hide cleanly
  useEffect(() => {
    try {
      const dismissed = window.localStorage.getItem(DISMISSED_STORAGE_KEY);
      if (dismissed === "1") return;

      const showTimer = window.setTimeout(() => {
        setShowTooltip(true);
      }, 2500);

      const autoHideTimer = window.setTimeout(() => {
        setShowTooltip(false);
        window.localStorage.setItem(DISMISSED_STORAGE_KEY, "1");
      }, 10500);

      return () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(autoHideTimer);
      };
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleDismiss = () => {
    setShowTooltip(false);
    try {
      window.localStorage.setItem(DISMISSED_STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
      {/* One-time compact tooltip positioned ABOVE button so it never overlaps footer legal links */}
      {showTooltip && (
        <div className="pointer-events-auto hidden sm:flex items-center gap-2 bg-white text-jiwasa-darkteal text-xs font-semibold py-2 px-3.5 rounded-xl shadow-jiwasa-hover border border-jiwasa-lightgray/60 max-w-[260px] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <span>{t.floatingWhatsApp.tooltip}</span>
          <button
            type="button"
            onClick={handleDismiss}
            className="text-jiwasa-charcoal hover:text-jiwasa-darkteal p-0.5 shrink-0"
            aria-label={lang === "en" ? "Close suggestion" : "Cerrar sugerencia"}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Clean round WhatsApp button */}
      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleDismiss}
        className="pointer-events-auto relative group flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105 focus:outline-none"
        aria-label={t.floatingWhatsApp.ariaLabel}
      >
        <FaWhatsapp className="w-7 h-7 relative z-10" />
      </a>
    </div>
  );
}
