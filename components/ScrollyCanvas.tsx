'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

export default function ScrollyCanvas({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setIsReady(true);
      // Ensure initial frame is correct
      syncVideo(scrollYProgress.get());
    };

    video.addEventListener('canplaythrough', handleCanPlay);
    return () => video.removeEventListener('canplaythrough', handleCanPlay);
  }, []);

  const syncVideo = (progress: number) => {
    const video = videoRef.current;
    if (video && video.duration) {
      // Direct synchronization of video time to scroll progress
      video.currentTime = progress * video.duration;
    }
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    syncVideo(latest);
  });

  return (
    <div className="absolute inset-0 w-full h-full -z-10 bg-[#080808] flex items-center justify-center overflow-hidden">
      {!isReady && (
        <div className="flex flex-col items-center gap-4 z-20">
          <div className="w-10 h-10 border-2 border-[#d4ff00]/20 border-t-[#d4ff00] rounded-full animate-spin" />
        </div>
      )}
      <video
        ref={videoRef}
        src="/sequence/Anush%20intro.mp4"
        className="w-full h-full object-cover"
        muted
        playsInline
        preload="auto"
        style={{
          opacity: isReady ? 1 : 0,
          transition: 'opacity 1s ease-in-out'
        }}
      />
    </div>
  );
}
