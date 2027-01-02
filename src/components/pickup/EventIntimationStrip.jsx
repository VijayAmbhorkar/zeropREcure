import { Link } from "react-router-dom";
import { ROUTES } from "../../data/siteConfig";
import Icon from "../common/Icon";

export default function EventIntimationStrip() {
  return (
    <section className="event-strip-section" aria-labelledby="event-strip-heading">
      <div className="container">
        <div className="event-strip-card">
          <div className="row g-3 align-items-center justify-content-between">
            <div className="col-12 col-lg-8">
              <div className="d-flex align-items-center gap-2 mb-1">
                <Icon name="calendar" className="text-success" />
                <h2 id="event-strip-heading" className="h5 fw-bold mb-0 text-dark">
                  Event Waste Management &amp; Intimation
                </h2>
              </div>
              <p className="small text-muted mb-2">
                Organising a gathering of more than 100 people at an unlicensed venue in
                Surat? Register your event to intimate local authorities 3 working days in
                advance.
              </p>
              <div className="d-flex flex-wrap gap-3 small fw-semibold text-dark">
                <span className="d-inline-flex align-items-center gap-1">
                  <Icon name="check-circle-fill" className="text-success" />
                  <span>Quick online form</span>
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <Icon name="check-circle-fill" className="text-success" />
                  <span>4-stream segregated handover</span>
                </span>
              </div>
            </div>

            <div className="col-12 col-lg-4 d-flex justify-content-lg-end">
              <Link
                to={ROUTES.EVENT_REGISTRATION}
                className="btn btn-dark rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                data-cursor="link"
              >
                <span>Register Your Event</span>
                <Icon name="arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
