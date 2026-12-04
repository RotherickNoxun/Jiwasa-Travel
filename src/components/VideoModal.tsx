"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DRIVE_VIDEOS } from "@/lib/driveMedia";
import { useLanguage } from "@/context/LanguageContext";
import InlineAutoplayVideo from "./InlineAutoplayVideo";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDriveId?: string;
  title?: string;
}

const FEATURED_REEL_IDS = [
  "1nUwg27b_FJM86vlne0pD2N4z_u5u1lBL", // Senda Verde
  "1hafT08hHg5F1Rn5bnCdFxqx36HbtIlIQ", // Vuelo Mágico
  "1Z3h2VfcuK0yCMneN1TBye9AzFuw5z7QQ", // Guardaparque Cotapata
  "1BmYfyDudHhFHLjS--YCMd9S4qOXpaOpZ", // Ruta del Café
];

export default function VideoModal({
  isOpen,
  onClose,
  initialDriveId = FEATURED_REEL_IDS[0],
  title,
}: VideoModalProps) {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState(initialDriveId);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setSelectedId(initialDriveId);
  }, [initialDriveId, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const featuredVideos = FEATURED_REEL_IDS.map((id) =>
    DRIVE_VIDEOS.find((v) => v.id === id)
  ).filter(Boolean);

  const activeVideo = DRIVE_VIDEOS.find((v) => v.id === selectedId) || DRIVE_VIDEOS[0];

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 16 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl bg-jiwasa-darkteal-dark rounded-2xl overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-black/40 border-b border-white/10 text-white">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-jiwasa-lime animate-pulse" />
                <h3 className="text-xs sm:text-sm font-semibold tracking-wide">
                  {title ||
                    (lang === "en"
                      ? `Jiwasa Travel • ${activeVideo.tourLabel.en}`
                      : `Jiwasa Travel • ${activeVideo.tourLabel.es}`)}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition focus:outline-none"
                aria-label="Cerrar video"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inline Autoplay Drive Video Player */}
            <div className="w-full bg-black flex items-center justify-center">
              <InlineAutoplayVideo
                driveId={activeVideo.id}
                posterImageId={activeVideo.posterImageId}
                aspectClass="w-full max-h-[65vh] aspect-video"
                showControls
                startMuted={false}
                forcePlay
                title={activeVideo.caption[lang]}
              />
            </div>

            {/* Tour Video Selector Pills */}
            <div className="px-5 py-3 bg-black/30 border-t border-white/10 flex flex-wrap items-center gap-2">
              {featuredVideos.map((vid) => {
                if (!vid) return null;
                const isActive = vid.id === activeVideo.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setSelectedId(vid.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                      isActive
                        ? "bg-jiwasa-lime text-white"
                        : "bg-white/10 text-white/80 hover:bg-white/20"
                    }`}
                  >
                    {vid.tourLabel[lang]}
                  </button>
                );
              })}
            </div>

            {/* Sub-bar with conservation message */}
            <div className="px-5 py-3 bg-black/50 text-xs text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-jiwasa-lime shrink-0" />
                <span>
                  {lang === "en"
                    ? "Real expedition footage recorded respecting wildlife welfare and protected area standards."
                    : "Imágenes reales de expediciones capturadas respetando el bienestar animal y las áreas protegidas."}
                </span>
              </div>
              <span className="text-jiwasa-lime font-semibold whitespace-nowrap">Jiwasa Travel</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
