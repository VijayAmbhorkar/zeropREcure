import { useState } from "react";
import Icon from "../common/Icon";

export default function JourneyStepCard({
  step,
  accentColor,
  softBg,
  isVisible,
  delayMs,
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`pj-step-slot pj-card-3d ${isVisible ? "is-visible" : ""}`}
      style={{
        "--pj-delay": `${delayMs}ms`,
        "--step-accent": accentColor,
        "--step-soft": softBg,
      }}
    >
      <article className="pj-step-card">
        <div className="pj-step-card__head">
          <span className="pj-step-badge" aria-label={`Step ${step.stepNumber}`}>
            {Number(step.stepNumber)}
          </span>
          <div className="pj-step-card__text">
            <h3 className="pj-step-card__title">{step.label}</h3>
            <p className="pj-step-card__caption">{step.caption}</p>
          </div>
        </div>

        <div className="pj-step-card__media">
          {imgFailed ? (
            <div className="pj-media-fallback" role="img" aria-label={step.alt}>
              <Icon name="image" className="fs-4" />
              <span>{step.label}</span>
            </div>
          ) : (
            <img
              src={step.image}
              alt={step.alt}
              width="640"
              height="360"
              loading="lazy"
              decoding="async"
              className="pj-step-card__img"
              onError={() => setImgFailed(true)}
            />
          )}
        </div>
      </article>
    </div>
  );
}
