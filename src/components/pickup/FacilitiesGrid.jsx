import { ACTIVE_FACILITIES } from "../../data/siteConfig";
import Icon from "../common/Icon";

export default function FacilitiesGrid({ onOpenFacilityModal }) {
  return (
    <section
      className="facilities-section"
      aria-labelledby="facilities-heading"
    >
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <span className="section-eyebrow mb-2">Authorized Infrastructure</span>
            <h2 id="facilities-heading" className="h3 fw-bold mb-1">
              Waste Processing &amp; Disposal Facilities
            </h2>
            <p className="small text-muted mb-0">
              pREcure-operated collection and processing infrastructure across Surat, Gujarat.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-dark rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2 align-self-start align-self-md-center"
            onClick={() => onOpenFacilityModal(null)}
            data-cursor="link"
          >
            <Icon name="building" />
            <span>Register as Facility</span>
          </button>
        </div>

        <div className="row g-3">
          {ACTIVE_FACILITIES.map((facility) => (
            <div className="col-12 col-md-6 col-lg-4 d-flex" key={facility.id}>
              <button
                type="button"
                className="facility-card"
                style={{
                  "--facility-accent": facility.accentColor,
                  "--facility-soft": facility.softBg,
                }}
                onClick={() => onOpenFacilityModal(facility)}
                data-cursor="link"
                aria-label={`Register ${facility.name}`}
              >
                <span className="facility-card__icon" aria-hidden="true">
                  <Icon name={facility.icon} />
                </span>
                <div>
                  <h3 className="facility-card__title">{facility.name}</h3>
                  <p className="facility-card__desc">{facility.description}</p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
