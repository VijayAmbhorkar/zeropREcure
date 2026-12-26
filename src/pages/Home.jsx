import { Link } from "react-router-dom";
import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import SectionHeading from "../components/common/SectionHeading";
import HomeHero from "../components/home/HomeHero";
import { WASTE_BINS } from "../data/wasteBins";

const RECOVERY_PILLARS = [
  {
    icon: "bi-grid-1x2",
    title: "Four Clear Streams",
    description:
      "Color-coded wet, dry, sanitary, and general bins remove guesswork at home and in workplaces.",
  },
  {
    icon: "bi-shield-check",
    title: "Safe & Hygienic Handling",
    description:
      "Dedicated sanitary and special-care segregation protects sanitation workers from contamination and injury.",
  },
  {
    icon: "bi-arrow-repeat",
    title: "Higher Resource Recovery",
    description:
      "Keeping food moisture out of dry paper and plastics enables cleaner composting and genuine material recycling.",
  },
];

export default function Home() {
  return (
    <>
      <PageMeta
        title="ZeroPrecure | Smart Waste Segregation & Environmental Awareness"
        description="Discover responsible waste segregation with ZeroPrecure. Learn where wet, dry, sanitary and general waste belongs through interactive awareness."
      />

      <HomeHero />

      {/* <section id="how-it-works" className="py-5 bg-white border-top">
        <div className="container py-3">
          <SectionHeading
            eyebrow="Why Segregation Matters"
            title="From Everyday Bins to Cleaner Recovery"
            subtitle="When waste is separated accurately at source, organics return to soil, clean recyclables re-enter manufacturing, and hazardous items stay safely isolated."
          />

          <div className="row g-4">
            {RECOVERY_PILLARS.map((pillar) => (
              <div className="col-12 col-md-4" key={pillar.title}>
                <article className="precure-surface-card p-4 h-100">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                    style={{
                      width: "44px",
                      height: "44px",
                      backgroundColor: "rgba(22, 163, 74, 0.1)",
                      color: "var(--precure-green)",
                    }}
                  >
                    <i className={`bi ${pillar.icon} fs-5`} aria-hidden="true" />
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-2">{pillar.title}</h3>
                  <p className="text-muted small mb-0">{pillar.description}</p>
                </article>
              </div>
            ))}
          </div>

          <div className="row g-3 mt-4">
            {WASTE_BINS.map((bin) => (
              <div className="col-12 col-sm-6 col-lg-3" key={bin.id}>
                <div className="p-3 rounded-4 border bg-light bg-opacity-50 h-100">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span
                      className="rounded-circle d-inline-block"
                      style={{
                        width: "10px",
                        height: "10px",
                        backgroundColor: bin.accentColor,
                      }}
                    />
                    <h3 className="h6 fw-bold mb-0">{bin.name}</h3>
                  </div>
                  <p className="small text-muted mb-2">{bin.shortDescription}</p>
                  <Link
                    to="/waste-guide"
                    className="small fw-semibold text-decoration-none"
                    style={{ color: bin.accentColor }}
                  >
                    View sorting rules &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <CTASection />
    </>
  );
}
