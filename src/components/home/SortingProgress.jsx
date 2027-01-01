import Icon from "../common/Icon";

export default function SortingProgress({
  sortedCount,
  totalCount,
  progressPercent,
  onReset,
}) {
  return (
    <div className="d-flex flex-wrap align-items-center justify-content-md-end gap-3 sorting-progress-wrap">
      <div className="flex-grow-1" style={{ minWidth: "140px", maxWidth: "210px" }}>
        <div className="d-flex justify-content-between align-items-center mb-1">
          <span className="sorting-counter">
            Sorted: {sortedCount} / {totalCount}
          </span>
          <span className="small text-muted fw-semibold">{progressPercent}%</span>
        </div>
        <div
          className="sorting-progress-track"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Waste sorting progress"
        >
          <div
            className="sorting-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {sortedCount > 0 && (
        <button
          type="button"
          className="btn btn-outline-secondary sorting-reset-btn d-inline-flex align-items-center gap-1"
          onClick={onReset}
          data-cursor="link"
        >
          <Icon name="arrow-counterclockwise" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
}
