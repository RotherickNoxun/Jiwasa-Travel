"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { BILINGUAL_MISSION, BILINGUAL_VISION, BILINGUAL_OBJECTIVES } from "@/data/jiwasaData";
import { ChevronDown } from "lucide-react";

const SHORT_OBJECTIVE_TITLES: Record<"es" | "en", string[]> = {
  es: [
    "Ecoturismo especializado",
    "Conservación de la fauna",
    "Viaje responsable",
    "Comunidades anfitrionas",
    "Seguridad y confianza",
  ],
  en: [
    "Specialized ecotourism",
    "Wildlife conservation",
    "Responsible travel",
    "Host communities",
    "Safety & trust",
  ],
};

export default function MissionVisionSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const [activeObjective, setActiveObjective] = useState<number>(0);

  const missionText = BILINGUAL_MISSION[lang] || BILINGUAL_MISSION.es;
  const visionText = BILINGUAL_VISION[lang] || BILINGUAL_VISION.es;
  const objectives = BILINGUAL_OBJECTIVES[lang] || BILINGUAL_OBJECTIVES.es;
  const shortTitles = SHORT_OBJECTIVE_TITLES[lang] || SHORT_OBJECTIVE_TITLES.es;

  const toggleObjective = (idx: number) => {
    setActiveObjective((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="mision"
      className="py-20 sm:py-24 bg-jiwasa-darkteal/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-jiwasa-lime bg-jiwasa-darkteal/70 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/25 shadow-sm">
            {t.mission.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mt-3 mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {t.mission.title}
          </h2>
          <p className="text-white/90 text-base sm:text-lg drop-shadow-sm">
            {t.mission.subtitle}
          </p>
        </div>

        {/* Unified Mission & Vision Banner with Real Photograph + Dark Overlay (Proposal 2) */}
        <div className="relative rounded-3xl overflow-hidden shadow-jiwasa mb-14 border border-jiwasa-darkteal/20">
          <Image
            src="https://lh3.googleusercontent.com/d/16zEJcjyXUw0H4f6CUuF-E6Vvjtlh90Yn=w1800"
            alt={lang === "en" ? "Bolivian Cloud Forest" : "Bosque nuboso de Bolivia"}
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-jiwasa-darkteal-dark/75" />
          <div className="absolute inset-0 bg-gradient-to-br from-jiwasa-darkteal-dark/90 via-jiwasa-darkteal/80 to-jiwasa-forest/85" />

          <div className="relative z-10 p-7 sm:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Mission */}
            <div className="border-l-4 border-jiwasa-lime pl-5 sm:pl-6 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-extrabold uppercase tracking-[0.18em] text-jiwasa-lime mb-2.5 drop-shadow-sm">
                  {t.mission.missionBadge}
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-white leading-snug mb-3.5 drop-shadow-sm">
                  {t.mission.missionTitle}
                </h3>
                <p className="text-white/95 text-sm sm:text-[15px] leading-relaxed">
                  {missionText}
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="border-l-4 border-jiwasa-lime pl-5 sm:pl-6 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-extrabold uppercase tracking-[0.18em] text-jiwasa-lime mb-2.5 drop-shadow-sm">
                  {t.mission.visionBadge}
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-white leading-snug mb-3.5 drop-shadow-sm">
                  {t.mission.visionTitle}
                </h3>
                <p className="text-white/95 text-sm sm:text-[15px] leading-relaxed">
                  {visionText}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Strategic Objectives: Single Row of 5 Interactive Cards (Desktop) / Accordion (Mobile) */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h3 className="text-2xl font-extrabold text-white drop-shadow-sm">
              {t.mission.objectivesTitle}
            </h3>
            <p className="text-white/85 text-sm mt-1 drop-shadow-xs">
              {t.mission.objectivesSubtitle}
            </p>
          </div>
          <span className="text-xs text-jiwasa-lime font-semibold bg-jiwasa-darkteal/65 backdrop-blur-sm px-3 py-1 rounded-full border border-white/15 self-start sm:self-auto">
            {lang === "en"
              ? "Click any pillar to read full details"
              : "Haz clic en cada objetivo para ver el detalle"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3.5 items-start">
          {objectives.map((obj, idx) => {
            const isOpen = activeObjective === idx;
            const shortTitle = shortTitles[idx] || obj.title;
            return (
              <div
                key={idx}
                onClick={() => toggleObjective(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleObjective(idx);
                  }
                }}
                aria-expanded={isOpen}
                className={`rounded-2xl p-5 cursor-pointer transition-all duration-300 select-none bg-white ${
                  isOpen
                    ? "border-2 border-jiwasa-lime shadow-xl"
                    : "border border-jiwasa-lightgray/60 hover:border-jiwasa-teal/50 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span
                    className={`w-8 h-8 rounded-lg text-sm font-extrabold flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-jiwasa-teal text-white shadow-xs"
                        : "bg-jiwasa-teal-soft text-jiwasa-darkteal"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-jiwasa-teal transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>

                <h4
                  className={`font-bold text-[15px] leading-snug transition-colors ${
                    isOpen ? "text-jiwasa-darkteal" : "text-jiwasa-darkteal/90"
                  }`}
                >
                  {shortTitle}
                </h4>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 mt-3 border-t border-jiwasa-teal/15 space-y-1.5">
                        <p className="text-xs font-semibold text-jiwasa-teal leading-snug">
                          {obj.title}
                        </p>
                        <p className="text-xs text-jiwasa-charcoal leading-relaxed">
                          {obj.desc}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
