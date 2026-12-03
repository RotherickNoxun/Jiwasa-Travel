"use client";

import React, { useState } from "react";
import { Video, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { DRIVE_VIDEOS } from "@/lib/driveMedia";
import InlineAutoplayVideo from "./InlineAutoplayVideo";

interface VideoTestimonialsSectionProps {
  compact?: boolean;
}

const FILTER_TABS = [
  { id: "all", es: "Todos los Videos", en: "All Videos" },
  { id: "senda-verde-conservacion", es: "Senda Verde", en: "Senda Verde" },
  { id: "vuelo-magico-mariposas", es: "Vuelo Mágico", en: "Magical Flight" },
  { id: "guardaparque-por-un-dia", es: "Guardaparque", en: "Park Ranger" },
  { id: "ruta-del-cafe-yungas", es: "Ruta del Café", en: "Coffee Route" },
];

export default function VideoTestimonialsSection({ compact = false }: VideoTestimonialsSectionProps) {
  const { lang } = useLanguage();
  const [selectedTour, setSelectedTour] = useState<string>("all");

  // In compact mode (Home tab), show 1 signature video from each of the 4 tours with real MP4s
  const displayedVideos = compact
    ? [
        DRIVE_VIDEOS[0], // Senda Verde
        DRIVE_VIDEOS[4], // Vuelo Mágico
        DRIVE_VIDEOS[7], // Guardaparque
        DRIVE_VIDEOS[9], // Ruta del Café
      ]
    : selectedTour === "all"
    ? DRIVE_VIDEOS
    : DRIVE_VIDEOS.filter((v) => v.tourId === selectedTour);

  return (
    <section
      id="testimonios-video"
      className="py-20 sm:py-24 bg-jiwasa-darkteal/50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-jiwasa-darkteal/75 border border-white/25 text-jiwasa-lime text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Video className="w-4 h-4 text-jiwasa-lime" />
            <span>
              {lang === "en" ? "Real Traveler Videos" : "Testimonios en Video"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {lang === "en"
              ? "Live the Experience Through Our Travelers"
              : "Vive la Experiencia a Través de Nuestros Viajeros"}
          </h2>
          <p className="text-white/90 text-sm sm:text-base drop-shadow-sm">
            {lang === "en"
              ? "Authentic video testimonials filmed during our expeditions across Bolivia. Click Audio on any video to listen directly here."
              : "Videos reales grabados durante nuestras expediciones en Bolivia. Activa el audio en cualquier video para escucharlo aquí mismo."}
          </p>
        </div>

        {/* Category Filter Tabs (full mode) */}
        {!compact && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {FILTER_TABS.map((tab) => {
              const isActive = selectedTour === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedTour(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-jiwasa-lime text-white shadow-md"
                      : "bg-white text-jiwasa-darkteal hover:bg-jiwasa-lime-soft border border-jiwasa-lightgray/60"
                  }`}
                >
                  {tab[lang]}
                </button>
              );
            })}
          </div>
        )}

        {/* Solid Opaque Video Cards Grid with Automatic Inline Playback */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedVideos.map((vid) => (
            <div
              key={vid.id}
              className="bg-white rounded-2xl overflow-hidden shadow-jiwasa border border-jiwasa-lightgray/50 flex flex-col"
            >
              <InlineAutoplayVideo
                driveId={vid.id}
                posterImageId={vid.posterImageId}
                aspectClass="aspect-[9/14] w-full"
                title={vid.caption[lang]}
              />

              <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-jiwasa-teal bg-jiwasa-teal-soft px-2.5 py-0.5 rounded-full mb-2">
                    <Sparkles className="w-3 h-3 text-jiwasa-lime" />
                    {vid.tourLabel[lang]}
                  </span>
                  <p className="text-xs text-jiwasa-charcoal leading-relaxed font-medium">
                    {vid.caption[lang]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
