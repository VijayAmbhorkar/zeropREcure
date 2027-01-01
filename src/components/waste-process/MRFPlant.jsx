import mrfFacilityImg from "../../assets/images/mrf/mrf-facility.webp";
import DroneAnimation from "./DroneAnimation";
import MachineHotspots from "./MachineHotspots";
import MachineInfoPanel from "./MachineInfoPanel";
import Icon from "../common/Icon";

const FACILITY_WIDTH = 1344;
const FACILITY_HEIGHT = 756;

export default function MRFPlant({
  stream,
  activeStage,
  onSelectStage,
  isInView,
  truckArriving,
}) {
  const pathPoints = stream.flowPath
    .map(([xPct, yPct]) => {
      const x = ((xPct / 100) * FACILITY_WIDTH).toFixed(1);
      const y = ((yPct / 100) * FACILITY_HEIGHT).toFixed(1);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="mrf-plant-stage-wrap">
      <figure className="mrf-plant-figure">
        <img
          src={mrfFacilityImg}
          alt="Cutaway isometric view of the ZeroPrecure Material Recovery Facility showing separate receiving bays and processing lines for wet, dry, sanitary, and general waste"
          width={FACILITY_WIDTH}
          height={FACILITY_HEIGHT}
          loading="lazy"
          decoding="async"
          className="mrf-facility-img"
        />

        {/* Lightweight active flow pathway overlay */}
        <svg
          className="mrf-flow-overlay"
          viewBox={`0 0 ${FACILITY_WIDTH} ${FACILITY_HEIGHT}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline
            key={`${stream.id}-base`}
            points={pathPoints}
            className="mrf-flow-line-base"
          />
          <polyline
            key={`${stream.id}-active`}
            points={pathPoints}
            className="mrf-flow-line-animated"
          />
        </svg>

        {/* Arriving Custom pREcure Truck Badge */}
        <div
          key={stream.id}
          className={`mrf-arrival-dock ${truckArriving ? "is-arrived" : ""}`}
        >
          <div className="mrf-arrival-dock__card">
            <img
              src={stream.truckImage}
              alt={stream.truckAlt}
              width="568"
              height="336"
              loading="lazy"
              decoding="async"
              className="mrf-arrival-dock__truck"
              draggable={false}
            />
            <div className="mrf-arrival-dock__meta">
              <span className="mrf-arrival-dock__status">
                <span className="mrf-arrival-dock__dot" aria-hidden="true" />
                Truck Arriving
              </span>
              <span className="mrf-arrival-dock__bay">{stream.bayLabel}</span>
            </div>
          </div>
        </div>

        <DroneAnimation isActive={isInView} />

        <MachineHotspots
          stream={stream}
          activeStageId={activeStage?.id}
          onSelectStage={onSelectStage}
        />

        {/* Desktop floating detail card near active hotspot */}
        <div className="d-none d-lg-block">
          <MachineInfoPanel
            stream={stream}
            stage={activeStage}
            variant="floating"
          />
        </div>

        <figcaption className="mrf-facility-caption">
          <span className="mrf-facility-caption__badge">
            <Icon name="cpu" />
            {stream.bayLabel}
          </span>
          <span className="mrf-facility-caption__text">
            {stream.facilityHighlight}
          </span>
        </figcaption>
      </figure>

      {/* Mobile & Tablet docked detail card below facility image */}
      <div className="d-lg-none mt-3">
        <MachineInfoPanel
          stream={stream}
          stage={activeStage}
          variant="docked"
        />
      </div>
    </div>
  );
}
