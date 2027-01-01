import { useEffect, useRef, useState } from "react";
import { BWG_THRESHOLDS } from "../../data/siteConfig";

export default function BWGEligibilityModal({
  isOpen,
  streams,
  selectedStreamId,
  onClose,
  onApplyStream,
}) {
  const [floorArea, setFloorArea] = useState("");
  const [waterUsage, setWaterUsage] = useState("");
  const [dailyWaste, setDailyWaste] = useState("");
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const areaNum = Number(floorArea) || 0;
  const waterNum = Number(waterUsage) || 0;
  const wasteNum = Number(dailyWaste) || 0;

  const hasInputs = floorArea !== "" || waterUsage !== "" || dailyWaste !== "";
  const meetsArea = areaNum >= BWG_THRESHOLDS.floorAreaSqm;
  const meetsWater = waterNum >= BWG_THRESHOLDS.waterLitersPerDay;
  const meetsWaste = wasteNum >= BWG_THRESHOLDS.dailyWasteKg;
  const isBwgEligible = meetsArea || meetsWater || meetsWaste;

  return (
    <div
      className="pickup-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="pickup-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bwg-modal-title"
      >
        <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
          <div>
            <span className="section-eyebrow mb-2">SWM Rules &middot; Maharashtra Compliance</span>
            <h2 id="bwg-modal-title" className="h4 fw-bold mb-1">
              Bulk Waste Generator (BWG) Eligibility Check
            </h2>
            <p className="small text-muted mb-0">
              Meeting any one of the three thresholds classifies a society, commercial
              campus, or institution as a Bulk Waste Generator.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="btn-close mt-1"
            aria-label="Close eligibility modal"
            onClick={onClose}
          />
        </div>

        <div className="row g-3 mb-3">
          <div className="col-12 col-sm-4">
            <label htmlFor="bwgFloorArea" className="form-label small fw-semibold mb-1">
              Floor Area (sq. m.)
            </label>
            <input
              id="bwgFloorArea"
              type="number"
              min="0"
              className="form-control"
              placeholder="e.g. 20000"
              value={floorArea}
              onChange={(event) => setFloorArea(event.target.value)}
            />
            <div className="form-text">Threshold: &ge; 20,000 sq. m.</div>
          </div>

          <div className="col-12 col-sm-4">
            <label htmlFor="bwgWaterUsage" className="form-label small fw-semibold mb-1">
              Water Consumption (L/day)
            </label>
            <input
              id="bwgWaterUsage"
              type="number"
              min="0"
              className="form-control"
              placeholder="e.g. 40000"
              value={waterUsage}
              onChange={(event) => setWaterUsage(event.target.value)}
            />
            <div className="form-text">Threshold: &ge; 40,000 L/day</div>
          </div>

          <div className="col-12 col-sm-4">
            <label htmlFor="bwgDailyWaste" className="form-label small fw-semibold mb-1">
              Daily Waste (kg/day)
            </label>
            <input
              id="bwgDailyWaste"
              type="number"
              min="0"
              className="form-control"
              placeholder="e.g. 100"
              value={dailyWaste}
              onChange={(event) => setDailyWaste(event.target.value)}
            />
            <div className="form-text">Threshold: &ge; 100 kg/day</div>
          </div>
        </div>

        <div
          className={`p-3 rounded-4 border mb-3 ${
            isBwgEligible
              ? "bg-success bg-opacity-10 border-success"
              : "bg-light border-secondary-subtle"
          }`}
          role="status"
          aria-live="polite"
        >
          {!hasInputs ? (
            <p className="small text-muted mb-0">
              Enter your premises floor area, daily water usage, or total daily waste above
              to check BWG status instantly.
            </p>
          ) : isBwgEligible ? (
            <div>
              <p className="fw-bold text-success mb-1 d-flex align-items-center gap-2">
                <i className="bi bi-patch-check-fill" aria-hidden="true" />
                <span>Bulk Waste Generator (BWG) Eligible</span>
              </p>
              <p className="small text-dark mb-2">
                Matched criteria:{" "}
                {[
                  meetsArea && "Floor Area (>= 20,000 sq. m.)",
                  meetsWater && "Water Consumption (>= 40,000 L/day)",
                  meetsWaste && "Daily Waste (>= 100 kg/day)",
                ]
                  .filter(Boolean)
                  .join(" • ")}
              </p>
              <p className="small text-muted mb-0">
                pREcure provides dedicated 4-stream collection, QR-logged dispatch
                manifests, and MRF recovery certificates for BWG compliance.
              </p>
            </div>
          ) : (
            <div>
              <p className="fw-bold text-dark mb-1">
                Standard Household / Small Commercial PickUp
              </p>
              <p className="small text-muted mb-0">
                Your inputs are below statutory BWG thresholds (&ge;20,000 sq. m.,
                &ge;40,000 L/day, or &ge;100 kg/day). You can still schedule regular
                segregated doorstep pickup with pREcure.
              </p>
            </div>
          )}
        </div>

        <div>
          <p className="small fw-semibold text-muted mb-2">
            Select a stream to pre-fill and schedule your pickup:
          </p>
          <div className="d-flex flex-wrap gap-2">
            {streams.map((stream) => (
              <button
                key={stream.id}
                type="button"
                className={`btn btn-sm rounded-pill fw-semibold px-3 ${
                  stream.id === selectedStreamId ? "text-white" : "btn-outline-secondary"
                }`}
                style={
                  stream.id === selectedStreamId
                    ? {
                        backgroundColor: stream.accentColor,
                        borderColor: stream.accentColor,
                      }
                    : undefined
                }
                onClick={() => onApplyStream(stream.id, isBwgEligible)}
              >
                {stream.selectorLabel}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
