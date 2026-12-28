export default function JourneyProgress({
  journeys,
  activeStreamId,
  onSelectStream,
}) {
  const activeIndex = Math.max(
    0,
    journeys.findIndex((item) => item.id === activeStreamId)
  );

  return (
    <div className="pj-progress-bar-wrap" aria-label="Waste stream scroll progress">
      <div className="container">
        <div className="pj-progress-shell">
          <div className="pj-progress-track" role="presentation">
            {journeys.map((item, idx) => {
              const isCompletedOrActive = idx <= activeIndex;
              const isCurrent = item.id === activeStreamId;
              return (
                <span
                  key={item.id}
                  className={`pj-progress-segment ${
                    isCompletedOrActive ? "is-filled" : ""
                  } ${isCurrent ? "is-current" : ""}`}
                  style={{ "--segment-color": item.accentColor }}
                />
              );
            })}
          </div>

          <div className="pj-progress-pills" role="tablist" aria-label="Waste stream shortcuts">
            {journeys.map((item) => {
              const isCurrent = item.id === activeStreamId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  className={`pj-progress-pill ${isCurrent ? "is-active" : ""}`}
                  style={{ "--pill-accent": item.accentColor }}
                  onClick={() => onSelectStream(item.id)}
                  data-cursor="link"
                >
                  <span className="pj-progress-pill__dot" aria-hidden="true" />
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
