import { STAKEHOLDERS_PANELS } from "../../data/siteConfig";
import CountUpNumber from "../common/CountUpNumber";

export default function StakeholdersStats() {
  return (
    <section
      className="stakeholders-section"
      aria-labelledby="stakeholders-heading"
    >
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: "700px" }}>
          <span className="stakeholders-eyebrow mb-1">
            Stakeholders Involved
          </span>
          <h2 id="stakeholders-heading" className="h4 fw-bold text-dark mb-1">
            Participation at a Glance &mdash; Zero Waste Surat Initiative
          </h2>
        </div>

        <div className="row g-3 g-lg-4">
          {STAKEHOLDERS_PANELS.map((panel) => (
            <div className="col-12 col-lg-6 d-flex" key={panel.id}>
              <div
                className="stakeholders-panel w-100"
                style={{ "--panel-accent": panel.accentColor }}
              >
                <div className="stakeholders-panel__grid">
                  {panel.items.map((metric) => (
                    <div className="stakeholders-metric" key={metric.id}>
                      <span className="stakeholders-metric__label">
                        {metric.label}
                      </span>
                      <CountUpNumber
                        end={metric.value}
                        format={metric.format}
                        suffix={metric.suffix}
                        className="stakeholders-metric__value"
                      />
                      <span className="stakeholders-metric__sub">
                        {metric.sublabel}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
