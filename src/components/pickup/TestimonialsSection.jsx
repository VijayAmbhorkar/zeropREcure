import { COMMUNITY_TESTIMONIALS } from "../../data/siteConfig";

export default function TestimonialsSection() {
  return (
    <section
      className="pickup-testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: "660px" }}>
          <span className="section-eyebrow mb-2">Community Trust</span>
          <h2 id="testimonials-heading" className="h3 fw-bold mb-1">
            Trusted by Housing Societies &amp; Campuses
          </h2>
          <p className="small text-muted mb-0">
            How residential committees and facility teams across Maharashtra maintain clean
            four-stream compliance.
          </p>
        </div>

        <div className="row g-3 g-lg-4">
          {COMMUNITY_TESTIMONIALS.map((item) => (
            <div className="col-12 col-md-4 d-flex" key={item.id}>
              <article className="precure-surface-card p-4 d-flex flex-column justify-content-between w-100">
                <div>
                  <span className="badge rounded-pill text-bg-light border text-success mb-3">
                    {item.streamTag}
                  </span>
                  <p className="small text-dark mb-3">&ldquo;{item.quote}&rdquo;</p>
                </div>
                <div className="pt-3 border-top">
                  <div className="fw-bold small text-dark">{item.author}</div>
                  <div className="small text-muted">
                    {item.role} &middot; {item.city}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
