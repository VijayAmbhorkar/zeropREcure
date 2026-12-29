export default function MachineHotspots({
  stream,
  activeStageId,
  onSelectStage,
}) {
  return (
    <div className="mrf-hotspots-layer" aria-label={`${stream.name} machinery controls`}>
      {/* Highlighted Receiving Bay Beacon */}
      <div
        className="mrf-bay-beacon"
        style={{
          left: `${stream.bayPosition.x}%`,
          top: `${stream.bayPosition.y}%`,
        }}
        aria-hidden="true"
      >
        <span className="mrf-bay-beacon__ring" />
        <span className="mrf-bay-beacon__core" />
      </div>

      {stream.stages.map((stage) => {
        const isActive = stage.id === activeStageId;
        return (
          <button
            key={stage.id}
            type="button"
            className={`mrf-hotspot-btn ${isActive ? "is-active" : ""}`}
            style={{
              left: `${stage.position.x}%`,
              top: `${stage.position.y}%`,
            }}
            onClick={() => onSelectStage(stage.id)}
            onMouseEnter={() => onSelectStage(stage.id)}
            onFocus={() => onSelectStage(stage.id)}
            aria-pressed={isActive}
            aria-label={`Stage ${stage.stepNumber}: ${stage.name}`}
            data-cursor="link"
          >
            <span className="mrf-hotspot-btn__pulse" aria-hidden="true" />
            <span className="mrf-hotspot-btn__num">{stage.stepNumber}</span>
          </button>
        );
      })}
    </div>
  );
}
