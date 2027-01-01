import Icon from "../common/Icon";

export default function WasteItem({
  item,
  binName,
  isSelected,
  isSorted,
  isDragging,
  onPointerStart,
  onKeyboardSelect,
}) {
  if (isSorted) {
    return (
      <div
        className="waste-item-card is-sorted"
        aria-label={`${item.name} sorted into ${binName}`}
      >
        <div className="waste-item-sorted-check" aria-hidden="true">
          <Icon name="check" />
        </div>
        <h3 className="waste-item-name mb-0">{item.name}</h3>
        <span className="waste-item-sorted-bin">Sorted &middot; {binName}</span>
      </div>
    );
  }

  const classes = [
    "waste-item-card",
    isSelected ? "is-selected" : "",
    isDragging ? "is-dragging" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      onPointerDown={(event) => onPointerStart(event, item)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onKeyboardSelect(item.id);
        }
      }}
      data-cursor="item"
      aria-pressed={isSelected}
      aria-label={`${item.name}, ${item.description}. ${
        isSelected ? "Selected. Choose a dustbin above." : "Select or drag to sort."
      }`}
    >
      <div className="waste-item-thumb-wrap">
        <img
          src={item.image}
          alt={item.imageAlt}
          className="waste-item-thumb"
          width="72"
          height="72"
          loading="eager"
          fetchPriority="high"
          draggable={false}
        />
      </div>
      <div>
        <h3 className="waste-item-name">{item.name}</h3>
        <p className="waste-item-desc">{item.description}</p>
      </div>
    </button>
  );
}
