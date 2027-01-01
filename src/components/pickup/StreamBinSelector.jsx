export default function StreamBinSelector({
  streams,
  selectedStream,
  onSelectStream,
  onOpenEligibility,
}) {
  return (
    <div
      style={{
        "--stream-accent": selectedStream.accentColor,
        "--stream-soft": selectedStream.softBg,
      }}
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <span className="section-eyebrow mb-1">Step 1 &middot; Select Waste Stream</span>
          <h2 className="h4 fw-bold mb-0">Choose Your Waste Bin</h2>
        </div>
        <button
          type="button"
          className="btn btn-sm btn-outline-dark rounded-pill fw-semibold px-3"
          onClick={onOpenEligibility}
          data-cursor="link"
        >
          Check Eligibility (BWG)
        </button>
      </div>

      {/* 4-Column Waste Bin Selector */}
      <div
        className="row g-2 g-md-3 mb-3"
        role="group"
        aria-label="Waste stream bin selector"
      >
        {streams.map((stream) => {
          const isSelected = stream.id === selectedStream.id;
          return (
            <div className="col-6 col-md-3 d-flex" key={stream.id}>
              <button
                type="button"
                className={`pickup-bin-option ${isSelected ? "is-selected" : ""}`}
                style={{
                  "--stream-accent": stream.accentColor,
                  "--stream-soft": stream.softBg,
                }}
                onClick={() => onSelectStream(stream.id)}
                aria-pressed={isSelected}
                data-cursor="bin"
              >
                <div className="pickup-bin-option__img-wrap">
                  <img
                    src={stream.image}
                    alt={stream.imageAlt}
                    width={stream.imageWidth}
                    height={stream.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="pickup-bin-option__img"
                  />
                </div>
                <span className="pickup-bin-option__pill">{stream.selectorLabel}</span>
                <h3 className="pickup-bin-option__title">{stream.name}</h3>
                <p className="pickup-bin-option__preview">
                  <strong>Should Be:</strong> {stream.pickupGuidance.shouldBe[0]}
                </p>
              </button>
            </div>
          );
        })}
      </div>

      {/* Concise Should Be / Avoid Guidance Panel for Active Stream */}
      <article
        className="pickup-guidance-card"
        aria-live="polite"
        aria-label={`${selectedStream.name} sorting guidance`}
      >
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-3 mb-3 border-bottom">
          <div>
            <span
              className="waste-bin-badge mb-1"
              style={{
                backgroundColor: selectedStream.softBg,
                color: selectedStream.accentColor,
              }}
            >
              <span className="waste-bin-badge__dot" aria-hidden="true" />
              {selectedStream.badge}
            </span>
            <h3 className="h5 fw-bold mb-0">
              {selectedStream.name}: Should Be / Avoid Guide
            </h3>
          </div>
          <span className="badge rounded-pill text-bg-light border text-dark px-3 py-2">
            Route: {selectedStream.destination}
          </span>
        </div>

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <h4 className="h6 fw-bold text-success mb-2 d-flex align-items-center gap-2">
              <i className="bi bi-check-circle-fill" aria-hidden="true" />
              <span>Should Be</span>
            </h4>
            <ul className="pickup-guidance-list">
              {selectedStream.pickupGuidance.shouldBe.map((item) => (
                <li key={item}>
                  <i
                    className="bi bi-check2 text-success mt-1 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-12 col-md-6">
            <h4 className="h6 fw-bold text-danger mb-2 d-flex align-items-center gap-2">
              <i className="bi bi-x-circle-fill" aria-hidden="true" />
              <span>Avoid</span>
            </h4>
            <ul className="pickup-guidance-list">
              {selectedStream.pickupGuidance.avoid.map((item) => (
                <li key={item}>
                  <i
                    className="bi bi-x text-danger mt-1 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-3 pt-3 border-top small text-muted d-flex align-items-start gap-2">
          <i className="bi bi-info-circle-fill text-primary mt-1 flex-shrink-0" aria-hidden="true" />
          <span>{selectedStream.pickupGuidance.prepTip}</span>
        </div>
      </article>
    </div>
  );
}
