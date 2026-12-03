"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  MessageCircle,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/jiwasaData";
import { useLanguage } from "@/context/LanguageContext";
import { useNavigation } from "@/context/NavigationContext";
import { TRANSLATIONS } from "@/data/translations";
import VideoModal from "./VideoModal";

const HERO_IMAGES = [
  "https://lh3.googleusercontent.com/d/1_omtGr21f0eSJemnlFQYF7waVeOC1CJG=w2000", // Yungas & Cotapata waterfalls
  "https://lh3.googleusercontent.com/d/1H0-fDlc3ycQk62MnjKjDmxOgvzrgvfhj=w2000", // Charquini Emerald Lagoon & Cordillera Real
  "https://lh3.googleusercontent.com/d/1wujeHVS5dyn7CsdpWaKr4zlL_ZG9T4gJ=w2000", // Senda Verde Wildlife Sanctuary Jaguar
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const { lang } = useLanguage();
  const { setActiveTab } = useNavigation();
  const t = TRANSLATIONS[lang].hero;

  const slides = t.slides.map((s, idx) => ({
    ...s,
    image: HERO_IMAGES[idx],
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  // Shortened lead sentence for mobile so the hero photograph gets generous breathing room
  const mobileSubtitle =
    lang === "en"
      ? "A journey of adventure, discovery, and commitment to wildlife."
      : "Un camino de aventura, descubrimiento y compromiso con la vida silvestre.";

  return (
    <>
      <section
        id="inicio"
        className="relative min-h-[calc(100svh-62px)] lg:min-h-[calc(100vh-68px)] flex items-end sm:items-center justify-center bg-jiwasa-darkteal overflow-hidden"
      >
        {/* Background Slideshow with Smooth Crossfade & Ken Burns Zoom */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 1, scale: 1.04 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={slides[currentSlide].image}
                alt={slides[currentSlide].caption}
                fill
                priority
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Translucent cinematic gradients allowing photography to shine */}
          <div className="absolute inset-0 bg-gradient-to-t from-jiwasa-darkteal/90 via-jiwasa-darkteal/35 to-black/20 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-r from-jiwasa-darkteal/75 via-jiwasa-darkteal/30 to-transparent z-[1]" />
        </div>

        {/* Content with high contrast */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-28 pb-10 sm:py-16 text-white w-full">
          <div className="max-w-3xl">
            {/* Mobile-only floating round Play button over the photo (Proposal 7) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="sm:hidden mb-6"
            >
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                aria-label={t.videoBtn}
                className="w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border-2 border-white/85 flex items-center justify-center shadow-lg active:scale-95 transition"
              >
                <Play className="w-6 h-6 text-white fill-white ml-0.5" />
              </button>
            </motion.div>

            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-jiwasa-darkteal/65 backdrop-blur-md border border-white/25 text-white/95 text-xs sm:text-sm font-medium tracking-wide mb-4 sm:mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-jiwasa-lime shrink-0" />
              <span>{slides[currentSlide].tag}</span>
            </motion.div>

            {/* Main Title - REQ-03: Solid white typography without gradient */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-4 sm:mb-6 text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]"
            >
              {t.titlePrefix}{" "}
              <span className="text-white">{t.titleHighlight}</span>
            </motion.h1>

            {/* Subtitle: concise on mobile, full on desktop */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="text-sm sm:hidden text-white/95 font-normal leading-relaxed mb-6 drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
            >
              {mobileSubtitle}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="hidden sm:block text-lg lg:text-xl text-white/95 font-normal leading-relaxed mb-8 max-w-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
            >
              {t.subtitle}
            </motion.p>

            {/* Action Buttons: 2 clean buttons on mobile (Explore + WhatsApp), plus Video button on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-12"
            >
              <Link
                href="#destinos"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab("destinos");
                }}
                className="inline-flex items-center justify-center gap-2 bg-jiwasa-lime hover:bg-jiwasa-lime-hover text-white font-bold px-6 sm:px-7 py-3.5 rounded-full shadow-jiwasa transition-all transform hover:-translate-y-0.5 text-sm sm:text-base whitespace-nowrap"
              >
                <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                <span>{t.exploreBtn}</span>
              </Link>

              {/* Desktop Video Button (on mobile it's the round Play button over the photo) */}
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                className="hidden sm:inline-flex items-center justify-center gap-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/40 backdrop-blur-md font-semibold px-6 py-3.5 rounded-full transition-all text-sm sm:text-base group whitespace-nowrap shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-jiwasa-lime text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                </div>
                <span className="text-white">{t.videoBtn}</span>
              </button>

              {/* WhatsApp Directo: clean pill outline button on mobile, sleek link/outline on desktop */}
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-jiwasa-darkteal/50 hover:bg-jiwasa-darkteal/80 sm:bg-transparent sm:hover:bg-white/10 text-white border border-white/75 sm:border-white/30 backdrop-blur-sm font-semibold text-sm sm:text-base py-3.5 sm:py-3 px-6 rounded-full transition whitespace-nowrap shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-jiwasa-lime shrink-0" />
                <span>{t.whatsappBtn}</span>
              </a>
            </motion.div>

            {/* Slide Navigation Controls */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={prevSlide}
                className="p-1.5 rounded-full bg-white/15 hover:bg-white/30 text-white transition"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      currentSlide === idx ? "w-8 bg-jiwasa-lime" : "w-2 bg-white/50"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={nextSlide}
                className="p-1.5 rounded-full bg-white/15 hover:bg-white/30 text-white transition"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-white/90 font-medium ml-2 hidden sm:inline">
                {slides[currentSlide].caption}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </>
  );
}
