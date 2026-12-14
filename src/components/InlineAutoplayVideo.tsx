"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";
import { driveImage, driveVideo, driveVideoPreview } from "@/lib/driveMedia";

interface InlineAutoplayVideoProps {
  driveId: string;
  posterImageId?: string;
  posterUrl?: string;
  transparentUntilReady?: boolean;
  className?: string;
  aspectClass?: string;
  showControls?: boolean;
  startMuted?: boolean;
  forcePlay?: boolean;
  title?: string;
}

/**
 * Streams a Google Drive MP4 video through the same-origin Edge range route (/api/drive-video/[id])
 * so browsers allow true native HTML5 inline autoplay without Cross-Origin-Resource-Policy blocks.
 */
export default function InlineAutoplayVideo({
  driveId,
  posterImageId,
  posterUrl,
  transparentUntilReady = false,
  className = "",
  aspectClass = "aspect-[9/16]",
  showControls = false,
  startMuted = true,
  forcePlay = false,
  title = "Jiwasa Travel Video",
}: InlineAutoplayVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVisibleRef = useRef<boolean>(forcePlay);
  const [isMuted, setIsMuted] = useState(startMuted);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [useIframeFallback, setUseIframeFallback] = useState(false);

  const src = driveVideo(driveId);
  const poster = posterUrl || (posterImageId ? driveImage(posterImageId, 800) : undefined);

  useEffect(() => {
    setUseIframeFallback(false);
    setHasFirstFrame(false);
  }, [driveId]);

  const attemptAutoplay = useCallback(() => {
    const video = videoRef.current;
    if (!video || useIframeFallback) return;

    // Fix React 18 muted attribute quirk so Chrome/Safari always allow instant autoplay
    if (isMuted) {
      video.defaultMuted = true;
      video.muted = true;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // If unmuted autoplay was rejected by browser policy, mute and autoplay immediately
          video.defaultMuted = true;
          video.muted = true;
          setIsMuted(true);
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        });
    }
  }, [isMuted, useIframeFallback]);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container || useIframeFallback) return;

    video.defaultMuted = true;
    video.muted = isMuted;

    if (forcePlay) {
      isVisibleRef.current = true;
      attemptAutoplay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            attemptAutoplay();
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [driveId, forcePlay, isMuted, useIframeFallback, attemptAutoplay]);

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
      className={`relative overflow-hidden ${
        transparentUntilReady ? "bg-transparent" : "bg-jiwasa-darkteal-dark"
      } ${aspectClass} ${className}`}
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
            poster={transparentUntilReady ? undefined : poster}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            controls={showControls}
            preload="auto"
            onLoadedData={() => {
              if (isVisibleRef.current || forcePlay) attemptAutoplay();
            }}
            onCanPlay={() => {
              if ((isVisibleRef.current || forcePlay) && videoRef.current?.paused) {
                attemptAutoplay();
              }
            }}
            onPlaying={() => {
              setIsPlaying(true);
              setHasFirstFrame(true);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setUseIframeFallback(true)}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              transparentUntilReady && !hasFirstFrame ? "opacity-0" : "opacity-100"
            }`}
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
