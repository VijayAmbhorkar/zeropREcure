import { PICKUP_STEPS } from "../../data/siteConfig";
import Icon from "../common/Icon";

export default function QRCollectionStrip() {
  return (
    <section className="pickup-qr-strip" aria-labelledby="qr-strip-heading">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: "660px" }}>
          <span className="section-eyebrow mb-2">How Doorstep Collection Works</span>
          <h2 id="qr-strip-heading" className="h3 fw-bold mb-1">
            Simple 3-Step QR-Verified Collection
          </h2>
          <p className="small text-muted mb-0">
            Zero guesswork from your bin to the Material Recovery Facility.
          </p>
        </div>

        <div className="row g-3">
          {PICKUP_STEPS.map((item) => (
            <div className="col-12 col-md-4" key={item.step}>
              <article className="pickup-step-card d-flex align-items-start gap-3">
                <div className="pickup-step-card__icon" aria-hidden="true">
                  <Icon name={item.icon} />
                </div>
                <div>
                  <span className="small fw-bold text-success d-block mb-1">
                    Step {item.step}
                  </span>
                  <h3 className="h6 fw-bold mb-1">{item.title}</h3>
                  <p className="small text-muted mb-0">{item.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
