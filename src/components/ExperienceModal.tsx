"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  X,
  Clock,
  MapPin,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  Play,
  Star,
  MountainSnow,
  Images,
} from "lucide-react";
import { Experience } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import InlineAutoplayVideo from "./InlineAutoplayVideo";

interface ExperienceModalProps {
  experience: Experience | null;
  onClose: () => void;
}

export default function ExperienceModal({ experience, onClose }: ExperienceModalProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].packages.modal;
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [showFullGallery, setShowFullGallery] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setCurrentImgIdx(0);
    setActiveVideoIdx(0);
    setShowFullGallery(false);
  }, [experience?.id]);

  // Lock background scroll & close on ESC while modal is open
  useEffect(() => {
    if (!experience) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [experience, onClose]);

  if (!experience || !mounted) return null;

  const images =
    experience.images && experience.images.length > 0 ? experience.images : [experience.image];

  const videoIds =
    experience.videoTestimonial?.videoDriveIds &&
    experience.videoTestimonial.videoDriveIds.length > 0
      ? experience.videoTestimonial.videoDriveIds
      : experience.videoTestimonial?.videoDriveId
      ? [experience.videoTestimonial.videoDriveId]
      : experience.videoDriveId
      ? [experience.videoDriveId]
      : [];

  const handleBooking = () => {
    const text = t.whatsappMessage(experience.title);
    window.open(`https://wa.me/59164030065?text=${encodeURIComponent(text)}`, "_blank");
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/75 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={experience.title}
    >
      <div
        className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-jiwasa-lightgray/50 text-jiwasa-charcoal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white hover:bg-jiwasa-lime-soft text-jiwasa-darkteal shadow-lg hover:scale-105 transition"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Hero Image Viewer — object-contain so NO photo (vertical, square or wide) is ever cropped */}
        <div className="relative h-72 sm:h-[400px] md:h-[460px] w-full bg-jiwasa-darkteal-dark overflow-hidden flex items-center justify-center">
          <Image
            src={images[currentImgIdx]}
            alt={`${experience.title} - foto ${currentImgIdx + 1}`}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-contain p-2 sm:p-3 transition-all duration-300"
          />

          {/* Photo index badge */}
          {images.length > 1 && (
            <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-black/70 px-3 py-1.5 rounded-full text-white text-xs font-semibold">
              <Images className="w-3.5 h-3.5 text-jiwasa-lime" />
              <span>
                {currentImgIdx + 1} / {images.length}
              </span>
            </div>
          )}
        </div>

        {/* Clickable Thumbnail Filmstrip + Toggle Complete Photo Grid */}
        {images.length > 1 && (
          <div className="bg-jiwasa-bg border-b border-jiwasa-lightgray/50 px-5 py-3">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-jiwasa-darkteal">
                {lang === "en"
                  ? `Expedition Gallery (${images.length} photos)`
                  : `Galería de la Expedición (${images.length} fotos)`}
              </span>
              <button
                type="button"
                onClick={() => setShowFullGallery((prev) => !prev)}
                className="text-xs font-bold text-jiwasa-teal hover:text-jiwasa-darkteal transition"
              >
                {showFullGallery
                  ? lang === "en"
                    ? "Compact strip"
                    : "Vista compacta"
                  : lang === "en"
                  ? "View all photos"
                  : "Ver todas en cuadrícula"}
              </button>
            </div>

            {showFullGallery ? (
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 max-h-60 overflow-y-auto pr-1">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentImgIdx(idx)}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition ${
                      currentImgIdx === idx
                        ? "border-jiwasa-lime ring-2 ring-jiwasa-lime/40"
                        : "border-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgUrl.replace("=w1400", "=w300")}
                      alt={`${experience.title} ${idx + 1}`}
                      fill
                      sizes="90px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 overflow-x-auto pb-1.5 thin-scrollbar">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentImgIdx(idx)}
                    className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden shrink-0 border-2 transition ${
                      currentImgIdx === idx
                        ? "border-jiwasa-lime ring-2 ring-jiwasa-lime/40"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgUrl.replace("=w1400", "=w240")}
                      alt={`${experience.title} ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Title & Badges cleanly placed below photo so text never covers the image */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-jiwasa-lime text-white shadow-xs">
                {experience.difficulty}
              </span>
              {experience.altitude && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-jiwasa-teal-soft text-jiwasa-darkteal border border-jiwasa-teal/20">
                  {experience.altitude}
                </span>
              )}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-jiwasa-darkteal leading-tight">
              {experience.title}
            </h3>
            <p className="text-xs sm:text-sm text-jiwasa-charcoal mt-1.5">
              {experience.subtitle}
            </p>
          </div>

          {/* Metadata bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4 border-b border-jiwasa-lightgray/40 text-xs sm:text-sm">
            <div className="flex items-center gap-2 bg-jiwasa-bg p-3 rounded-xl border border-jiwasa-lightgray/40">
              <Clock className="w-4 h-4 text-jiwasa-teal shrink-0" />
              <span>
                <strong>{t.duration}:</strong> {experience.duration}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-jiwasa-bg p-3 rounded-xl border border-jiwasa-lightgray/40">
              <MapPin className="w-4 h-4 text-jiwasa-teal shrink-0" />
              <span>
                <strong>{t.location}:</strong> {experience.location}
              </span>
            </div>
            {experience.altitude && (
              <div className="flex items-center gap-2 bg-jiwasa-bg p-3 rounded-xl border border-jiwasa-lightgray/40">
                <MountainSnow className="w-4 h-4 text-jiwasa-teal shrink-0" />
                <span>
                  <strong>{t.altitude}:</strong> {experience.altitude}
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-jiwasa-teal mb-2">
              {t.descTitle}
            </h4>
            <p className="text-jiwasa-charcoal text-sm sm:text-base leading-relaxed">
              {experience.description}
            </p>
          </div>

          {/* Highlights */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-jiwasa-teal mb-2">
              {t.highlightsTitle}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {experience.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-jiwasa-charcoal bg-jiwasa-lime-soft p-2.5 rounded-xl border border-jiwasa-lime/30"
                >
                  <CheckCircle2 className="w-4 h-4 text-jiwasa-forest shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What's included */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-jiwasa-teal mb-2">
              {t.includesTitle}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {experience.includes.map((inc, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs text-jiwasa-charcoal bg-jiwasa-bg p-2.5 rounded-xl border border-jiwasa-lightgray/40"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-jiwasa-teal shrink-0" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* REQ-08: Inline Autoplay Video Testimonials directly from Google Drive */}
          {videoIds.length > 0 && (
            <div className="p-5 rounded-2xl bg-jiwasa-forest-soft border border-jiwasa-lime/40">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-jiwasa-teal text-white">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-jiwasa-darkteal">
                      {t.videoTestimonialTitle}
                    </h4>
                    <p className="text-[11px] text-jiwasa-charcoal">
                      {lang === "en"
                        ? "Playing automatically right here"
                        : "Reproducción automática directa en esta ventana"}
                    </p>
                  </div>
                </div>

                {videoIds.length > 1 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {videoIds.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveVideoIdx(idx)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                          activeVideoIdx === idx
                            ? "bg-jiwasa-teal text-white shadow-xs"
                            : "bg-white text-jiwasa-darkteal hover:bg-jiwasa-lime-soft border border-jiwasa-lightgray/60"
                        }`}
                      >
                        Video {idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-white p-4 rounded-xl border border-jiwasa-lightgray/50 shadow-xs">
                <div className="sm:col-span-6">
                  <InlineAutoplayVideo
                    driveId={videoIds[activeVideoIdx]}
                    aspectClass="w-full aspect-[4/5] sm:aspect-video rounded-xl"
                    showControls
                    startMuted
                    forcePlay
                    title={`${experience.title} - Video ${activeVideoIdx + 1}`}
                  />
                </div>

                {experience.videoTestimonial && (
                  <div className="sm:col-span-6">
                    <div className="flex items-center gap-1 text-amber-500 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm italic text-jiwasa-charcoal leading-relaxed">
                      &quot;{experience.videoTestimonial.quote}&quot;
                    </p>
                    <p className="text-xs font-bold text-jiwasa-darkteal mt-3">
                      {experience.videoTestimonial.touristName}{" "}
                      <span className="font-normal text-jiwasa-charcoal">
                        • {experience.videoTestimonial.country}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-jiwasa-lightgray/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-jiwasa-charcoal">
              <AlertCircle className="w-4 h-4 text-jiwasa-teal shrink-0" />
              <span>{t.groupNote}</span>
            </div>

            <button
              type="button"
              onClick={handleBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-jiwasa-teal hover:bg-jiwasa-darkteal text-white font-bold px-7 py-3 rounded-full shadow-md hover:shadow-lg transition text-sm"
            >
              <MessageCircle className="w-4 h-4 text-jiwasa-lime" />
              <span>{t.requestInfoBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
