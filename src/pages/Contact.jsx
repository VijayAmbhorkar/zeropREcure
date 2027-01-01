import { useState } from "react";
import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import SectionHeading from "../components/common/SectionHeading";
import { BRAND_INFO, ROUTES } from "../data/siteConfig";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <PageMeta
        title="Contact Us | pREcure — Zero Waste India Management (MH) Pvt Ltd"
        description="Connect with Zero Waste India Management (MH) Pvt Ltd (pREcure) for Maharashtra BWG collection, society onboarding, and awareness drives."
        canonicalPath={ROUTES.CONTACT}
      />

      <section className="py-5">
        <div className="container py-3">
          <SectionHeading
            as="h1"
            eyebrow="Get in Touch"
            title={`Partner With ${BRAND_INFO.shortName}`}
            subtitle={`Reach out to ${BRAND_INFO.legalName} to collaborate on housing society pickups, BWG compliance, or community segregation initiatives.`}
          />

          <div className="row justify-content-center">
            <div className="col-12 col-lg-7">
              <div className="precure-surface-card p-4 p-md-5">
                {submitted ? (
                  <div className="text-center py-3" role="status" aria-live="polite">
                    <i
                      className="bi bi-check-circle-fill text-success fs-1 d-block mb-2"
                      aria-hidden="true"
                    />
                    <h2 className="h5 fw-bold mb-2">Inquiry Noted</h2>
                    <p className="text-muted small mb-3">
                      Thank you, {name.trim()}. Our {BRAND_INFO.shortName} operations desk
                      will review your inquiry regarding {BRAND_INFO.region}.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline-dark rounded-pill px-4 fw-semibold"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="contactName" className="form-label fw-semibold small">
                        Full Name
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        className="form-control"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="contactEmail" className="form-label fw-semibold small">
                        Email Address
                      </label>
                      <input
                        id="contactEmail"
                        type="email"
                        className="form-control"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="contactMessage" className="form-label fw-semibold small">
                        Message
                      </label>
                      <textarea
                        id="contactMessage"
                        rows="4"
                        className="form-control"
                        placeholder="Tell us about your society, campus, or inquiry..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-success rounded-pill px-4 fw-semibold">
                      Send Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
