import { Link } from "react-router-dom";
import companyLogo from "../../assets/images/logo/company-logo.png";
import {
  BRAND_INFO,
  NAV_LINKS,
  ROUTES,
  WASTE_STREAMS,
  getPickupPath,
} from "../../data/siteConfig";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="precure-footer py-5">
      <div className="container">
        <div className="row g-4 align-items-start justify-content-between">
          <div className="col-12 col-lg-4">
            <Link
              to={ROUTES.HOME}
              className="d-inline-flex align-items-center gap-2 mb-3 text-white"
              data-cursor="link"
            >
              <img
                src={companyLogo}
                alt={`${BRAND_INFO.shortName} logo`}
                width="36"
                height="36"
                loading="lazy"
                decoding="async"
                className="bg-white rounded-circle p-1"
                style={{ objectFit: "contain", aspectRatio: "1 / 1" }}
              />
              <span className="fw-bold fs-5">
                {BRAND_INFO.shortName}{" "}
                <span className="fw-normal opacity-75 small">
                  | {BRAND_INFO.legalName}
                </span>
              </span>
            </Link>
            <p className="small text-light opacity-75 mb-0">
              Empowering households, housing societies, and Bulk Waste Generators across{" "}
              {BRAND_INFO.region} with QR-tracked four-stream waste segregation and
              transparent material recovery.
            </p>
          </div>

          <div className="col-6 col-md-4 col-lg-3">
            <h3 className="h6 text-white fw-semibold mb-3">Explore</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} data-cursor="link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-4">
            <h3 className="h6 text-white fw-semibold mb-3">Four Waste Streams</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {WASTE_STREAMS.map((stream) => (
                <li key={stream.id}>
                  <Link
                    to={getPickupPath(stream.id)}
                    className="d-inline-flex align-items-center gap-2"
                    data-cursor="link"
                  >
                    <span
                      className="rounded-circle d-inline-block flex-shrink-0"
                      style={{
                        width: "8px",
                        height: "8px",
                        backgroundColor: stream.accentColor,
                        border:
                          stream.id === "general"
                            ? "1px solid rgba(255,255,255,0.45)"
                            : "none",
                      }}
                      aria-hidden="true"
                    />
                    <span>{stream.footerLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-secondary border-opacity-25 my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 small text-light opacity-75">
          <span>
            &copy; {year} {BRAND_INFO.legalName} ({BRAND_INFO.shortName}). All rights reserved.
          </span>
          <span>{BRAND_INFO.tagline} &middot; {BRAND_INFO.region}</span>
        </div>
      </div>
    </footer>
  );
}
