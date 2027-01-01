import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import SectionHeading from "../components/common/SectionHeading";
import { BRAND_INFO, ROUTES } from "../data/siteConfig";

export default function About() {
  return (
    <>
      <PageMeta
        title="About pREcure | Zero Waste India Management (MH) Pvt Ltd"
        description="Learn how Zero Waste India Management (MH) Pvt Ltd (pREcure) empowers cleaner neighborhoods and compliant BWG recovery across Maharashtra."
        canonicalPath={ROUTES.ABOUT}
      />

      <section className="py-5">
        <div className="container py-3">
          <SectionHeading
            as="h1"
            eyebrow="Our Mission"
            title={`About ${BRAND_INFO.shortName} — ${BRAND_INFO.legalName}`}
            subtitle="Building practical waste segregation habits and transparent QR-tracked collection systems for cleaner neighborhoods and safer material recovery."
          />

          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <article className="precure-surface-card p-4 p-md-5">
                <h2 className="h5 fw-bold mb-3">Transparent Waste Tech for Everyday Citizens</h2>
                <p className="text-muted mb-3">
                  Effective waste management begins before collection trucks arrive.{" "}
                  <strong>{BRAND_INFO.legalName}</strong> ({BRAND_INFO.shortName}) focuses on
                  clear source segregation across four distinct streams: Green Wet, Blue Dry,
                  Red Sanitary, and Charcoal General Waste.
                </p>
                <p className="text-muted mb-0">
                  By combining public education with QR-verified doorstep pickup and
                  transparent Material Recovery Facility (MRF) routing across Maharashtra,{" "}
                  {BRAND_INFO.shortName} helps households, residential societies, and Bulk
                  Waste Generators divert recoverable materials from landfills while
                  safeguarding sanitation teams.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
