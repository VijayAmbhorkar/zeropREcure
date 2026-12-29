import { Link } from "react-router-dom";
import companyLogo from "../../assets/images/logo/company-logo.png";
import { BRAND_INFO, NAV_LINKS } from "../../data/navigationData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="precure-footer py-5">
      <div className="container">
        <div className="row g-4 align-items-start justify-content-between">
          <div className="col-12 col-lg-4">
            <Link to="/" className="d-inline-flex align-items-center gap-2 mb-3 text-white">
              <img
                src={companyLogo}
                alt="ZeroPrecure pREcure logo"
                width="34"
                height="34"
                loading="lazy"
                decoding="async"
                className="bg-white rounded-circle p-1"
                style={{ objectFit: "contain" }}
              />
              <span className="fw-bold fs-5">
                {BRAND_INFO.name} <span className="fw-normal opacity-75">({BRAND_INFO.shortName})</span>
              </span>
            </Link>
            <p className="small text-secondary mb-0">
              Empowering households and communities across India with transparent, responsible
              four-stream waste segregation and environmental awareness.
            </p>
          </div>

          <div className="col-6 col-md-4 col-lg-3">
            <h3 className="h6 text-white fw-semibold mb-3">Explore</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-4">
            <h3 className="h6 text-white fw-semibold mb-3">Four Waste Streams</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-secondary mb-0">
              <li>Green Bin — Wet &amp; Organic Waste</li>
              <li>Blue Bin — Dry &amp; Recyclable Waste</li>
              <li>Red Bin — Sanitary &amp; Hygiene Waste</li>
              <li>Black Bin — General &amp; Special Care</li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary border-opacity-25 my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 small text-secondary">
          <span>&copy; {year} ZeroPrecure (pREcure). All rights reserved.</span>
          <span>{BRAND_INFO.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
