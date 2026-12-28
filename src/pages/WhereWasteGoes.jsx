import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import SectionHeading from "../components/common/SectionHeading";

const JOURNEY_STEPS = [
  {
    step: "Wet Waste",
    destination: "Composting & Biogas",
    detail: "Organic kitchen scraps and yard waste convert into nutrient-rich compost and clean energy.",
  },
  {
    step: "Dry Waste",
    destination: "Material Recovery Facilities",
    detail: "Clean plastics, paper, glass, and metals are sorted, baled, and recycled into new products.",
  },
  {
    step: "Sanitary Waste",
    destination: "Authorized Safe Treatment",
    detail: "Wrapped hygiene and medical waste is routed to compliant treatment units away from general recyclables.",
  },
  {
    step: "General Waste",
    destination: "Controlled Residual Handling",
    detail: "Non-recyclable and special-care household items such as broken ceramics or bulbs are managed safely.",
  },
];

export default function WhereWasteGoes() {
  return (
    <>
      <PageMeta
        title="Where Waste Goes | ZeroPrecure (pREcure)"
        description="Track the downstream journey of wet, dry, sanitary, and general waste streams with ZeroPrecure."
      />

      <section className="py-5">
        <div className="container py-3">
          <SectionHeading
            as="h1"
            eyebrow="Transparent Waste Tech"
            title="Where Your Waste Goes"
            subtitle="Every bin connects to a dedicated recovery or safe-treatment pathway once separated cleanly at source."
          />

          <div className="row g-4">
            {JOURNEY_STEPS.map((item) => (
              <div className="col-12 col-md-6" key={item.step}>
                <article className="precure-surface-card p-4 h-100">
                  <span className="section-eyebrow mb-2">{item.step}</span>
                  <h2 className="h5 fw-bold mb-2">{item.destination}</h2>
                  <p className="text-muted small mb-0">{item.detail}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
