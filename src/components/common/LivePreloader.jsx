import { useCallback, useEffect, useRef, useState } from "react";
import preloaderVideo from "../../assets/videos/preloader.mp4";

export default function LivePreloader({ appReady = false, compact = false }) {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    if (
      typeof video.canPlayType !== "function" ||
      !video.canPlayType("video/mp4")
    ) {
      setVideoFailed(true);
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Keep trying once network/media buffers recover; fallback only on hard error
          if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
            setVideoFailed(true);
          }
        });
      }
    };

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      attemptPlay();
    } else {
      video.load();
      attemptPlay();
    }
  }, [videoFailed]);

  useEffect(() => {
    const visible = compact || !appReady;
    if (!visible) return;

    startPlayback();

    const handleOnline = () => {
      setVideoFailed(false);
      requestAnimationFrame(() => startPlayback());
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        startPlayback();
      }
    };

    window.addEventListener("online", handleOnline);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("online", handleOnline);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [appReady, compact, startPlayback]);

  const visible = compact || !appReady;
  if (!visible) return null;

  return (
    <div
      className={`live-preloader${compact ? " live-preloader--compact" : ""}`}
      aria-hidden="true"
    >
      <div className="live-preloader__content">
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="live-preloader__video"
            src={preloaderVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
            onCanPlay={startPlayback}
            onStalled={startPlayback}
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <span className="live-preloader__spinner" />
        )}
      </div>
    </div>
  );
}