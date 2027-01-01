import pickupHeroImg from "../../assets/images/pickup/pickup-hero.jpg";

export default function PickupHero({ onOpenEligibility }) {
  return (
    <section className="pickup-hero" aria-labelledby="pickup-hero-heading">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-6">
            <span className="section-eyebrow mb-3">
              <i className="bi bi-qr-code-scan" aria-hidden="true" />
              <span>pREcure Doorstep Collection &middot; Maharashtra</span>
            </span>

            <h1 id="pickup-hero-heading" className="pickup-hero__title mb-3">
              PickUp Your Waste With QR-Tracked Precision
            </h1>

            <p className="text-muted mb-4">
              Keep your segregated Wet, Dry, Sanitary, and General bins ready at the gate.
              Our pREcure electric two-wheelers and collection trucks scan your QR tag at
              handover and issue verifiable dispatch proof to your society or premises.
            </p>

            <div className="d-flex flex-wrap gap-2 mb-4">
              <a
                href="#pickup-scheduler"
                className="btn btn-success rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                data-cursor="link"
              >
                <span>Schedule Doorstep PickUp</span>
                <i className="bi bi-arrow-down-short fs-5 lh-1" aria-hidden="true" />
              </a>

              <button
                type="button"
                className="btn btn-outline-dark rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                onClick={onOpenEligibility}
                data-cursor="link"
              >
                <i className="bi bi-clipboard2-check" aria-hidden="true" />
                <span>Check Eligibility</span>
              </button>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <span className="pickup-hero__trust-item">
                <i className="bi bi-check-circle-fill text-success" aria-hidden="true" />
                <span>4-Color Bin Sync</span>
              </span>
              <span className="pickup-hero__trust-item">
                <i className="bi bi-truck text-primary" aria-hidden="true" />
                <span>EV 2W &amp; Tipper Fleet</span>
              </span>
              <span className="pickup-hero__trust-item">
                <i className="bi bi-shield-check text-danger" aria-hidden="true" />
                <span>BWG Compliant Manifest</span>
              </span>
            </div>
          </div>

          <div className="col-12 col-lg-6">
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
                <i className="bi bi-upc-scan text-success" aria-hidden="true" />
                <span>Live Doorstep QR Verification &middot; 4-Stream Collection</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
