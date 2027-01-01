import { Link } from "react-router-dom";
import { ROUTES } from "../../data/siteConfig";

export default function CTASection({
  title = "Ready to Make Every Bin Count?",
  description = "Schedule QR-tracked doorstep waste collection or explore how transparent segregation powers cleaner recovery across Maharashtra.",
  primaryLabel = "PickUp Your Waste",
  primaryTo = ROUTES.PICKUP_YOUR_WASTE,
  secondaryLabel = "Where Waste Goes",
  secondaryTo = ROUTES.WHERE_WASTE_GOES,
}) {
  return (
    <section className="precure-cta-band py-5">
      <div className="container py-2">
        <div className="row align-items-center justify-content-between g-4">
          <div className="col-12 col-lg-7">
            <h2 className="section-title mb-2">{title}</h2>
            <p className="text-muted mb-0">{description}</p>
          </div>
          <div className="col-12 col-lg-5 d-flex flex-wrap gap-3 justify-content-lg-end">
            <Link
              to={primaryTo}
              data-cursor="link"
              className="btn btn-success rounded-pill px-4 py-2 fw-semibold"
            >
              {primaryLabel}
            </Link>
            <Link
              to={secondaryTo}
              data-cursor="link"
              className="btn btn-outline-dark rounded-pill px-4 py-2 fw-semibold"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
