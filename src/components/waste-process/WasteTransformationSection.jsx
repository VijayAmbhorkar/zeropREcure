import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MRF_OVERVIEW_STEPS,
  WASTE_PROCESS_STREAMS,
} from "../../data/wasteProcessData";
import { useWasteProcessAnimation } from "../../hooks/useWasteProcessAnimation";
import MRFPlant from "./MRFPlant";
import ProcessFlow from "./ProcessFlow";
import RecoveryOutput from "./RecoveryOutput";
import WasteStreamSelector from "./WasteStreamSelector";

export default function WasteTransformationSection() {
  const [activeStreamId, setActiveStreamId] = useState(
    WASTE_PROCESS_STREAMS[0].id
  );
  const [activeStageId, setActiveStageId] = useState(
    WASTE_PROCESS_STREAMS[0].stages[0].id
  );

  const {
    sectionRef,
    isInView,
    hasEntered,
    reducedMotion,
    truckArriving,
    triggerTruckArrival,
  } = useWasteProcessAnimation();

  const activeStream = useMemo(
    () =>
      WASTE_PROCESS_STREAMS.find((item) => item.id === activeStreamId) ||
      WASTE_PROCESS_STREAMS[0],
    [activeStreamId]
  );

  const activeStage = useMemo(
    () =>
      activeStream.stages.find((stage) => stage.id === activeStageId) ||
      activeStream.stages[0],
    [activeStream, activeStageId]
  );

  useEffect(() => {
    if (hasEntered) {
      triggerTruckArrival();
    }
  }, [hasEntered, activeStreamId, triggerTruckArrival]);

  const handleSelectStream = useCallback((streamId) => {
    const nextStream = WASTE_PROCESS_STREAMS.find(
      (item) => item.id === streamId
    );
    if (!nextStream) return;
    setActiveStreamId(streamId);
    setActiveStageId(nextStream.stages[0].id);
  }, []);

  const handleSelectStage = useCallback((stageId) => {
    setActiveStageId(stageId);
  }, []);

  return (
    <section
      id="mrf-transformation"
      ref={sectionRef}
      className={`mrf-section ${!isInView ? "is-paused" : ""} ${
        reducedMotion ? "is-reduced-motion" : ""
      }`}
      style={{
        "--mrf-accent": activeStream.accentColor,
        "--mrf-soft": activeStream.softBg,
      }}
      aria-labelledby="mrf-section-heading"
    >
      <div className="container">
        {/* Section Header */}
        <div className="mrf-header text-center mx-auto">
          <span className="mrf-eyebrow">
            <i className="bi bi-gear-wide-connected" aria-hidden="true" />
            <span>Material Recovery Facility</span>
          </span>
          <h2 id="mrf-section-heading" className="mrf-heading">
            Inside the MRF: Where Waste Becomes Resources
          </h2>
          <p className="mrf-subtitle">
            Discover how collected waste moves through intelligent sorting and
            recovery processes to create a cleaner future.
          </p>

          <ol
            className="mrf-overview-strip"
            aria-label="End-to-end waste transformation sequence"
          >
            {MRF_OVERVIEW_STEPS.map((label) => (
              <li key={label} className="mrf-overview-step">
                {label}
              </li>
            ))}
          </ol>
        </div>

        {/* Interactive Single-Section MRF Console */}
        <div
          id="mrf-tabpanel"
          role="tabpanel"
          aria-labelledby={`mrf-tab-${activeStream.id}`}
          className="mrf-console"
        >
          <WasteStreamSelector
            streams={WASTE_PROCESS_STREAMS}
            activeStreamId={activeStream.id}
            onSelectStream={handleSelectStream}
          />

          <MRFPlant
            stream={activeStream}
            activeStage={activeStage}
            onSelectStage={handleSelectStage}
            isInView={isInView}
            truckArriving={truckArriving}
          />

          <ProcessFlow
            stream={activeStream}
            activeStage={activeStage}
            onSelectStage={handleSelectStage}
          />

          <RecoveryOutput stream={activeStream} />
        </div>
      </div>
    </section>
  );
}
