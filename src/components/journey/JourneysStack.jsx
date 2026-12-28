import { useCallback, useEffect, useRef, useState } from "react";
import { TRUCK_JOURNEYS } from "../../data/truckJourneysData";
// import JourneyProgress from "./JourneyProgress";
import TruckJourneySection from "./TruckJourneySection";

export default function JourneysStack() {
  const [activeStreamId, setActiveStreamId] = useState(TRUCK_JOURNEYS[0].id);
  const sectionRefs = useRef({});

  const registerSection = useCallback((id, node) => {
    if (node) {
      sectionRefs.current[id] = node;
    } else {
      delete sectionRefs.current[id];
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.IntersectionObserver !== "function") {
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        let bestMatch = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestMatch || entry.intersectionRatio > bestMatch.intersectionRatio) {
              bestMatch = entry;
            }
          }
        }
        if (bestMatch) {
          const id = bestMatch.target.getAttribute("data-stream-id");
          if (id) {
            setActiveStreamId(id);
          }
        }
      },
      {
        rootMargin: "-28% 0px -42% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    const nodes = Object.values(sectionRefs.current);
    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  const handleSelectStream = useCallback((streamId) => {
    const target = sectionRefs.current[streamId];
    if (!target) return;
    setActiveStreamId(streamId);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <section
      id="waste-journey"
      className="pj-stack-section"
      aria-labelledby="waste-journey-intro"
    >
      <div className="container">
        <div className="pj-intro text-center mx-auto">
          <span className="pj-intro__eyebrow">
            <i className="bi bi-leaf-fill text-success" aria-hidden="true" />
            <span>Waste Journey</span>
          </span>
          <p id="waste-journey-intro" className="pj-intro__heading">
            From Your Hand to a <span className="text-success">Cleaner Planet</span>
          </p>
          <p className="pj-intro__subtitle">
            See how each type of waste is collected, processed and given a new life.
          </p>
        </div>
      </div>

      {/* <JourneyProgress
        journeys={TRUCK_JOURNEYS}
        activeStreamId={activeStreamId}
        onSelectStream={handleSelectStream}
      /> */}

      <div className="pj-journeys-list">
        {TRUCK_JOURNEYS.map((journey) => (
          <TruckJourneySection
            key={journey.id}
            journey={journey}
            onRegisterSection={registerSection}
          />
        ))}
      </div>
    </section>
  );
}
