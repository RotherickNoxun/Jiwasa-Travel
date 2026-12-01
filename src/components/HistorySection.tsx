"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { BILINGUAL_HISTORY } from "@/data/jiwasaData";

const PHOTO_CAPTIONS: Record<"es" | "en", string[]> = {
  es: [
    "Foto de archivo: montañistas",
    "Foto: Senda Verde",
    "Foto: oficina Sagárnaga",
    "Foto: grupo con turistas",
  ],
  en: [
    "Archive photo: mountaineers",
    "Photo: Senda Verde",
    "Photo: Sagárnaga office",
    "Photo: group with travelers",
  ],
};

export default function HistorySection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const historyParagraphs = BILINGUAL_HISTORY[lang] || BILINGUAL_HISTORY.es;
  const photoCaptions = PHOTO_CAPTIONS[lang] || PHOTO_CAPTIONS.es;

  return (
    <section
      id="historia"
      className="py-20 sm:py-24 bg-jiwasa-darkteal/45 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-jiwasa-lime bg-jiwasa-darkteal/70 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/25 shadow-sm"
          >
            {t.history.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mt-3 mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          >
            {t.history.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/90 text-base sm:text-lg drop-shadow-sm"
          >
            {t.history.subtitle}
          </motion.p>
        </div>

        {/* Proposal 3 & REQ-11: Connected Timeline (Horizontal on Desktop, Vertical on Mobile) */}
        <div className="mb-16 bg-white/92 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/60 shadow-jiwasa">
          {/* Desktop Horizontal Timeline */}
          <div className="hidden lg:block relative">
            {/* Horizontal connecting line through node centers */}
            <div
              className="absolute top-[11px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-jiwasa-teal via-jiwasa-teal to-jiwasa-lime"
              aria-hidden="true"
            />

            <div className="grid grid-cols-4 gap-6 relative z-10">
              {t.history.milestones.map((m, idx) => {
                const isLast = idx === t.history.milestones.length - 1;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Node */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center bg-white shadow-xs mb-3 ${
                        isLast ? "ring-2 ring-jiwasa-lime/40" : "ring-2 ring-jiwasa-teal/30"
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full ${
                          isLast ? "bg-jiwasa-lime" : "bg-jiwasa-teal"
                        }`}
                      />
                    </div>

                    {/* Prominent Year */}
                    <span
                      className={`text-3xl font-black tracking-tight mb-4 ${
                        isLast ? "text-jiwasa-forest" : "text-jiwasa-darkteal"
                      }`}
                    >
                      {m.year}
                    </span>

                    {/* Archival Photo with clean caption pill */}
                    <div className="relative h-40 w-full rounded-2xl overflow-hidden shadow-md border border-slate-200/80 mb-4 bg-jiwasa-darkteal">
                      <Image
                        src={m.image}
                        alt={m.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <span className="absolute bottom-2.5 left-2.5 bg-black/65 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                        {photoCaptions[idx]}
                      </span>
                    </div>

                    {/* Title & concise narrative */}
                    <h3 className="font-bold text-jiwasa-darkteal text-base mb-1.5 group-hover:text-jiwasa-teal transition-colors">
                      {m.title}
                    </h3>
                    <p className="text-jiwasa-charcoal text-xs leading-relaxed">
                      {m.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Vertical Timeline */}
          <div className="lg:hidden relative pl-8 space-y-8">
            {/* Vertical connecting line */}
            <div
              className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-jiwasa-teal via-jiwasa-teal to-jiwasa-lime"
              aria-hidden="true"
            />

            {t.history.milestones.map((m, idx) => {
              const isLast = idx === t.history.milestones.length - 1;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.35 }}
                  className="relative"
                >
                  {/* Node aligned with left vertical line */}
                  <div
                    className={`absolute -left-8 top-1 w-6 h-6 rounded-full flex items-center justify-center bg-white shadow-xs ${
                      isLast ? "ring-2 ring-jiwasa-lime/40" : "ring-2 ring-jiwasa-teal/30"
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full ${
                        isLast ? "bg-jiwasa-lime" : "bg-jiwasa-teal"
                      }`}
                    />
                  </div>

                  {/* Year */}
                  <span
                    className={`inline-block text-2xl font-black tracking-tight mb-2.5 ${
                      isLast ? "text-jiwasa-forest" : "text-jiwasa-darkteal"
                    }`}
                  >
                    {m.year}
                  </span>

                  {/* Photo */}
                  <div className="relative h-44 w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 mb-3 bg-jiwasa-darkteal">
                    <Image
                      src={m.image}
                      alt={m.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 bg-black/65 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                      {photoCaptions[idx]}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-bold text-jiwasa-darkteal text-base mb-1">
                    {m.title}
                  </h3>
                  <p className="text-jiwasa-charcoal text-xs sm:text-sm leading-relaxed">
                    {m.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Storytelling Grid (Official Institutional Narrative) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5 text-jiwasa-charcoal leading-relaxed text-sm sm:text-base bg-white/92 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/60 shadow-jiwasa"
          >
            <p className="font-semibold text-jiwasa-darkteal text-base sm:text-lg border-l-4 border-jiwasa-lime pl-4">
              {historyParagraphs[0]}
            </p>
            <p>{historyParagraphs[1]}</p>
            <p>{historyParagraphs[2]}</p>
            <p>{historyParagraphs[3]}</p>
            <p className="bg-white/90 p-5 rounded-2xl border border-jiwasa-lime/35 shadow-xs text-jiwasa-darkteal italic font-medium">
              &quot;{historyParagraphs[4]}&quot;
            </p>
          </motion.div>

          {/* Visual Showcase with floating badge */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative h-96 w-full rounded-2xl overflow-hidden shadow-jiwasa border-4 border-white group">
              <Image
                src="https://images.unsplash.com/photo-1544979590-37e9b47eb705?q=80&w=1000&auto=format&fit=crop"
                alt={lang === "en" ? "Bolivian wildlife and biodiversity" : "Fauna silvestre y biodiversidad de Bolivia"}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jiwasa-darkteal/95 via-jiwasa-darkteal/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest text-jiwasa-lime font-bold">
                  {t.history.cardBadge}
                </span>
                <h4 className="text-xl font-bold mt-1">
                  {t.history.cardTitle}
                </h4>
                <p className="text-xs text-jiwasa-lightgray mt-1">
                  {t.history.cardSubtitle}
                </p>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-jiwasa border border-jiwasa-lightgray/50 hidden sm:flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-jiwasa-teal text-white flex items-center justify-center font-bold text-sm">
                8+
              </div>
              <div className="text-xs">
                <p className="font-bold text-jiwasa-darkteal">{t.history.yearsBadge}</p>
                <p className="text-jiwasa-charcoal">{t.history.yearsSubtitle}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
