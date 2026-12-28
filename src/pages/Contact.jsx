import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import SectionHeading from "../components/common/SectionHeading";

export default function Contact() {
  return (
    <>
      <PageMeta
        title="Contact Us | ZeroPrecure (pREcure)"
        description="Connect with ZeroPrecure (pREcure) for community waste awareness drives and segregation partnerships."
      />

      <section className="py-5">
        <div className="container py-3">
          <SectionHeading
            as="h1"
            eyebrow="Get in Touch"
            title="Partner With ZeroPrecure"
            subtitle="Reach out to collaborate on residential waste awareness programs, campus drives, or transparent segregation initiatives."
          />

          <div className="row justify-content-center">
            <div className="col-12 col-lg-7">
              <div className="precure-surface-card p-4 p-md-5">
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="mb-3">
                    <label htmlFor="contactName" className="form-label fw-semibold small">
                      Full Name
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      className="form-control"
                      placeholder="Your name"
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
                      placeholder="Tell us about your community or inquiry..."
                    />
                  </div>
                  <button type="submit" className="btn btn-success rounded-pill px-4 fw-semibold">
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
