import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getPickupPath } from "../../data/siteConfig";
import { useInViewOnce } from "../../hooks/useInViewOnce";
import JourneyStepCard from "./JourneyStepCard";

const STEP_DELAYS_MS = [180, 360, 540];

export default function TruckJourneySection({ journey, onRegisterSection }) {
  const { ref: visibilityRef, isVisible } = useInViewOnce({
    threshold: 0.2,
  });

  const [truckImgFailed, setTruckImgFailed] = useState(false);
  const [canTilt, setCanTilt] = useState(false);
  const tiltRef = useRef(null);
  const sectionNodeRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const hoverMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateTiltSupport = () => {
      setCanTilt(hoverMedia.matches && !motionMedia.matches);
    };

    updateTiltSupport();
    hoverMedia.addEventListener("change", updateTiltSupport);
    motionMedia.addEventListener("change", updateTiltSupport);

    return () => {
      hoverMedia.removeEventListener("change", updateTiltSupport);
      motionMedia.removeEventListener("change", updateTiltSupport);
    };
  }, []);

  const setCombinedRef = useCallback(
    (node) => {
      visibilityRef.current = node;
      sectionNodeRef.current = node;
      if (onRegisterSection) {
        onRegisterSection(journey.id, node);
      }
    },
    [journey.id, onRegisterSection, visibilityRef]
  );

  const handleTruckPointerMove = useCallback(
    (event) => {
      if (!canTilt || !tiltRef.current) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const normX = (event.clientX - rect.left) / rect.width - 0.5;
      const normY = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = Number((normX * 12).toFixed(2));
      const rotateX = Number((-normY * 12).toFixed(2));

      tiltRef.current.style.setProperty("--tilt-x", `${rotateX}deg`);
      tiltRef.current.style.setProperty("--tilt-y", `${rotateY}deg`);
      tiltRef.current.classList.add("is-tilting");
    },
    [canTilt]
  );

  const handleTruckPointerLeave = useCallback(() => {
    if (!tiltRef.current) return;
    tiltRef.current.style.setProperty("--tilt-x", "0deg");
    tiltRef.current.style.setProperty("--tilt-y", "0deg");
    tiltRef.current.classList.remove("is-tilting");
  }, []);

  return (
    <article
      id={`journey-${journey.id}`}
      ref={setCombinedRef}
      data-stream-id={journey.id}
      className="pj-journey-block"
      style={{
        "--journey-accent": journey.accentColor,
        "--journey-soft": journey.softBg,
      }}
      aria-labelledby={`journey-heading-${journey.id}`}
    >
      <div className="container">
        <div className="pj-journey-panel">
          <div className="pj-journey-header">
            <span className="pj-stream-pill">
              <span className="pj-stream-pill__dot" aria-hidden="true" />
              {journey.badgeText}
            </span>
            <h2 id={`journey-heading-${journey.id}`} className="pj-journey-title">
              {journey.title}
            </h2>
          </div>

          <div className="row g-4 align-items-center">
            {/* LEFT: Realistic Garbage Collection Truck */}
            <div className="col-12 col-lg-5 col-xl-4">
              <div
                className="pj-stage-3d pj-truck-stage"
                onMouseMove={handleTruckPointerMove}
                onMouseLeave={handleTruckPointerLeave}
              >
                <div
                  className={`pj-card-3d pj-truck-entrance ${
                    isVisible ? "is-visible" : ""
                  }`}
                  style={{ "--pj-delay": "0ms" }}
                >
                  <div ref={tiltRef} className="pj-tilt-surface pj-truck-frame">
                    {truckImgFailed ? (
                      <div
                        className="pj-media-fallback pj-media-fallback--truck"
                        role="img"
                        aria-label={journey.truckAlt}
                      >
                        <i className="bi bi-truck fs-1" aria-hidden="true" />
                        <span>{journey.title} Collection Truck</span>
                      </div>
                    ) : (
                      <img
                        src={journey.truckImage}
                        alt={journey.truckAlt}
                        width="568"
                        height="336"
                        loading="lazy"
                        decoding="async"
                        className="pj-truck-img"
                        onError={() => setTruckImgFailed(true)}
                      />
                    )}
                    <div className="pj-truck-ground-shadow" aria-hidden="true" />
                    <div className="pj-truck-reflection" aria-hidden="true" />
                  </div>
                </div>

                {/* Subtle directional connector from truck into Step 01 */}
                <div className="pj-truck-connector d-none d-lg-flex" aria-hidden="true">
                  <span className="pj-truck-connector__line" />
                  <i className="bi bi-arrow-right-short" />
                </div>
              </div>
            </div>

            {/* RIGHT: Sequential Process Steps */}
            <div className="col-12 col-lg-7 col-xl-8">
              <div className="pj-stage-3d">
                <div className="pj-steps-rail" aria-label={`${journey.title} process steps`}>
                  {journey.steps.map((step, index) => (
                    <Fragment key={`${journey.id}-step-${step.stepNumber}`}>
                      <JourneyStepCard
                        step={step}
                        accentColor={journey.accentColor}
                        softBg={journey.softBg}
                        isVisible={isVisible}
                        delayMs={STEP_DELAYS_MS[index] ?? index * 180}
                      />
                      {index < journey.steps.length - 1 && (
                        <div className="pj-step-arrow d-none d-lg-flex" aria-hidden="true">
                          <i className="bi bi-arrow-right" />
                        </div>
                      )}
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="pj-action-bar">
            <div className="pj-route-status">
              <span className="pj-route-status__dot" aria-hidden="true" />
              <span className="pj-route-status__label">{journey.routeSummary}</span>
            </div>

            <div className="pj-action-buttons">
              {/* <button
                type="button"
                className="btn pj-replay-btn d-inline-flex align-items-center gap-2"
                onClick={replay}
                data-cursor="link"
              >
                <i className="bi bi-arrow-counterclockwise" aria-hidden="true" />
                <span>Replay Animation</span>
              </button> */}

              <Link
                to={getPickupPath(journey.id)}
                className="btn pj-know-more-btn d-inline-flex align-items-center gap-2"
                data-cursor="link"
              >
                <span>PickUp Your Waste</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
