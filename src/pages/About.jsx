import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import SectionHeading from "../components/common/SectionHeading";

export default function About() {
  return (
    <>
      <PageMeta
        title="About pREcure | ZeroPrecure"
        description="Learn about ZeroPrecure (pREcure), an environmental awareness and transparent waste segregation initiative."
      />

      <section className="py-5">
        <div className="container py-3">
          <SectionHeading
            as="h1"
            eyebrow="Our Mission"
            title="About ZeroPrecure (pREcure)"
            subtitle="Building practical waste segregation habits and transparent tracking systems for cleaner neighborhoods and safer material recovery."
          />

          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="precure-surface-card p-4 p-md-5">
                <h2 className="h5 fw-bold mb-3">Transparent Waste Tech for Everyday Citizens</h2>
                <p className="text-muted mb-3">
                  Effective waste management begins before collection trucks arrive. ZeroPrecure
                  focuses on simple, clear source segregation across four distinct streams: Wet,
                  Dry, Sanitary, and General Waste.
                </p>
                <p className="text-muted mb-0">
                  By combining public education with transparent downstream routing, pREcure helps
                  households, institutions, and local communities divert recoverable materials from
                  landfills while safeguarding sanitation teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
