'use client';

import React, { useEffect, useRef } from 'react';

interface BackgroundVideoProps {
  src: string;
  poster?: string;
  className?: string;
}

/**
 * Reliable full-bleed background HTML5 video component.
 * Explicitly enforces muted/playsInline/autoplay properties via DOM refs
 * so mobile Safari and Chrome autoplay consistently without stalling.
 */
export default function BackgroundVideo({
  src,
  poster,
  className = 'h-full w-full object-cover',
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked (e.g., strict Low Power Mode); poster image stays visible
        });
      }
    };

    attemptPlay();
    video.addEventListener('canplay', attemptPlay);
    return () => {
      video.removeEventListener('canplay', attemptPlay);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      className={className}
    />
  );
}
