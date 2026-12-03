"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  MapPin,
  ArrowRight,
  Sparkles,
  MessageCircle,
  Play,
  MountainSnow,
  ChevronLeft,
  ChevronRight,
  Compass,
  CheckCircle2,
} from "lucide-react";
import { BILINGUAL_EXPERIENCES } from "@/data/jiwasaData";
import { Experience } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { useNavigation } from "@/context/NavigationContext";
import { TRANSLATIONS } from "@/data/translations";
import ExperienceModal from "./ExperienceModal";
import InlineAutoplayVideo from "./InlineAutoplayVideo";

export default function PackagesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [cardImgIndex, setCardImgIndex] = useState<Record<string, number>>({});
  const [activePreviewCardId, setActivePreviewCardId] = useState<string | null>(null);
  const { lang } = useLanguage();
  const { setActiveTab } = useNavigation();
  const t = TRANSLATIONS[lang].packages;

  const experiencesList = BILINGUAL_EXPERIENCES[lang];

  const filteredExperiences =
    activeCategory === "all"
      ? experiencesList
      : experiencesList.filter((exp) => exp.category === activeCategory);

  const handleNextPhoto = (expId: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardImgIndex((prev) => ({
      ...prev,
      [expId]: ((prev[expId] || 0) + 1) % total,
    }));
  };

  const handlePrevPhoto = (expId: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardImgIndex((prev) => ({
      ...prev,
      [expId]: ((prev[expId] || 0) - 1 + total) % total,
    }));
  };

  return (
    <section id="destinos" className="py-24 bg-jiwasa-darkteal/40 relative overflow-hidden">
      {/* Anchor alias for old links */}
      <span id="paquetes" className="absolute -top-24" />
      <span id="experiencias" className="absolute -top-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-jiwasa-darkteal/70 backdrop-blur-md text-jiwasa-lime border border-white/25 mb-3 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-jiwasa-lime" />
            {t.badge}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          >
            {t.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/90 text-base sm:text-lg drop-shadow-sm"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Filter Buttons - REQ-06 */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {t.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? "text-white"
                  : "text-jiwasa-darkteal hover:text-jiwasa-forest bg-white hover:bg-jiwasa-lime-soft border border-jiwasa-lightgray/60 shadow-xs"
              }`}
            >
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeFilterTab"
                  className="absolute inset-0 bg-jiwasa-teal rounded-full shadow-md"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Animated Cards Grid with Carousels & Video Hover - REQ-07 & REQ-08 */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          <AnimatePresence>
            {filteredExperiences.map((exp) => {
              const images = exp.images && exp.images.length > 0 ? exp.images : [exp.image];
              const curIdx = cardImgIndex[exp.id] || 0;

              return (
                <motion.div
                  layout
                  key={exp.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-jiwasa hover:shadow-jiwasa-hover transition-all duration-300 flex flex-col group border border-jiwasa-lightgray/50"
                >
                  {/* Card Image with Interactive Carousel (REQ-07) & Inline Autoplay Hover Video (REQ-08) */}
                  <div
                    onClick={() => setSelectedExperience(exp)}
                    onMouseEnter={() => {
                      if (exp.videoDriveId) setActivePreviewCardId(exp.id);
                    }}
                    onMouseLeave={() => {
                      if (activePreviewCardId === exp.id) setActivePreviewCardId(null);
                    }}
                    className="relative h-60 w-full overflow-hidden bg-jiwasa-darkteal cursor-pointer"
                  >
                    {exp.videoDriveId && activePreviewCardId === exp.id ? (
                      <InlineAutoplayVideo
                        driveId={exp.videoDriveId}
                        aspectClass="w-full h-full"
                        forcePlay
                        startMuted
                        title={exp.title}
                      />
                    ) : (
                      <Image
                        src={images[curIdx]}
                        alt={exp.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 pointer-events-none" />

                    {/* Top Tags */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-jiwasa-darkteal text-white border border-white/20 shadow-xs">
                        {exp.difficulty}
                      </span>

                      {/* Photo counter chip */}
                      {images.length > 1 && (
                        <div className="flex items-center gap-1 text-[11px] font-semibold bg-black/70 text-white px-2.5 py-1 rounded-full border border-white/20">
                          <span>
                            {curIdx + 1}/{images.length}
                          </span>
                          <span className="text-jiwasa-lime text-[10px]">{t.photoBadge}</span>
                        </div>
                      )}
                    </div>

                    {/* Carousel Navigation Arrows */}
                    {images.length > 1 && activePreviewCardId !== exp.id && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => handlePrevPhoto(exp.id, images.length, e)}
                          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Foto anterior"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleNextPhoto(exp.id, images.length, e)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Foto siguiente"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}

                    {/* REQ-08: Real Video Preview Toggle Badge (only on tours with actual Drive MP4 video) */}
                    {exp.videoDriveId && activePreviewCardId !== exp.id && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePreviewCardId(exp.id);
                        }}
                        className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 bg-jiwasa-lime hover:bg-jiwasa-lime-hover text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md transition-all"
                      >
                        <Play className="w-3 h-3 fill-white" />
                        <span>{t.hoverVideoBadge}</span>
                      </button>
                    )}

                    {/* Location Badge */}
                    <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1 text-white text-xs font-semibold drop-shadow pointer-events-none">
                      <MapPin className="w-3.5 h-3.5 text-jiwasa-lime" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Altitude and Duration */}
                      <div className="flex items-center justify-between text-xs text-jiwasa-charcoal/80 mb-2">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-jiwasa-teal" />
                          {exp.duration}
                        </span>
                        {exp.altitude && (
                          <span className="flex items-center gap-1 font-medium text-jiwasa-forest">
                            <MountainSnow className="w-3.5 h-3.5 text-jiwasa-teal" />
                            {exp.altitude}
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3
                        onClick={() => setSelectedExperience(exp)}
                        className="text-lg font-bold text-jiwasa-darkteal hover:text-jiwasa-teal transition cursor-pointer mb-2 line-clamp-1"
                      >
                        {exp.title}
                      </h3>

                      {/* Subtitle / Description */}
                      <p className="text-xs sm:text-sm text-jiwasa-charcoal leading-relaxed mb-4 line-clamp-2">
                        {exp.description}
                      </p>

                      {/* Highlights preview */}
                      <div className="space-y-1.5 pb-4 mb-4 border-b border-jiwasa-lightgray/40">
                        {exp.highlights.slice(0, 2).map((item, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-xs text-jiwasa-charcoal/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-jiwasa-lime shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => setSelectedExperience(exp)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-jiwasa-bg hover:bg-jiwasa-lime-soft text-jiwasa-darkteal hover:text-jiwasa-forest border border-jiwasa-lightgray/60 font-semibold text-xs py-2.5 px-3 rounded-xl transition group/btn"
                      >
                        <span>{t.viewItinerary}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <a
                        href={`https://wa.me/59164030065?text=${encodeURIComponent(
                          `Hola Jiwasa Travel, deseo cotizar el paquete: "${exp.title}".`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-jiwasa-lime text-jiwasa-darkteal hover:bg-jiwasa-darkteal hover:text-white transition shadow-xs"
                        aria-label={`Consultar ${exp.title} por WhatsApp`}
                        title="Consultar por WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* REQ-13: Prominent Callout connecting directly to "Arma tu Viaje" immediately below */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-jiwasa-darkteal to-jiwasa-forest text-white shadow-jiwasa flex flex-col md:flex-row items-center justify-between gap-6 border border-white/15">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-jiwasa-lime shrink-0 border border-white/20 shadow-inner">
              <Compass className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-jiwasa-lime font-bold">
                {lang === "en" ? "Custom Itineraries & Private Groups" : "Itinerarios Privados & a Medida"}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold mt-1">
                {lang === "en"
                  ? "Looking for a tailored route or custom departure date?"
                  : "¿Buscas un itinerario especial o fecha de salida privada?"}
              </h3>
              <p className="text-xs sm:text-sm text-jiwasa-lightgray mt-1 max-w-xl">
                {lang === "en"
                  ? "We craft custom expeditions across Bolivia with certified mountaineers and private logistics. Complete our quote form below!"
                  : "Diseñamos expediciones personalizadas con guías montañistas certificados y transporte privado. ¡Diligencia el formulario de cotización a continuación!"}
              </p>
            </div>
          </div>

          <Link
            href="#arma-tu-viaje"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab("arma-tu-viaje");
            }}
            className="inline-flex items-center gap-2 bg-jiwasa-lime hover:bg-jiwasa-lime-hover text-white font-bold px-7 py-3.5 rounded-full text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>{lang === "en" ? "Customize My Trip" : "Armar Mi Viaje Ahora"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Experience Modal */}
      <ExperienceModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
}
