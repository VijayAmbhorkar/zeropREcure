export default function WasteStreamSelector({
  streams,
  activeStreamId,
  onSelectStream,
}) {
  return (
    <div className="mrf-selector-wrap">
      <div
        className="mrf-selector-rail"
        role="tablist"
        aria-label="Select waste stream to inspect MRF pathway"
      >
        {streams.map((stream) => {
          const isSelected = stream.id === activeStreamId;
          return (
            <button
              key={stream.id}
              type="button"
              role="tab"
              id={`mrf-tab-${stream.id}`}
              aria-selected={isSelected}
              aria-controls="mrf-tabpanel"
              className={`mrf-stream-tab ${isSelected ? "is-selected" : ""}`}
              style={{
                "--tab-accent": stream.accentColor,
                "--tab-soft": stream.softBg,
              }}
              onClick={() => onSelectStream(stream.id)}
              data-cursor="link"
            >
              <span className="mrf-stream-tab__swatch" aria-hidden="true" />
              <span className="mrf-stream-tab__label">{stream.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
