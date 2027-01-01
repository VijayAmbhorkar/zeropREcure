import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "../common/Icon";
import { useWasteSorting } from "../../hooks/useWasteSorting";
import SortingTray from "./SortingTray";
import WasteBins from "./WasteBins";

export default function HomeHero() {
  const {
    bins,
    items,
    sortedSet,
    sortedCount,
    totalCount,
    progressPercent,
    isCompleted,
    activeFact,
    selectedItemId,
    draggingItemId,
    hoveredBinId,
    depositingBinId,
    shakingBinId,
    feedback,
    setDraggingItemId,
    setHoveredBinId,
    selectItem,
    attemptSort,
    resetSorting,
  } = useWasteSorting();

  const heroRef = useRef(null);
  const binRefs = useRef({});
  const ghostRef = useRef(null);
  const dragStateRef = useRef(null);
  const initialGhostPosRef = useRef({ x: -9999, y: -9999 });
  const [pointerActive, setPointerActive] = useState(false);
  const [draggingItem, setDraggingItem] = useState(null);

  useEffect(() => {
    if (draggingItem && ghostRef.current) {
      const { x, y } = initialGhostPosRef.current;
      ghostRef.current.style.transform = `translate3d(${x - 56}px, ${y - 56}px, 0)`;
    }
  }, [draggingItem]);

  const registerBinRef = useCallback((binId, element) => {
    if (element) {
      binRefs.current[binId] = element;
    } else {
      delete binRefs.current[binId];
    }
  }, []);

  const findBinUnderPoint = useCallback((clientX, clientY) => {
    const margin = 14;
    for (const binId of Object.keys(binRefs.current)) {
      const el = binRefs.current[binId];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left - margin &&
        clientX <= rect.right + margin &&
        clientY >= rect.top - margin &&
        clientY <= rect.bottom + margin
      ) {
        return binId;
      }
    }
    return null;
  }, []);

  const handleHeroPointerMove = useCallback((event) => {
    if (event.pointerType !== "mouse" || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    heroRef.current.style.setProperty("--pointer-x", `${x}px`);
    heroRef.current.style.setProperty("--pointer-y", `${y}px`);
    setPointerActive(true);
  }, []);

  const handleHeroPointerLeave = useCallback(() => {
    setPointerActive(false);
  }, []);

  const clearDragListeners = useCallback(() => {
    document.body.removeAttribute("data-precure-dragging");
    setDraggingItemId(null);
    setDraggingItem(null);
    setHoveredBinId(null);
    dragStateRef.current = null;
  }, [setDraggingItemId, setHoveredBinId]);

  useEffect(() => {
    return () => {
      document.body.removeAttribute("data-precure-dragging");
    };
  }, []);

  const handlePointerStart = useCallback(
    (event, item) => {
      if (sortedSet.has(item.id)) return;

      // Primary mobile/touch interaction: tap to select (do not block native scrolling)
      if (event.pointerType !== "mouse") {
        selectItem(item.id);
        return;
      }

      if (event.button !== 0) return;

      const startX = event.clientX;
      const startY = event.clientY;
      let isActiveDrag = false;
      let lastHovered = null;

      dragStateRef.current = { item, startX, startY };

      const handleMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;

        if (!isActiveDrag && Math.hypot(dx, dy) > 6) {
          isActiveDrag = true;
          initialGhostPosRef.current = { x: moveEvent.clientX, y: moveEvent.clientY };
          document.body.setAttribute("data-precure-dragging", "true");
          setDraggingItemId(item.id);
          setDraggingItem(item);
        }

        if (isActiveDrag) {
          if (ghostRef.current) {
            ghostRef.current.style.transform = `translate3d(${moveEvent.clientX - 56}px, ${
              moveEvent.clientY - 56
            }px, 0)`;
          }
          const hitBinId = findBinUnderPoint(moveEvent.clientX, moveEvent.clientY);
          if (hitBinId !== lastHovered) {
            lastHovered = hitBinId;
            setHoveredBinId(hitBinId);
          }
        }
      };

      const handleUp = (upEvent) => {
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
        window.removeEventListener("pointercancel", handleUp);

        if (isActiveDrag) {
          const dropBinId = findBinUnderPoint(upEvent.clientX, upEvent.clientY);
          clearDragListeners();
          if (dropBinId) {
            attemptSort(item.id, dropBinId);
          }
        } else {
          dragStateRef.current = null;
          selectItem(item.id);
        }
      };

      window.addEventListener("pointermove", handleMove);
      window.addEventListener("pointerup", handleUp);
      window.addEventListener("pointercancel", handleUp);
    },
    [
      attemptSort,
      clearDragListeners,
      findBinUnderPoint,
      selectItem,
      setDraggingItemId,
      setHoveredBinId,
      sortedSet,
    ]
  );

  const handleSelectBin = useCallback(
    (binId) => {
      if (!selectedItemId) return;
      attemptSort(selectedItemId, binId);
    },
    [attemptSort, selectedItemId]
  );

  const scrollToNextSection = useCallback((event) => {
    const target =
      document.getElementById("waste-journey") ||
      document.getElementById("how-it-works");
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <section
      ref={heroRef}
      className={`home-hero ${pointerActive ? "is-pointer-active" : ""}`}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      aria-labelledby="hero-main-heading"
    >
      <div className="home-hero__grid" aria-hidden="true" />
      <div className="home-hero__pointer-glow" aria-hidden="true" />

      <div className="container home-hero__content">
        {/* A. Hero Heading & Instructions */}
        <div className="text-center mx-auto" style={{ maxWidth: "760px" }}>
          <span className="home-hero__badge">
            <span className="home-hero__badge-dot" aria-hidden="true" />
            India Waste Segregation Awareness
          </span>

          <h1 id="hero-main-heading" className="home-hero__title">
            Know Where Your Waste Goes
          </h1>

          <p className="home-hero__desc">
            Every piece of waste has a destination. Learn how to segregate it correctly
            through a simple interactive experience.
          </p>

          <div className="home-hero__instruction-bar">
            <span className="home-hero__instruction-pill">
              <Icon name="stars" className="text-success" />
              <span className="d-none d-lg-inline">
                Drag waste items into their matching bins.
              </span>
              <span className="d-inline d-lg-none">
                Tap a waste item, then select the correct bin.
              </span>
            </span>

            <a
              href="#waste-journey"
              onClick={scrollToNextSection}
              className="home-hero__skip-link"
              data-cursor="link"
            >
              Skip Sorting <span aria-hidden="true">&darr;</span>
            </a>
          </div>
        </div>

        {/* B. Four Realistic Dustbins */}
        <WasteBins
          bins={bins}
          hoveredBinId={hoveredBinId}
          depositingBinId={depositingBinId}
          shakingBinId={shakingBinId}
          hasActiveSelection={Boolean(selectedItemId || draggingItemId)}
          onSelectBin={handleSelectBin}
          registerBinRef={registerBinRef}
        />

        {/* C. Waste Sorting Tray */}
        <SortingTray
          items={items}
          bins={bins}
          sortedSet={sortedSet}
          sortedCount={sortedCount}
          totalCount={totalCount}
          progressPercent={progressPercent}
          isCompleted={isCompleted}
          activeFact={activeFact}
          selectedItemId={selectedItemId}
          draggingItemId={draggingItemId}
          feedback={feedback}
          onReset={resetSorting}
          onContinue={scrollToNextSection}
          onPointerStart={handlePointerStart}
          onKeyboardSelect={selectItem}
        />
      </div>

      {/* Floating drag ghost for desktop pointer dragging */}
      {draggingItem && (
        <div ref={ghostRef} className="waste-drag-ghost" aria-hidden="true">
          <img src={draggingItem.image} alt="" width="240" height="240" />
          <span>{draggingItem.name}</span>
        </div>
      )}
    </section>
  );
}
