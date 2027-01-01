import Icon from "../common/Icon";

export default function ProcessFlow({
  stream,
  activeStage,
  onSelectStage,
}) {
  return (
    <div className="mrf-process-card">
      <div className="mrf-process-card__top">
        <div className="mrf-conveyor-header">
          <span className="mrf-conveyor-label">
            <Icon name="arrow-repeat" />
            <span>{stream.conveyorLabel}</span>
          </span>
          <span className="mrf-conveyor-hint">
            Select any stage to inspect machinery
          </span>
        </div>

        {/* Lightweight CSS conveyor motion track */}
        <div className="mrf-conveyor-track" aria-hidden="true">
          <div className="mrf-conveyor-belt" />
          <div className="mrf-conveyor-packets">
            <span className="mrf-packet mrf-packet--1" />
            <span className="mrf-packet mrf-packet--2" />
            <span className="mrf-packet mrf-packet--3" />
            <span className="mrf-packet mrf-packet--4" />
          </div>
        </div>

        <div
          className="mrf-stage-pills"
          role="group"
          aria-label={`${stream.name} process stages`}
        >
          {stream.stages.map((stage) => {
            const isCurrent = stage.id === activeStage?.id;
            return (
              <button
                key={stage.id}
                type="button"
                className={`mrf-stage-pill ${isCurrent ? "is-active" : ""}`}
                onClick={() => onSelectStage(stage.id)}
                aria-pressed={isCurrent}
                data-cursor="link"
              >
                <span className="mrf-stage-pill__num">{stage.stepNumber}</span>
                <span className="mrf-stage-pill__name">{stage.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Crawlable semantic stage explanation */}
      {activeStage && (
        <div className="mrf-stage-detail">
          <div className="mrf-stage-detail__badge">
            Stage {activeStage.stepNumber}
          </div>
          <div className="mrf-stage-detail__body">
            <h3 className="mrf-stage-detail__title">{activeStage.name}</h3>
            <p className="mrf-stage-detail__desc">{activeStage.description}</p>
          </div>
          <div className="mrf-stage-detail__io">
            <span>
              <strong>In:</strong> {activeStage.input}
            </span>
            <span>
              <strong>Out:</strong> {activeStage.output}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
