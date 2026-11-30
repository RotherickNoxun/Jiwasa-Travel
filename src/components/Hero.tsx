"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  MessageCircle,
  Play,
  TreePine,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/jiwasaData";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import VideoModal from "./VideoModal";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1518457607834-6e8d80c183c5?q=80&w=2000&auto=format&fit=crop", // Yungas & Cotapata
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop", // Cordillera Real
  "https://images.unsplash.com/photo-1544979590-37e9b47eb705?q=80&w=2000&auto=format&fit=crop", // Senda Verde Wildlife
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const { lang } = useLanguage();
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

  return (
    <>
      <section
        id="inicio"
        className="relative min-h-[92vh] flex items-center justify-center bg-jiwasa-darkteal overflow-hidden"
      >
        {/* Background Slideshow with Smooth Crossfade & Ken Burns Zoom */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1.05 }}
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
          <div className="absolute inset-0 bg-gradient-to-t from-jiwasa-darkteal/85 via-black/30 to-black/35 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-r from-jiwasa-darkteal/80 via-jiwasa-darkteal/40 to-transparent z-[1]" />
        </div>

        {/* Content with high contrast */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white w-full">
          <div className="max-w-3xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-jiwasa-darkteal/70 backdrop-blur-md border border-white/25 text-jiwasa-lime text-xs sm:text-sm font-semibold tracking-wide mb-6 shadow-sm"
            >
              <TreePine className="w-4 h-4 text-jiwasa-lime" />
              <span>{slides[currentSlide].tag}</span>
            </motion.div>

            {/* Main Title - REQ-03: Solid white typography without washed-out gradient */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.14] mb-6 text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]"
            >
              {t.titlePrefix}{" "}
              <span className="text-white underline decoration-jiwasa-lime decoration-4 underline-offset-8 drop-shadow-md">
                {t.titleHighlight}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-xl text-white font-normal leading-relaxed mb-8 max-w-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            >
              {t.subtitle}
            </motion.p>

            {/* Action Buttons with High Contrast - REQ-03 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12"
            >
              <Link
                href="#destinos"
                className="inline-flex items-center justify-center gap-2.5 bg-jiwasa-lime hover:bg-jiwasa-lime-hover text-jiwasa-darkteal font-bold px-7 py-3.5 rounded-full shadow-jiwasa transition-all transform hover:-translate-y-0.5 text-sm sm:text-base whitespace-nowrap"
              >
                <Compass className="w-5 h-5 text-jiwasa-darkteal" />
                <span>{t.exploreBtn}</span>
              </Link>

              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/40 backdrop-blur-md font-semibold px-6 py-3.5 rounded-full transition-all text-sm sm:text-base group whitespace-nowrap shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-jiwasa-lime text-jiwasa-darkteal flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-jiwasa-darkteal ml-0.5" />
                </div>
                <span className="text-white">{t.videoBtn}</span>
              </button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-white hover:text-jiwasa-lime font-bold text-sm py-2 px-3 transition whitespace-nowrap drop-shadow"
              >
                <MessageCircle className="w-4 h-4 text-jiwasa-lime" />
                <span>{t.whatsappBtn}</span>
              </a>
            </motion.div>

            {/* Slide Navigation Controls */}
            <div className="flex items-center gap-3 pt-2">
              <button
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
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      currentSlide === idx ? "w-8 bg-jiwasa-lime" : "w-2 bg-white/50"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button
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
