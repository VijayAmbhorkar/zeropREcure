import { BRAND_INFO } from "../../data/siteConfig";
import Icon from "../common/Icon";

const MOVEMENT_POINTS = [
  "Ground-level community & school campaign archives",
  "Field research, waste audits, and volunteer impact reports",
  "Comprehensive policy advocacy and zero-waste public awareness",
];

export default function ZeroWasteMovementBanner() {
  return (
    <section
      className="wwg-movement-section"
      aria-labelledby="zero-waste-movement-heading"
    >
      <div className="wwg-movement-card">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-7">
            <span className="section-eyebrow mb-2">
              Our Sister Platform &amp; Social Initiative
            </span>
            <h2
              id="zero-waste-movement-heading"
              className="h3 fw-bold text-dark mb-2"
            >
              Explore the Zero Waste Movement
            </h2>
            <p className="small text-muted mb-3">
              Want to see detailed field operations, school campaign archives,
              and volunteer impact reports in action? While pREcure powers
              doorstep segregation and recovery collection across regional hubs,
              our sister portal showcases the grassroots movement driving
              zero-waste awareness.
            </p>

            <ul className="list-unstyled d-flex flex-column gap-2 small text-dark mb-0">
              {MOVEMENT_POINTS.map((point) => (
                <li key={point} className="d-flex align-items-start gap-2">
                  <Icon
                    name="check-circle-fill"
                    className="text-success mt-1"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-12 col-lg-5 d-flex flex-column gap-3">
            <figure className="wwg-movement-preview mb-0">
              <img
                src="/media/segregation-campaign.jpg"
                alt="Zero Waste Movement community segregation drive and field volunteers in action"
                width="1344"
                height="756"
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div>
              <a
                href={BRAND_INFO.movementUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn wwg-movement-btn w-100 d-inline-flex align-items-center justify-content-center gap-2"
                data-cursor="link"
              >
                <span>Visit ZERO WASTE MOVEMENT</span>
                <Icon name="box-arrow-up-right" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
