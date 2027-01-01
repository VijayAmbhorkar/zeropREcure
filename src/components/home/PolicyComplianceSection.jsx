import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { POLICY_COMPLIANCE_DATA } from "../../data/policyData";
import { WASTE_STREAMS, getPickupPath } from "../../data/siteConfig";
import BWGEligibilityModal from "../common/BWGEligibilityModal";
import Icon from "../common/Icon";

export default function PolicyComplianceSection() {
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);
  const navigate = useNavigate();

  const handleApplyStream = useCallback(
    (streamId, isBwgEligible) => {
      setIsEligibilityOpen(false);
      navigate(getPickupPath(streamId, { bwgEligible: isBwgEligible }));
    },
    [navigate]
  );

  return (
    <section
      id="government-policy"
      className="policy-section"
      aria-labelledby="policy-section-heading"
    >
      <div className="container">
        <div className="text-center mx-auto mb-4 mb-lg-5" style={{ maxWidth: "680px" }}>
          <span className="section-eyebrow mb-2">
            <Icon name="shield-check" />
            <span>{POLICY_COMPLIANCE_DATA.eyebrow}</span>
          </span>
          <h2 id="policy-section-heading" className="policy-section__title mb-0">
            {POLICY_COMPLIANCE_DATA.sectionTitle}
          </h2>
        </div>

        <div className="row g-4 g-lg-5 align-items-start">
          {/* Left Column: SWM Rules Overview & PDF Link */}
          <div className="col-12 col-lg-4">
            <h3 className="h4 fw-bold text-dark mb-3">
              {POLICY_COMPLIANCE_DATA.rulesHeading}
            </h3>
            {POLICY_COMPLIANCE_DATA.rulesParagraphs.map((paragraph) => (
              <p key={paragraph} className="small text-muted mb-3">
                {paragraph}
              </p>
            ))}

            <a
              href={POLICY_COMPLIANCE_DATA.pdfUrl}
              download="SWM-Rules-pREcure.pdf"
              className="btn policy-pdf-btn d-inline-flex align-items-center gap-2 mt-1"
              data-cursor="link"
            >
              <Icon name="download" />
              <span>{POLICY_COMPLIANCE_DATA.pdfCtaLabel}</span>
            </a>
          </div>

          {/* Right Column: Key Obligations & BWG Threshold Strip */}
          <div className="col-12 col-lg-8">
            <div className="mb-3">
              <h3 className="h4 fw-bold text-dark mb-1">
                {POLICY_COMPLIANCE_DATA.obligationsHeading}
              </h3>
              <p className="small text-muted mb-0">
                {POLICY_COMPLIANCE_DATA.obligationsSubtitle}
              </p>
            </div>

            <div className="row g-3 mb-3">
              {POLICY_COMPLIANCE_DATA.obligations.map((item) => (
                <div className="col-12 col-md-4 d-flex" key={item.id}>
                  <article className="policy-obligation-card w-100">
                    <div className="mb-3">
                      {item.type === "bins" ? (
                        <div className="policy-bins-row" aria-hidden="true">
                          {item.binColors.map((color) => (
                            <Icon
                              key={color}
                              name="trash"
                              className="policy-bin-icon"
                              style={{ color }}
                            />
                          ))}
                        </div>
                      ) : (
                        <span
                          className="policy-icon-badge"
                          style={{
                            backgroundColor: item.iconBg,
                            color: item.iconColor,
                          }}
                          aria-hidden="true"
                        >
                          <Icon name={item.icon} />
                        </span>
                      )}
                    </div>

                    <h4 className="h6 fw-bold text-dark mb-2">{item.title}</h4>
                    <p className="small text-muted mb-0">{item.description}</p>
                  </article>
                </div>
              ))}
            </div>

            <div className="policy-bwg-card">
              <h4 className="h6 fw-bold text-dark mb-3">
                {POLICY_COMPLIANCE_DATA.bwgHeading}
              </h4>

              <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-3">
                <dl className="policy-bwg-metrics mb-0">
                  {POLICY_COMPLIANCE_DATA.bwgMetrics.map((metric) => (
                    <div className="policy-bwg-metric" key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  className="btn policy-eligibility-btn d-inline-flex align-items-center justify-content-center gap-2"
                  onClick={() => setIsEligibilityOpen(true)}
                  data-cursor="link"
                >
                  <Icon name="check-circle" />
                  <span>{POLICY_COMPLIANCE_DATA.checkEligibilityLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BWGEligibilityModal
        isOpen={isEligibilityOpen}
        streams={WASTE_STREAMS}
        selectedStreamId={WASTE_STREAMS[0].id}
        onClose={() => setIsEligibilityOpen(false)}
        onApplyStream={handleApplyStream}
      />
    </section>
  );
}
