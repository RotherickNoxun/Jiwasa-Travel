"use client";

import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  X,
  Clock,
  MapPin,
  CheckCircle2,
  Check,
  MessageCircle,
  Play,
  Star,
  MountainSnow,
  Images,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { Experience } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import InlineAutoplayVideo from "./InlineAutoplayVideo";

interface ExperienceModalProps {
  experience: Experience | null;
  onClose: () => void;
}

// Module-level cache of already-fetched CDN URLs so reopening a tour or revisiting photos is 0ms
const preloadedImageUrls = new Set<string>();

function resizeDriveUrl(url: string, width: number): string {
  if (!url.includes("googleusercontent.com")) return url;
  return /=w\d+$/.test(url) ? url.replace(/=w\d+$/, `=w${width}`) : `${url}=w${width}`;
}

function warmImage(url: string): Promise<void> {
  if (preloadedImageUrls.has(url)) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => {
      preloadedImageUrls.add(url);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = url;
  });
}

export default function ExperienceModal({ experience, onClose }: ExperienceModalProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].packages.modal;
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [displayedImgIdx, setDisplayedImgIdx] = useState(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const images = useMemo(
    () =>
      experience?.images && experience.images.length > 0
        ? experience.images
        : experience
        ? [experience.image]
        : [],
    [experience]
  );

  useEffect(() => {
    setCurrentImgIdx(0);
    setDisplayedImgIdx(0);
    setActiveVideoIdx(0);
    setShowAllGrid(false);
  }, [experience?.id]);

  // Swap displayed image only once the target image is ready (zero blank frames) + preload neighbors
  useEffect(() => {
    if (!experience || images.length === 0) return;
    let cancelled = false;

    const targetUrl = images[currentImgIdx];
    if (preloadedImageUrls.has(targetUrl)) {
      setDisplayedImgIdx(currentImgIdx);
    } else {
      warmImage(targetUrl).then(() => {
        if (!cancelled) setDisplayedImgIdx(currentImgIdx);
      });
    }

    // Immediately preload adjacent photos (+1, -1, +2, -2) for instant arrow navigation
    if (images.length > 1) {
      const neighborOffsets = [1, -1, 2, -2];
      neighborOffsets.forEach((offset) => {
        const idx = (currentImgIdx + offset + images.length) % images.length;
        warmImage(images[idx]);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [experience, images, currentImgIdx]);

  // Background-warm the remaining gallery photos (max 15) right after modal opens
  useEffect(() => {
    if (!experience || images.length <= 1) return;
    const timer = window.setTimeout(() => {
      images.forEach((url) => {
        warmImage(url);
        warmImage(resizeDriveUrl(url, 240));
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [experience, images]);

  // Lock background scroll & support ESC / Left / Right keyboard navigation
  useEffect(() => {
    if (!experience) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && images.length > 1) {
        setCurrentImgIdx((prev) => (prev + 1) % images.length);
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setCurrentImgIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [experience, onClose, images.length]);

  if (!experience || !mounted) return null;

  const safeDisplayedIdx = displayedImgIdx < images.length ? displayedImgIdx : 0;
  const displayedUrl = images[safeDisplayedIdx];
  const isImgLoading = displayedImgIdx !== currentImgIdx;

  const handlePrevPhoto = () =>
    setCurrentImgIdx((prev) => (prev - 1 + images.length) % images.length);
  const handleNextPhoto = () =>
    setCurrentImgIdx((prev) => (prev + 1) % images.length);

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

  // Show 5 crisp preview tiles cleanly without horizontal scrollbar; 5th tile acts as "+N fotos" trigger when >5
  const maxPreviewTiles = 5;
  const hasMorePhotos = images.length > maxPreviewTiles;
  const previewIndices = images.slice(0, maxPreviewTiles).map((_, i) => i);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-5 bg-black/75 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={experience.title}
    >
      <div
        className="relative bg-white rounded-3xl max-w-6xl w-full max-h-[92vh] lg:h-[86vh] overflow-hidden shadow-2xl border border-slate-200/80 text-jiwasa-charcoal flex flex-col lg:grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button (top-right, always accessible) */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-white hover:bg-jiwasa-teal hover:text-white text-jiwasa-darkteal shadow-md border border-slate-200 flex items-center justify-center transition"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN (6 cols on desktop): Editorial Photo Stage + Clean Bento Strip */}
        <div className="lg:col-span-6 bg-[#f3f7f6] border-b lg:border-b-0 lg:border-r border-slate-200/80 p-4 sm:p-5 flex flex-col justify-between gap-3.5 shrink-0 lg:h-full lg:overflow-hidden">
          {showAllGrid ? (
            /* Full Photo Grid View inside left panel */
            <div className="flex flex-col h-[340px] sm:h-[420px] lg:h-full">
              <div className="flex items-center justify-between mb-3 pr-10 lg:pr-0">
                <button
                  type="button"
                  onClick={() => setShowAllGrid(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-jiwasa-darkteal hover:text-jiwasa-teal bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-2xs transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{lang === "en" ? "Back to photo" : "Volver a la foto"}</span>
                </button>
                <span className="text-xs font-bold text-jiwasa-teal">
                  {images.length} {lang === "en" ? "photos" : "fotos"}
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 overflow-y-auto pr-1 thin-scrollbar flex-1">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCurrentImgIdx(idx);
                      setShowAllGrid(false);
                    }}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition group ${
                      currentImgIdx === idx
                        ? "border-jiwasa-lime ring-2 ring-jiwasa-lime/40"
                        : "border-white hover:border-jiwasa-teal"
                    }`}
                  >
                    <Image
                      src={resizeDriveUrl(imgUrl, 300)}
                      alt={`${experience.title} ${idx + 1}`}
                      fill
                      unoptimized
                      sizes="150px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Main Uncropped Photo Frame with Soft Ambient Photo Backdrop (zero harsh empty bars!) */}
              <div className="relative flex-1 min-h-[240px] sm:min-h-[340px] lg:min-h-0 w-full rounded-2xl overflow-hidden bg-jiwasa-darkteal-dark shadow-md">
                {/* Ambient zoomed backdrop derived from the exact photo so margins harmonize seamlessly */}
                <Image
                  src={resizeDriveUrl(displayedUrl, 240)}
                  alt=""
                  fill
                  unoptimized
                  aria-hidden="true"
                  className="object-cover scale-125 opacity-35 blur-2xl pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-jiwasa-darkteal-dark/35 pointer-events-none" />

                {/* Sharp 100% Uncropped Foreground Photograph (instant direct CDN swap) */}
                <Image
                  src={displayedUrl}
                  alt={`${experience.title} - foto ${safeDisplayedIdx + 1}`}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-contain p-2 sm:p-3 transition-opacity duration-200 drop-shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
                />

                {/* Minimal top-left counter pill */}
                {images.length > 1 && (
                  <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 bg-black/65 text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/15">
                    {isImgLoading ? (
                      <Loader2 className="w-3.5 h-3.5 text-jiwasa-lime animate-spin" />
                    ) : (
                      <Images className="w-3.5 h-3.5 text-jiwasa-lime" />
                    )}
                    <span>
                      {currentImgIdx + 1} / {images.length}
                    </span>
                  </div>
                )}

                {/* Left / Right Navigation Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevPhoto}
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-jiwasa-teal text-white border border-white/25 flex items-center justify-center shadow-lg transition hover:scale-105"
                      aria-label={lang === "en" ? "Previous photo" : "Foto anterior"}
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPhoto}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-jiwasa-teal text-white border border-white/25 flex items-center justify-center shadow-lg transition hover:scale-105"
                      aria-label={lang === "en" ? "Next photo" : "Foto siguiente"}
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Clean 5-Tile Bento Preview Strip (No Ugly Scrollbar!) */}
              {images.length > 1 && (
                <div className="grid grid-cols-5 gap-2 shrink-0">
                  {previewIndices.map((idx, pos) => {
                    const isLastTileWithMore = hasMorePhotos && pos === maxPreviewTiles - 1;
                    const isSelected = currentImgIdx === idx && !isLastTileWithMore;

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (isLastTileWithMore) {
                            setShowAllGrid(true);
                          } else {
                            setCurrentImgIdx(idx);
                          }
                        }}
                        className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition group ${
                          isSelected
                            ? "border-jiwasa-lime ring-2 ring-jiwasa-lime/35"
                            : "border-white hover:border-jiwasa-teal shadow-2xs"
                        }`}
                      >
                        <Image
                          src={resizeDriveUrl(images[idx], 240)}
                          alt={`${experience.title} ${idx + 1}`}
                          fill
                          unoptimized
                          sizes="110px"
                          className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                            isLastTileWithMore ? "brightness-50" : ""
                          }`}
                        />
                        {isLastTileWithMore && (
                          <div className="absolute inset-0 bg-jiwasa-darkteal/65 group-hover:bg-jiwasa-darkteal/50 flex flex-col items-center justify-center text-white transition">
                            <span className="text-sm sm:text-base font-extrabold leading-none">
                              +{images.length - (maxPreviewTiles - 1)}
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-wide mt-0.5 text-jiwasa-lime">
                              {lang === "en" ? "Photos" : "Fotos"}
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* RIGHT COLUMN (6 cols on desktop): Clean Scrollable Editorial Details + Sticky CTA */}
        <div className="lg:col-span-6 flex flex-col flex-1 min-h-0 overflow-hidden bg-white">
          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5 thin-scrollbar">
            {/* Badges + Title */}
            <div className="pr-8">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-jiwasa-lime text-white shadow-2xs">
                  {experience.difficulty}
                </span>
                {experience.altitude && (
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-jiwasa-teal-soft text-jiwasa-darkteal border border-jiwasa-teal/20">
                    {experience.altitude}
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-jiwasa-darkteal leading-snug">
                {experience.title}
              </h3>
              <p className="text-xs sm:text-sm text-jiwasa-charcoal/90 mt-1">
                {experience.subtitle}
              </p>
            </div>

            {/* Compact Metadata Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="flex items-start gap-2 bg-[#f5f9f8] p-3 rounded-xl border border-jiwasa-teal/15">
                <Clock className="w-4 h-4 text-jiwasa-teal shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-jiwasa-teal">
                    {t.duration}
                  </span>
                  <span className="font-semibold text-jiwasa-darkteal">{experience.duration}</span>
                </div>
              </div>
              <div className="flex items-start gap-2 bg-[#f5f9f8] p-3 rounded-xl border border-jiwasa-teal/15">
                <MapPin className="w-4 h-4 text-jiwasa-teal shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-jiwasa-teal">
                    {t.location}
                  </span>
                  <span className="font-semibold text-jiwasa-darkteal">{experience.location}</span>
                </div>
              </div>
              {experience.altitude && (
                <div className="flex items-start gap-2 bg-[#f5f9f8] p-3 rounded-xl border border-jiwasa-teal/15">
                  <MountainSnow className="w-4 h-4 text-jiwasa-teal shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-jiwasa-teal">
                      {t.altitude}
                    </span>
                    <span className="font-semibold text-jiwasa-darkteal">{experience.altitude}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-jiwasa-teal mb-1.5">
                {t.descTitle}
              </h4>
              <p className="text-jiwasa-charcoal text-xs sm:text-sm leading-relaxed">
                {experience.description}
              </p>
            </div>

            {/* Highlights */}
            <div>
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-jiwasa-teal mb-2">
                {t.highlightsTitle}
              </h4>
              <ul className="space-y-2">
                {experience.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-jiwasa-charcoal bg-jiwasa-lime-soft/75 p-2.5 rounded-xl border border-jiwasa-lime/25"
                  >
                    <CheckCircle2 className="w-4 h-4 text-jiwasa-forest shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What's included — complete itemized checklist */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-jiwasa-teal">
                  {t.includesTitle}
                </h4>
                <span className="text-[10px] font-bold text-jiwasa-darkteal bg-jiwasa-teal-soft px-2 py-0.5 rounded-full border border-jiwasa-teal/20">
                  {experience.includes.length}{" "}
                  {lang === "en" ? "items" : "incluidos"}
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {experience.includes.map((inc, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-jiwasa-charcoal bg-[#f7faf9] px-3 py-2 rounded-xl border border-slate-200/80 leading-snug"
                  >
                    <Check className="w-3.5 h-3.5 text-jiwasa-teal shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inline Autoplay Video Testimonials */}
            {videoIds.length > 0 && (
              <div className="p-4 rounded-2xl bg-jiwasa-forest-soft border border-jiwasa-lime/35">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-jiwasa-teal text-white">
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-jiwasa-darkteal">
                      {t.videoTestimonialTitle}
                    </h4>
                  </div>

                  {videoIds.length > 1 && (
                    <div className="flex items-center gap-1 flex-wrap">
                      {videoIds.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveVideoIdx(idx)}
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition ${
                            activeVideoIdx === idx
                              ? "bg-jiwasa-teal text-white"
                              : "bg-white text-jiwasa-darkteal hover:bg-jiwasa-lime-soft border border-slate-200"
                          }`}
                        >
                          Video {idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80 space-y-3">
                  <InlineAutoplayVideo
                    driveId={videoIds[activeVideoIdx]}
                    aspectClass="w-full aspect-video rounded-lg"
                    showControls
                    startMuted
                    forcePlay
                    title={`${experience.title} - Video ${activeVideoIdx + 1}`}
                  />
                  {experience.videoTestimonial && (
                    <div>
                      <div className="flex items-center gap-1 text-amber-500 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-500" />
                        ))}
                      </div>
                      <p className="text-xs italic text-jiwasa-charcoal leading-relaxed">
                        &quot;{experience.videoTestimonial.quote}&quot;
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Footer CTA Bar */}
          <div className="shrink-0 px-5 sm:px-7 py-4 bg-[#f8fbfa] border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-[11px] text-jiwasa-charcoal text-center sm:text-left">
              {t.groupNote}
            </span>
            <button
              type="button"
              onClick={handleBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-jiwasa-teal hover:bg-jiwasa-darkteal text-white font-bold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition text-xs sm:text-sm whitespace-nowrap"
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
