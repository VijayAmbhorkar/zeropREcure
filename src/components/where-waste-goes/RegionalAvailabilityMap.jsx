import { useMemo, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import indiaStatesGeo from "../../data/indiaStatesGeo.json";
import {
  AVAILABILITY_STATES,
  AVAILABILITY_STATUS_LABELS,
  getAvailabilityMarkers,
} from "../../data/availability";

const STATE_NAME_ALIASES = {
  "andaman and nicobar islands": "andaman-and-nicobar",
  "dadra and nagar haveli and daman and diu": "daman-and-diu",
};

function toStateSlug(name) {
  const normalized = String(name || "").trim().toLowerCase();
  return STATE_NAME_ALIASES[normalized] || normalized.replace(/\s+/g, "-");
}

function getStateColors(stateConfig, isSelected) {
  if (!stateConfig) {
    return {
      fill: "#e8edf2",
      stroke: "#cbd5e1",
      strokeWidth: 0.9,
      className: "wwg-geo",
    };
  }

  if (stateConfig.allCitiesActive || stateConfig.status === "active") {
    return {
      fill: "#dcfce7",
      stroke: "#16a34a",
      strokeWidth: isSelected || stateConfig.allCitiesActive ? 1.4 : 1.05,
      className: `wwg-geo wwg-geo--interactive wwg-geo--active${
        isSelected ? " is-selected" : ""
      }`,
    };
  }

  if (stateConfig.status === "upcoming") {
    return {
      fill: "#e0f2fe",
      stroke: "#0284c7",
      strokeWidth: isSelected ? 1.35 : 0.95,
      className: `wwg-geo wwg-geo--interactive wwg-geo--upcoming${
        isSelected ? " is-selected" : ""
      }`,
    };
  }

  return {
    fill: "#f1f5f9",
    stroke: "#94a3b8",
    strokeWidth: isSelected ? 1.35 : 0.9,
    className: `wwg-geo wwg-geo--interactive wwg-geo--planned${
      isSelected ? " is-selected" : ""
    }`,
  };
}

export default function RegionalAvailabilityMap({
  selectedStateId,
  onSelectState,
}) {
  const [hoveredItem, setHoveredItem] = useState(null);

  const stateById = useMemo(
    () =>
      AVAILABILITY_STATES.reduce((acc, item) => {
        acc[item.id] = item;
        return acc;
      }, {}),
    [],
  );

  const markers = useMemo(
    () => getAvailabilityMarkers(selectedStateId),
    [selectedStateId],
  );

  const projectionConfig = useMemo(() => {
    if (selectedStateId === "gujarat") {
      return { center: [71.5, 22.3], scale: 2500 };
    }
    if (selectedStateId === "maharashtra") {
      return { center: [76.5, 19.6], scale: 2200 };
    }
    if (selectedStateId === "rajasthan") {
      return { center: [74.2, 26.5], scale: 2100 };
    }
    if (selectedStateId === "goa") {
      return { center: [74.0, 15.4], scale: 5000 };
    }
    return { center: [82.0, 22.8], scale: 860 };
  }, [selectedStateId]);

  return (
    <div className="wwg-map-card">
      <div className="d-flex flex-column gap-2 mb-3">
        <div className="d-flex align-items-center justify-content-between gap-2">
          <h3 className="h6 fw-bold mb-0 text-dark">Interactive Regional Map</h3>
          <span className="small text-muted">Click a state to filter</span>
        </div>

        <div
          className="wwg-state-pills"
          role="group"
          aria-label="Filter regional availability by state"
        >
          <button
            type="button"
            className={`wwg-state-pill ${selectedStateId === "all" ? "is-active" : ""}`}
            onClick={() => onSelectState("all")}
            aria-pressed={selectedStateId === "all"}
          >
            All
          </button>

          {AVAILABILITY_STATES.map((entry) => {
            const isSelected = selectedStateId === entry.id;
            const dotColor =
              entry.status === "active"
                ? "#16a34a"
                : entry.status === "upcoming"
                  ? "#0284c7"
                  : "#94a3b8";

            return (
              <button
                key={entry.id}
                type="button"
                className={`wwg-state-pill ${isSelected ? "is-active" : ""}`}
                onClick={() => onSelectState(isSelected ? "all" : entry.id)}
                aria-pressed={isSelected}
              >
                <span
                  className="wwg-state-pill__dot"
                  style={{
                    backgroundColor: isSelected ? "#ffffff" : dotColor,
                  }}
                  aria-hidden="true"
                />
                <span>
                  {entry.state} &middot; {AVAILABILITY_STATUS_LABELS[entry.status]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="wwg-map-stage">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={projectionConfig}
          width={640}
          height={540}
          aria-label="pREcure India regional service availability map"
        >
          <Geographies geography={indiaStatesGeo}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const stateName = geo.properties?.name || "";
                const slug = toStateSlug(stateName);
                const stateConfig = stateById[slug];
                const isSelected = selectedStateId === slug;
                const appearance = getStateColors(stateConfig, isSelected);

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    tabIndex={stateConfig ? 0 : -1}
                    fill={appearance.fill}
                    stroke={appearance.stroke}
                    strokeWidth={appearance.strokeWidth}
                    className={appearance.className}
                    aria-label={
                      stateConfig
                        ? `${stateConfig.state}: ${
                            stateConfig.allCitiesActive
                              ? "All Cities Active"
                              : AVAILABILITY_STATUS_LABELS[stateConfig.status]
                          }`
                        : undefined
                    }
                    onClick={() => {
                      if (stateConfig) {
                        onSelectState(isSelected ? "all" : stateConfig.id);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (
                        stateConfig &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        onSelectState(isSelected ? "all" : stateConfig.id);
                      }
                    }}
                    onMouseEnter={() => {
                      if (stateConfig) {
                        setHoveredItem(
                          `${stateConfig.state}: ${
                            stateConfig.allCitiesActive
                              ? "All Cities Active"
                              : AVAILABILITY_STATUS_LABELS[stateConfig.status]
                          }`,
                        );
                      }
                    }}
                    onMouseLeave={() => setHoveredItem(null)}
                    style={{
                      outline: "none",
                      cursor: stateConfig ? "pointer" : "default",
                    }}
                  />
                );
              })
            }
          </Geographies>

          {markers.map((marker) => {
            const isActive = marker.status === "active";
            const isUpcoming = marker.status === "upcoming";
            const dotColor = isActive
              ? "#16a34a"
              : isUpcoming
                ? "#0284c7"
                : "#64748b";
            const placement = marker.labelPlacement || {
              dx: 8,
              dy: 3,
              anchor: "start",
            };

            return (
              <Marker
                key={`${marker.stateId}-${marker.id}`}
                coordinates={marker.coordinates}
                onMouseEnter={() =>
                  setHoveredItem(
                    `${marker.name}, ${marker.stateName} — ${marker.note}`,
                  )
                }
                onMouseLeave={() => setHoveredItem(null)}
              >
                {isActive && (
                  <circle
                    r={10}
                    fill="rgba(22, 163, 74, 0.2)"
                    stroke="#16a34a"
                    strokeWidth={1.2}
                    className="wwg-marker-pulse"
                  />
                )}
                {isUpcoming && (
                  <circle
                    r={8}
                    fill="rgba(2, 132, 199, 0.16)"
                    stroke="#0284c7"
                    strokeWidth={1.1}
                  />
                )}
                <circle
                  r={isActive ? 5 : 4.25}
                  fill={dotColor}
                  stroke="#ffffff"
                  strokeWidth={2}
                  className={isActive ? "wwg-marker-shine" : undefined}
                />
                <text
                  textAnchor={placement.anchor}
                  x={placement.dx}
                  y={placement.dy}
                  className="wwg-marker-label"
                >
                  {marker.name}
                </text>
              </Marker>
            );
          })}
        </ComposableMap>

        {hoveredItem && (
          <div className="wwg-map-tooltip" role="status" aria-live="polite">
            {hoveredItem}
          </div>
        )}
      </div>

      <div className="wwg-map-legend">
        <span className="wwg-map-legend__item">
          <span className="wwg-legend-dot wwg-legend-dot--active" aria-hidden="true" />
          <span>Active Hub / All-State</span>
        </span>
        <span className="wwg-map-legend__item">
          <span className="wwg-legend-dot wwg-legend-dot--upcoming" aria-hidden="true" />
          <span>Upcoming Hub</span>
        </span>
        <span className="wwg-map-legend__item">
          <span className="wwg-legend-dot wwg-legend-dot--planned" aria-hidden="true" />
          <span>Planned</span>
        </span>
      </div>
    </div>
  );
}
