'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

interface ServiceHeroVideoProps {
  videoUrl?: string;
  poster: string;
  title: string;
  serviceName: string;
  suburbText?: string;
}

export default function ServiceHeroVideo({
  videoUrl,
  poster,
  title,
  serviceName,
  suburbText = 'Servicing All 97 Townsville & Thuringowa Suburbs',
}: ServiceHeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen().catch(() => {});
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  if (!videoUrl || hasError) {
    return (
      <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
        <Image
          src={poster}
          alt={title}
          fill
          priority
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051c0e]/85 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#7cc043] block">
            Certified Queensland Arborists
          </span>
          <p className="text-white font-heading font-extrabold text-lg mt-1">{suburbText}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[320px] sm:h-[400px] lg:h-[460px] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 group bg-black"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src={videoUrl}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="w-full h-full object-cover select-none"
      />

      {/* Top Badge: Verified Field Footage */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-[#051c0e]/80 backdrop-blur-md border border-[#7cc043]/40 rounded-full px-3 py-1.5 shadow-lg">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7cc043] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7cc043]"></span>
        </span>
        <span className="text-[11px] font-extrabold text-white tracking-wide uppercase font-sans">
          Real Townsville Job Footage
        </span>
      </div>

      {/* Top-Right Quick Controls: Sound & Fullscreen */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
          className="flex items-center gap-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 rounded-full px-2.5 py-1.5 text-white text-xs font-semibold shadow-md transition-all hover:scale-105 active:scale-95"
        >
          {isMuted ? (
            <>
              <svg className="w-4 h-4 text-[#7cc043]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
              <span className="text-[10px] hidden sm:inline">Unmute</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4 text-[#7cc043]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
              </svg>
              <span className="text-[10px] hidden sm:inline">Mute</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'View full screen'}
          className="bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 rounded-full p-1.5 text-white shadow-md transition-all hover:scale-105 active:scale-95"
        >
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
            />
          </svg>
        </button>
      </div>

      {/* Play / Pause Overlay Toggle */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
        className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors z-[5]"
      >
        {!isPlaying && (
          <div className="bg-[#7cc043] text-white rounded-full p-4 shadow-2xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center">
            <svg className="w-8 h-8 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        )}
      </button>

      {/* Subtle Bottom Gradient Overlay with Information */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#051c0e]/95 via-[#051c0e]/50 to-transparent z-[6]" />

      <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-[7] flex items-end justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#7cc043] block drop-shadow">
            Certified Queensland Arborists
          </span>
          <p className="text-white font-heading font-extrabold text-base sm:text-lg mt-0.5 drop-shadow">
            {suburbText}
          </p>
        </div>

        {/* Small Play/Pause indicator icon button */}
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-all"
          >
            {isPlaying ? (
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
