"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  variant?: "topbar" | "header" | "mobile";
}

export default function LanguageSwitcher({ variant = "header" }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  if (variant === "topbar") {
    return (
      <div className="inline-flex items-center gap-1.5 text-xs">
        <button
          type="button"
          onClick={() => setLang("es")}
          className={`transition-colors ${
            lang === "es"
              ? "text-jiwasa-lime font-bold"
              : "text-white/75 hover:text-white font-medium"
          }`}
          aria-label="Cambiar a Español"
        >
          ES
        </button>
        <span className="text-white/40 select-none">|</span>
        <button
          type="button"
          onClick={() => setLang("en")}
          className={`transition-colors ${
            lang === "en"
              ? "text-jiwasa-lime font-bold"
              : "text-white/75 hover:text-white font-medium"
          }`}
          aria-label="Switch to English"
        >
          EN
        </button>
      </div>
    );
  }

  // Clean, minimalist ES | EN switcher for single-bar Header & Mobile
  return (
    <div
      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] tracking-wide select-none"
      role="group"
      aria-label={lang === "es" ? "Selector de idioma" : "Language selector"}
    >
      <button
        type="button"
        onClick={() => setLang("es")}
        className={`px-1 py-0.5 transition-colors ${
          lang === "es"
            ? "text-jiwasa-darkteal font-extrabold"
            : "text-slate-400 hover:text-jiwasa-teal font-medium"
        }`}
        aria-label="Español"
        aria-pressed={lang === "es"}
      >
        ES
      </button>
      <span className="text-slate-300 font-light" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-1 py-0.5 transition-colors ${
          lang === "en"
            ? "text-jiwasa-darkteal font-extrabold"
            : "text-slate-400 hover:text-jiwasa-teal font-medium"
        }`}
        aria-label="English"
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}
