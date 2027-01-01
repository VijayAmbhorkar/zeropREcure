import dispatchProofImg from "../../assets/images/pickup/dispatch-proof.jpg";
import { DISPATCH_PROOFS } from "../../data/siteConfig";

export default function DispatchProofSection() {
  return (
    <section className="pickup-proof-section" aria-labelledby="dispatch-proof-heading">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-6">
            <figure className="pickup-proof-media mb-0">
              <img
                src={dispatchProofImg}
                alt="Four color-coded QR-tagged waste bins lined up beside a weighing scale and a pREcure supervisor logging digital dispatch proof on a tablet in front of a collection vehicle"
                width="1344"
                height="756"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <div className="col-12 col-lg-6">
            <span className="section-eyebrow mb-2">Traceable Handover</span>
            <h2 id="dispatch-proof-heading" className="h3 fw-bold mb-2">
              Real-Field Dispatch Proof &amp; Weight Logs
            </h2>
            <p className="small text-muted mb-3">
              Every QR-scanned collection produces a timestamped digital record linking
              your premises, route vehicle, and verified recovery destination.
            </p>

            <div className="d-flex flex-column gap-2">
              {DISPATCH_PROOFS.map((proof) => (
                <article
                  key={proof.id}
                  className="precure-surface-card p-3"
                  style={{ borderLeft: `4px solid ${proof.accentColor}` }}
                >
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                    <span className="fw-bold small text-dark">{proof.society}</span>
                    <span className="badge rounded-pill text-bg-light border text-dark">
                      {proof.batchCode} &middot; {proof.weight}
                    </span>
                  </div>
                  <div className="small text-muted d-flex flex-wrap justify-content-between gap-2">
                    <span>
                      {proof.streamLabel} &rarr; {proof.destination}
                    </span>
                    <span className="fw-semibold text-success">{proof.timestamp}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
