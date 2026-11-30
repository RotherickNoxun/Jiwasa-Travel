"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  Clock,
  MapPin,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
  MountainSnow,
  Sparkles,
} from "lucide-react";
import { Experience } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

interface ExperienceModalProps {
  experience: Experience | null;
  onClose: () => void;
}

export default function ExperienceModal({ experience, onClose }: ExperienceModalProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].packages.modal;
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  if (!experience) return null;

  const images = experience.images && experience.images.length > 0 ? experience.images : [experience.image];

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev + 1) % images.length);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleBooking = () => {
    const text = t.whatsappMessage(experience.title);
    window.open(`https://wa.me/59164030065?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-jiwasa-darkteal-dark/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-jiwasa-lightgray/50 text-jiwasa-charcoal">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 hover:bg-white text-jiwasa-darkteal shadow-md hover:scale-105 transition"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Carousel Header - REQ-07 */}
        <div className="relative h-72 sm:h-80 w-full bg-jiwasa-darkteal overflow-hidden group">
          <Image
            src={images[currentImgIdx]}
            alt={`${experience.title} - foto ${currentImgIdx + 1}`}
            fill
            className="object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-jiwasa-darkteal/95 via-jiwasa-darkteal/40 to-transparent" />

          {/* Carousel Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevImg}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal text-white flex items-center justify-center backdrop-blur-sm transition"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImg}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal text-white flex items-center justify-center backdrop-blur-sm transition"
                aria-label="Foto siguiente"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dots indicator */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold">
                <span>{currentImgIdx + 1} / {images.length}</span>
              </div>
            </>
          )}

          {/* Bottom Title Bar */}
          <div className="absolute bottom-4 left-6 right-6 text-white z-10">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-jiwasa-lime text-jiwasa-darkteal shadow-sm">
                {experience.difficulty}
              </span>
              {experience.altitude && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white border border-white/30">
                  {experience.altitude}
                </span>
              )}
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold leading-tight drop-shadow-md">
              {experience.title}
            </h3>
            <p className="text-xs sm:text-sm text-jiwasa-lightgray font-light mt-1">
              {experience.subtitle}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Metadata bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4 border-b border-jiwasa-lightgray/40 text-xs sm:text-sm">
            <div className="flex items-center gap-2 bg-jiwasa-bg p-3 rounded-xl border border-jiwasa-lightgray/40">
              <Clock className="w-4 h-4 text-jiwasa-teal shrink-0" />
              <span><strong>{t.duration}:</strong> {experience.duration}</span>
            </div>
            <div className="flex items-center gap-2 bg-jiwasa-bg p-3 rounded-xl border border-jiwasa-lightgray/40">
              <MapPin className="w-4 h-4 text-jiwasa-teal shrink-0" />
              <span><strong>{t.location}:</strong> {experience.location}</span>
            </div>
            {experience.altitude && (
              <div className="flex items-center gap-2 bg-jiwasa-bg p-3 rounded-xl border border-jiwasa-lightgray/40">
                <MountainSnow className="w-4 h-4 text-jiwasa-teal shrink-0" />
                <span><strong>{t.altitude}:</strong> {experience.altitude}</span>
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
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-jiwasa-charcoal bg-jiwasa-lime-soft/40 p-2.5 rounded-xl border border-jiwasa-lime/30">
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
                <div key={idx} className="flex items-center gap-2 text-xs text-jiwasa-charcoal bg-jiwasa-bg p-2.5 rounded-xl border border-jiwasa-lightgray/40">
                  <div className="w-1.5 h-1.5 rounded-full bg-jiwasa-teal shrink-0" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* REQ-08: Video Testimonial from Tourist */}
          {experience.videoTestimonial && (
            <div className="p-5 rounded-2xl bg-gradient-to-br from-jiwasa-forest-soft to-jiwasa-bg border border-jiwasa-lime/40">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 rounded-lg bg-jiwasa-teal text-white">
                  <Play className="w-3.5 h-3.5 fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-jiwasa-darkteal">
                    {t.videoTestimonialTitle}
                  </h4>
                  <p className="text-[11px] text-jiwasa-charcoal">
                    {t.verifiedTourist}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-xl border border-jiwasa-lightgray/50 shadow-xs">
                {/* Video thumbnail with play button */}
                <div
                  onClick={() => setIsVideoPlaying(true)}
                  className="relative w-full sm:w-44 h-28 rounded-lg overflow-hidden shrink-0 group cursor-pointer shadow-sm"
                >
                  <Image
                    src={experience.videoTestimonial.videoThumbnail}
                    alt={experience.videoTestimonial.touristName}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-jiwasa-lime text-jiwasa-darkteal flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-jiwasa-darkteal ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Tourist quote */}
                <div className="flex-1">
                  <div className="flex items-center gap-1 text-amber-500 mb-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm italic text-jiwasa-charcoal leading-relaxed">
                    &quot;{experience.videoTestimonial.quote}&quot;
                  </p>
                  <p className="text-xs font-bold text-jiwasa-darkteal mt-2">
                    {experience.videoTestimonial.touristName}{" "}
                    <span className="font-normal text-jiwasa-charcoal">
                      ({experience.videoTestimonial.country})
                    </span>
                  </p>
                </div>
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
              onClick={handleBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-jiwasa-teal hover:bg-jiwasa-darkteal text-white font-bold px-7 py-3 rounded-full shadow-md hover:shadow-lg transition text-sm"
            >
              <MessageCircle className="w-4 h-4 text-jiwasa-lime" />
              <span>{t.requestInfoBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
