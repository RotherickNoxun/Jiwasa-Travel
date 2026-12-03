"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";
import { driveImage, driveVideo, driveVideoPreview } from "@/lib/driveMedia";

interface InlineAutoplayVideoProps {
  driveId: string;
  posterImageId?: string;
  className?: string;
  aspectClass?: string;
  showControls?: boolean;
  startMuted?: boolean;
  forcePlay?: boolean;
  title?: string;
}

/**
 * Streams a Google Drive MP4 video directly inline on the same page with automatic playback
 * when visible in the viewport (muted by default for browser autoplay policy compliance,
 * with a clean one-click unmute button and automatic iframe fallback on error).
 */
export default function InlineAutoplayVideo({
  driveId,
  posterImageId,
  className = "",
  aspectClass = "aspect-[9/16]",
  showControls = false,
  startMuted = true,
  forcePlay = false,
  title = "Jiwasa Travel Video",
}: InlineAutoplayVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(startMuted);
  const [isPlaying, setIsPlaying] = useState(false);
  const [useIframeFallback, setUseIframeFallback] = useState(false);

  const src = driveVideo(driveId);
  const poster = posterImageId ? driveImage(posterImageId, 800) : undefined;

  useEffect(() => {
    setUseIframeFallback(false);
  }, [driveId]);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container || useIframeFallback) return;

    if (forcePlay) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          video.muted = true;
          setIsMuted(true);
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => {});
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [driveId, forcePlay, useIframeFallback]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-jiwasa-darkteal-dark ${aspectClass} ${className}`}
    >
      {useIframeFallback ? (
        <iframe
          src={driveVideoPreview(driveId)}
          title={title}
          allow="autoplay; fullscreen"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      ) : (
        <>
          <video
            ref={videoRef}
            key={driveId}
            src={src}
            poster={poster}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            controls={showControls}
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setUseIframeFallback(true)}
            className="w-full h-full object-cover"
          />

          {/* Compact overlay controls when native controls are hidden */}
          {!showControls && (
            <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="w-8 h-8 rounded-full bg-black/65 hover:bg-jiwasa-teal text-white flex items-center justify-center border border-white/25 transition shadow-md"
                aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5 fill-white" />
                )}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-black/65 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal text-white text-[11px] font-bold border border-white/25 transition shadow-md"
                aria-label={isMuted ? "Activar sonido" : "Silenciar"}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Audio</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">On</span>
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
