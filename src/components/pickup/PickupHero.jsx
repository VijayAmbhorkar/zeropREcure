
import pickupHeroImg from "../../assets/images/pickup/pickup-hero.jpg";
import Icon from "../common/Icon";

export default function PickupHero({ onOpenEligibility }) {
  return (
    <section className="pickup-hero" aria-labelledby="pickup-hero-heading">
      <div className="container">
        <div className="row g-4 align-items-center">

          {/* Eyebrow - Always Top */}
          <div className="col-12">
            <span className="section-eyebrow mb-3">
              <Icon name="qr-scan" />
              <span>pREcure Doorstep Collection</span>
            </span>
          </div>

          {/* Hero Image */}
          <div className="col-12 col-lg-6 pickup-hero__media">
            <figure className="pickup-hero__media-card mb-0">
              <img
                src={pickupHeroImg}
                alt="Resident holding a green household waste bin with a QR code outside an Indian apartment gate while a uniformed pREcure collector scans it beside an arriving pREcure collection truck and electric two-wheeler"
                width="1344"
                height="756"
                loading="eager"
                fetchPriority="high"
                className="pickup-hero__img"
              />

              <figcaption className="pickup-hero__media-badge">
                <Icon name="upc-scan" className="text-success" />
                <span>
                  Live Doorstep QR Verification &middot; 4-Stream Collection
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Hero Content */}
          <div className="col-12 col-lg-6 pickup-hero__content">

            <h1 id="pickup-hero-heading" className="pickup-hero__title mb-3">
              PickUp Your Waste With QR-Tracked Precision
            </h1>

            <p className="text-muted mb-4">
              Keep your segregated Wet, Dry, Sanitary, and General bins ready at
              the gate. Our pREcure electric two-wheelers and collection trucks
              scan your QR tag at handover and issue verifiable dispatch proof
              to your society or premises.
            </p>

            <div className="d-flex flex-wrap gap-2 mb-4">
              <a
                href="#pickup-scheduler"
                className="btn btn-success rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                data-cursor="link"
              >
                <span>Schedule Doorstep PickUp</span>
                <Icon name="arrow-down-short" className="fs-5 lh-1" />
              </a>

              <button
                type="button"
                className="btn btn-outline-dark rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                onClick={onOpenEligibility}
                data-cursor="link"
              >
                <Icon name="clipboard-check" />
                <span>Check Eligibility</span>
              </button>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <span className="pickup-hero__trust-item">
                <Icon name="check-circle-fill" className="text-success" />
                <span>4-Color Bin Sync</span>
              </span>

              <span className="pickup-hero__trust-item">
                <Icon name="truck" className="text-primary" />
                <span>EV 2W &amp; Tipper Fleet</span>
              </span>

              <span className="pickup-hero__trust-item">
                <Icon name="shield-check" className="text-danger" />
                <span>BWG Compliant Manifest</span>
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
