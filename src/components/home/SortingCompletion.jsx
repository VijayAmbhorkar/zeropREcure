export default function SortingCompletion({
  sortedCount,
  totalCount,
  fact,
  onReset,
  onContinue,
}) {
  return (
    <div className="sorting-completion text-center">
      <div className="sorting-completion__icon" aria-hidden="true">
        <i className="bi bi-patch-check-fill" />
      </div>

      <div className="mb-2">
        <span className="badge rounded-pill text-bg-success px-3 py-2 fw-semibold">
          {sortedCount} / {totalCount} Items Sorted Correctly
        </span>
      </div>

      <h3 className="h4 fw-bold text-dark mt-2 mb-2">
        Great Job! You&apos;re Making a Difference.
      </h3>
      <p className="text-muted mx-auto mb-0" style={{ maxWidth: "560px" }}>
        You&apos;ve successfully sorted all the waste items. Small actions lead to a cleaner
        and more responsible future.
      </p>

      {fact && (
        <div className="sorting-completion__fact d-flex align-items-start gap-2 text-start">
          <i className="bi bi-lightbulb-fill text-success mt-1 flex-shrink-0" aria-hidden="true" />
          <span>{fact}</span>
        </div>
      )}

      <div className="d-flex flex-wrap justify-content-center gap-2 mt-3">
        <button
          type="button"
          className="btn btn-outline-secondary rounded-pill px-4 py-2 fw-semibold"
          onClick={onReset}
          data-cursor="link"
        >
          Reset Sorting
        </button>
        <a
          // href="#how-it-works"
          onClick={onContinue}
          className="btn btn-success rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
          data-cursor="link"
        >
          <span>Continue Exploring</span>
          <i className="bi bi-arrow-down" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
