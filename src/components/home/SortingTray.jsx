import SortingCompletion from "./SortingCompletion";
import SortingFeedback from "./SortingFeedback";
import SortingProgress from "./SortingProgress";
import WasteItem from "./WasteItem";

export default function SortingTray({
  items,
  bins,
  sortedSet,
  sortedCount,
  totalCount,
  progressPercent,
  isCompleted,
  activeFact,
  selectedItemId,
  draggingItemId,
  feedback,
  onReset,
  onContinue,
  onPointerStart,
  onKeyboardSelect,
}) {
  const binNameMap = bins.reduce((acc, bin) => {
    acc[bin.id] = bin.name;
    return acc;
  }, {});

  const selectedItem = items.find((item) => item.id === selectedItemId);

  return (
    <div className="sorting-tray-panel">
      <div className="sorting-tray-header d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div className="d-flex align-items-center gap-3">
          <div className="sorting-tray-icon" aria-hidden="true">
            <i className="bi bi-box-seam" />
          </div>
          <div>
            <h2 className="sorting-tray-title">Sorting Tray</h2>
            <p className="sorting-tray-subtitle">
              Pick a waste item and place it in the matching bin.
            </p>
          </div>
        </div>

        <SortingProgress
          sortedCount={sortedCount}
          totalCount={totalCount}
          progressPercent={progressPercent}
          onReset={onReset}
        />
      </div>

      {!isCompleted && selectedItem && (
        <div
          className="sorting-selection-banner d-flex align-items-center justify-content-between gap-2"
          role="status"
          aria-live="polite"
        >
          <span>
            <i className="bi bi-hand-index-thumb me-2 text-primary" aria-hidden="true" />
            <strong>{selectedItem.name}</strong> selected &mdash; Now select the correct dustbin.
          </span>
        </div>
      )}

      <SortingFeedback feedback={feedback} />

      {isCompleted ? (
        <SortingCompletion
          sortedCount={sortedCount}
          totalCount={totalCount}
          fact={activeFact}
          onReset={onReset}
          onContinue={onContinue}
        />
      ) : (
        <div className="row g-2 g-sm-3 mt-2">
          {items.map((item) => (
            <div className="col-6 col-md-4 col-lg-2 d-flex" key={item.id}>
              <WasteItem
                item={item}
                binName={binNameMap[item.correctBin]}
                isSelected={selectedItemId === item.id}
                isSorted={sortedSet.has(item.id)}
                isDragging={draggingItemId === item.id}
                onPointerStart={onPointerStart}
                onKeyboardSelect={onKeyboardSelect}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
