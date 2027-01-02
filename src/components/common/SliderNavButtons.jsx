import Icon from "./Icon";

export default function SliderNavButtons({
  onPrevRef,
  onNextRef,
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
}) {
  return (
    <div className="d-flex align-items-center gap-2 flex-shrink-0">
      <button
        ref={onPrevRef}
        type="button"
        className="precure-slider-nav__btn"
        aria-label={prevLabel}
        data-cursor="link"
      >
        <Icon name="chevron-left" />
      </button>
      <button
        ref={onNextRef}
        type="button"
        className="precure-slider-nav__btn"
        aria-label={nextLabel}
        data-cursor="link"
      >
        <Icon name="chevron-right" />
      </button>
    </div>
  );
}
