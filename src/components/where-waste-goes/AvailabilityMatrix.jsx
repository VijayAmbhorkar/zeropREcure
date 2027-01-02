import { useMemo } from "react";
import {
  AVAILABILITY_STATUS_LABELS,
  getAvailabilityMatrixRows,
} from "../../data/availability";
import Icon from "../common/Icon";

function StreamCell({ value }) {
  if (value === true) {
    return (
      <span className="wwg-stream-status wwg-stream-status--active">
        <Icon name="check-circle-fill" />
        <span>Active</span>
      </span>
    );
  }
  if (value === "upcoming") {
    return (
      <span className="wwg-stream-status wwg-stream-status--upcoming">
        <Icon name="clock" />
        <span>Upcoming</span>
      </span>
    );
  }
  return (
    <span className="wwg-stream-status wwg-stream-status--none" aria-label="Not available yet">
      &mdash;
    </span>
  );
}

export default function AvailabilityMatrix({ selectedStateId }) {
  const rows = useMemo(
    () => getAvailabilityMatrixRows(selectedStateId),
    [selectedStateId],
  );

  return (
    <div className="wwg-matrix-card d-flex flex-column justify-content-between">
      <div>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <h3 className="h6 fw-bold mb-0 text-dark">
            State &times; Stream Availability Matrix
          </h3>
          <span className="small text-muted d-md-none">
            Swipe horizontally to view all columns &rarr;
          </span>
        </div>

        <div className="wwg-matrix-scroll">
          <table className="wwg-matrix-table">
            <thead>
              <tr>
                <th scope="col">City / District</th>
                <th scope="col">State</th>
                <th scope="col">Wet Waste</th>
                <th scope="col">Dry Waste</th>
                <th scope="col">Sanitary</th>
                <th scope="col">General</th>
                <th scope="col">Service Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const badgeClass =
                  row.status === "active"
                    ? "wwg-service-badge--active"
                    : row.status === "upcoming"
                      ? "wwg-service-badge--upcoming"
                      : "wwg-service-badge--planned";

                return (
                  <tr key={row.id}>
                    <td className="fw-bold">
                      {row.isAllCities ? (
                        <span className="wwg-service-badge wwg-service-badge--active">
                          All Cities Active
                        </span>
                      ) : (
                        row.city
                      )}
                    </td>
                    <td>{row.state}</td>
                    <td>
                      <StreamCell value={row.streams?.wet} />
                    </td>
                    <td>
                      <StreamCell value={row.streams?.dry} />
                    </td>
                    <td>
                      <StreamCell value={row.streams?.sanitary} />
                    </td>
                    <td>
                      <StreamCell value={row.streams?.general} />
                    </td>
                    <td>
                      <span className={`wwg-service-badge ${badgeClass}`}>
                        {row.note || AVAILABILITY_STATUS_LABELS[row.status]}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="wwg-map-legend border-top mt-3">
        <span className="wwg-map-legend__item">
          <span className="wwg-legend-dot wwg-legend-dot--active" aria-hidden="true" />
          <span>Active (Source Segregated Collection)</span>
        </span>
        <span className="wwg-map-legend__item">
          <span>&mdash; Not available yet</span>
        </span>
        <span className="wwg-map-legend__item">
          <span className="wwg-legend-dot wwg-legend-dot--upcoming" aria-hidden="true" />
          <span>Upcoming</span>
        </span>
      </div>
    </div>
  );
}
