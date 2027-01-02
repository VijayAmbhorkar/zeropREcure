import { useCallback, useEffect, useRef, useState } from "react";

export function useSmartSwiperAutoplay({ reducedMotion = false } = {}) {
  const swiperRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);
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
    setSwiperInstance(swiper);
  }, []);

  useEffect(() => {
    if (!swiperInstance || !prevEl || !nextEl) return;
    if (
      swiperInstance.params.navigation &&
      typeof swiperInstance.params.navigation !== "boolean"
    ) {
      swiperInstance.params.navigation.prevEl = prevEl;
      swiperInstance.params.navigation.nextEl = nextEl;
    }
    swiperInstance.navigation?.destroy?.();
    swiperInstance.navigation?.init?.();
    swiperInstance.navigation?.update?.();
  }, [swiperInstance, prevEl, nextEl]);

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
    prevEl,
    nextEl,
    setPrevEl,
    setNextEl,
    handleSwiperInit,
    handleSlideChange,
    handleVideoPlay,
    handleVideoStop,
    handlePointerEnter,
    handlePointerLeave,
  };
}
