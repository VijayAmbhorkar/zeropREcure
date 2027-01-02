import { useCallback, useEffect, useRef } from "react";

export function useSmartSwiperAutoplay({ reducedMotion = false } = {}) {
  const swiperRef = useRef(null);
  const containerRef = useRef(null);
  const isHoveredRef = useRef(false);
  const isVideoPlayingRef = useRef(false);

  const resumeIfAllowed = useCallback(() => {
    const swiper = swiperRef.current;
    if (
      !swiper ||
      reducedMotion ||
      isHoveredRef.current ||
      isVideoPlayingRef.current
    ) {
      return;
    }
    swiper.autoplay?.start?.();
  }, [reducedMotion]);

  const stopAutoplay = useCallback(() => {
    swiperRef.current?.autoplay?.stop?.();
  }, []);

  const pauseAllVideos = useCallback((exceptVideo = null) => {
    const container = containerRef.current;
    if (!container) return;
    const videos = container.querySelectorAll("video");
    videos.forEach((video) => {
      if (video !== exceptVideo && !video.paused) {
        video.pause();
      }
    });
  }, []);

  const handleSwiperInit = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  const handleSlideChange = useCallback(() => {
    pauseAllVideos();
    isVideoPlayingRef.current = false;
    resumeIfAllowed();
  }, [pauseAllVideos, resumeIfAllowed]);

  const handleVideoPlay = useCallback(
    (event) => {
      pauseAllVideos(event.currentTarget);
      isVideoPlayingRef.current = true;
      stopAutoplay();
    },
    [pauseAllVideos, stopAutoplay],
  );

  const handleVideoStop = useCallback(() => {
    const container = containerRef.current;
    const anyPlaying = container
      ? Array.from(container.querySelectorAll("video")).some(
          (video) => !video.paused && !video.ended,
        )
      : false;
    isVideoPlayingRef.current = anyPlaying;
    if (!anyPlaying) {
      resumeIfAllowed();
    }
  }, [resumeIfAllowed]);

  const handlePointerEnter = useCallback(() => {
    isHoveredRef.current = true;
    stopAutoplay();
  }, [stopAutoplay]);

  const handlePointerLeave = useCallback(() => {
    isHoveredRef.current = false;
    resumeIfAllowed();
  }, [resumeIfAllowed]);

  useEffect(() => {
    return () => {
      swiperRef.current = null;
    };
  }, []);

  return {
    containerRef,
    handleSwiperInit,
    handleSlideChange,
    handleVideoPlay,
    handleVideoStop,
    handlePointerEnter,
    handlePointerLeave,
  };
}
