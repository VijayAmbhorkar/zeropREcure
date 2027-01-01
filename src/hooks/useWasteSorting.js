import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { WASTE_STREAMS } from "../data/siteConfig";
import { SORTING_FACTS, WASTE_ITEMS } from "../data/wasteItems";

const BIN_LOOKUP = WASTE_STREAMS.reduce((acc, bin) => {
  acc[bin.id] = bin;
  return acc;
}, {});

const ITEM_LOOKUP = WASTE_ITEMS.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

export function useWasteSorting() {
  const [sortedIds, setSortedIds] = useState([]);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [draggingItemId, setDraggingItemId] = useState(null);
  const [hoveredBinId, setHoveredBinId] = useState(null);
  const [depositingBinId, setDepositingBinId] = useState(null);
  const [shakingBinId, setShakingBinId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const timersRef = useRef([]);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearScheduledTimers();
  }, [clearScheduledTimers]);

  const scheduleTimer = useCallback((fn, delay) => {
    const id = window.setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  const sortedSet = useMemo(() => new Set(sortedIds), [sortedIds]);
  const totalCount = WASTE_ITEMS.length;
  const sortedCount = sortedIds.length;
  const progressPercent = totalCount > 0 ? Math.round((sortedCount / totalCount) * 100) : 0;
  const isCompleted = totalCount > 0 && sortedCount === totalCount;

  const activeFact = useMemo(() => {
    if (!isCompleted || SORTING_FACTS.length === 0) return null;
    return SORTING_FACTS[0];
  }, [isCompleted]);

  const selectItem = useCallback(
    (itemId) => {
      if (sortedSet.has(itemId)) return;
      setSelectedItemId((prev) => (prev === itemId ? null : itemId));
      setFeedback(null);
    },
    [sortedSet]
  );

  const attemptSort = useCallback(
    (itemId, binId) => {
      const item = ITEM_LOOKUP[itemId];
      const bin = BIN_LOOKUP[binId];
      if (!item || !bin) return false;
      if (sortedSet.has(itemId)) return false;

      if (item.correctBin === binId) {
        setSortedIds((prev) => (prev.includes(itemId) ? prev : [...prev, itemId]));
        setSelectedItemId((prev) => (prev === itemId ? null : prev));
        setDraggingItemId(null);
        setHoveredBinId(null);
        setShakingBinId(null);
        setDepositingBinId(binId);

        const safetyNote = item.safetyNote ? ` ${item.safetyNote}` : "";
        setFeedback({
          type: "success",
          itemId,
          binId,
          message: `Well done! ${item.name} belongs in ${bin.name}.${safetyNote}`,
        });

        scheduleTimer(() => {
          setDepositingBinId((curr) => (curr === binId ? null : curr));
        }, 650);

        return true;
      }

      setShakingBinId(binId);
      setHoveredBinId(null);
      setDraggingItemId(null);

      setFeedback({
        type: "error",
        itemId,
        binId,
        message: `Not quite! ${item.name} does not go in ${bin.name}. ${item.hint}`,
      });

      scheduleTimer(() => {
        setShakingBinId((curr) => (curr === binId ? null : curr));
      }, 460);

      return false;
    },
    [scheduleTimer, sortedSet]
  );

  const resetSorting = useCallback(() => {
    clearScheduledTimers();
    setSortedIds([]);
    setSelectedItemId(null);
    setDraggingItemId(null);
    setHoveredBinId(null);
    setDepositingBinId(null);
    setShakingBinId(null);
    setFeedback(null);
  }, [clearScheduledTimers]);

  return {
    bins: WASTE_STREAMS,
    items: WASTE_ITEMS,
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
  };
}
