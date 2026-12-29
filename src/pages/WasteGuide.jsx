import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import SectionHeading from "../components/common/SectionHeading";
import { WASTE_BINS } from "../data/wasteBins";

export default function WasteGuide() {
  return (
    <>
      <PageMeta
        title="Waste Guide | ZeroPrecure (pREcure)"
        description="Reference guide for sorting wet, dry, sanitary, and general household waste safely with ZeroPrecure."
      />

      <section className="py-5">
        <div className="container py-3">
          <SectionHeading
            as="h1"
            eyebrow="Sorting Reference"
            title="pREcure Waste Segregation Guide"
            subtitle="Use these four color-coded categories as a daily reference for responsible household and community waste sorting."
          />

          <div className="row g-4">
            {WASTE_BINS.map((bin) => (
              <div className="col-12 col-md-6" key={bin.id}>
                <article className="precure-surface-card p-4 h-100 d-flex align-items-center gap-4">
                  <img
                    src={bin.image}
                    alt={bin.imageAlt}
                    width="864"
                    height="1152"
                    loading="lazy"
                    style={{
                      width: "86px",
                      height: "auto",
                      maxHeight: "130px",
                      objectFit: "contain",
                    }}
                  />
                  <div>
                    <span
                      className="waste-bin-badge mb-2"
                      style={{
                        backgroundColor: bin.softBg,
                        color: bin.accentColor,
                      }}
                    >
                      {bin.badge}
                    </span>
                    <h2 className="h5 fw-bold mb-2">{bin.name}</h2>
                    <p className="text-muted small mb-0">{bin.shortDescription}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to Practice Sorting?"
        description="Return to the interactive ZeroPrecure hero tray to test your segregation knowledge."
        primaryLabel="Try Interactive Sorter"
        primaryTo="/"
        secondaryLabel="Where Waste Goes"
        secondaryTo="/where-waste-goes"
      />
    </>
  );
}
