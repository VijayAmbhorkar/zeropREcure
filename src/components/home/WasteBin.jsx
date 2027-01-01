import { Link } from "react-router-dom";
import Icon from "../common/Icon";
import { getPickupPath } from "../../data/siteConfig";

export default function WasteBin({
  bin,
  isHovered,
  isDepositing,
  isShaking,
  hasActiveSelection,
  onSelectBin,
  registerRef,
}) {
  const isLidOpen = isHovered || isDepositing;
  const isTargetActive = isHovered;

  const classes = [
    "waste-bin-card",
    hasActiveSelection ? "is-interactive" : "",
    isTargetActive ? "is-target-active" : "",
    isLidOpen ? "is-lid-open" : "",
    isDepositing ? "is-deposit-success" : "",
    isShaking ? "is-shaking" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const binStyle = {
    "--bin-accent": bin.accentColor,
    "--bin-soft": bin.softBg,
  };

  return (
    <div className="waste-bin-slot" style={binStyle}>
      <button
        ref={(el) => registerRef(bin.id, el)}
        type="button"
        className={classes}
        onClick={() => onSelectBin(bin.id)}
        data-cursor="bin"
        data-bin-id={bin.id}
        aria-label={`${bin.name} bin: ${bin.shortDescription}`}
      >
        <span className="waste-bin-drop-hint">Drop here</span>

        <div className="waste-bin-stage" aria-hidden="true">
          <div className="waste-bin-image-box">
            <div className="waste-bin-cavity" />
            <img
              src={bin.image}
              alt=""
              width={bin.imageWidth}
              height={bin.imageHeight}
              loading="eager"
              fetchPriority="high"
              className="waste-bin-img-layer waste-bin-img-layer--body"
              draggable={false}
            />
            <img
              src={bin.image}
              alt={bin.imageAlt}
              width={bin.imageWidth}
              height={bin.imageHeight}
              loading="eager"
              fetchPriority="high"
              className="waste-bin-img-layer waste-bin-img-layer--lid"
              draggable={false}
            />
          </div>
        </div>

        <span className="waste-bin-badge">
          <span className="waste-bin-badge__dot" aria-hidden="true" />
          {bin.badge}
        </span>

        <h2 className="waste-bin-title h6">{bin.name}</h2>
        <p className="waste-bin-desc">{bin.shortDescription}</p>
      </button>

      <Link
        to={getPickupPath(bin.id)}
        className="waste-bin-pickup-link"
        data-cursor="link"
        aria-label={`Schedule ${bin.name} pickup`}
      >
        <span>PickUp {bin.shortLabel}</span>
        <Icon name="arrow-right-short" className="fs-6 lh-1" />
      </Link>
    </div>
  );
}
