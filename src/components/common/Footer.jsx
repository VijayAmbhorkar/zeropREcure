import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import companyLogo from "../../assets/images/logo/company-logo.png";
import { BRAND_INFO, CONTACT_INFO, NAV_LINKS, ROUTES, SOCIAL_LINKS, WASTE_STREAMS, getPickupPath } from "../../data/siteConfig";

const SOCIAL_ICONS = {
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  x: FaXTwitter,
  youtube: FaYoutube,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="precure-footer py-5">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-3">
            <Link
              to={ROUTES.HOME}
              className="d-inline-flex align-items-center gap-2 mb-3 text-white"
              data-cursor="link"
              aria-label="pREcure home"
            >
              <img
                src={companyLogo}
                alt="pREcure logo"
                width="75"
                height="75"
                loading="lazy"
                decoding="async"
                className="bg-white rounded-circle p-1"
                style={{ objectFit: "contain", aspectRatio: "1 / 1" }}
              />
              {/* <span className="fw-bold fs-6">
                {BRAND_INFO.shortName}
                <span className="fw-normal opacity-75 d-block small">
                  {BRAND_INFO.legalName}
                </span>
              </span> */}
            </Link>

            <p className="small text-light opacity-75 mb-3">
              QR-tracked, four-stream waste collection and resource recovery for
              households, schools, and organizations in Surat.
            </p>

            <div className="footer-contact d-flex flex-column gap-2 mb-3">
              <a href={`mailto:${CONTACT_INFO.email}`}>
                <span className="footer-contact__label">Email</span>
                {CONTACT_INFO.email}
              </a>
              <a href={`tel:+91${CONTACT_INFO.phone}`}>
                <span className="footer-contact__label">Phone / WhatsApp</span>
                {CONTACT_INFO.phone}
              </a>
            </div>

            <div className="d-flex align-items-center gap-2" aria-label="Social media channels">
              {SOCIAL_LINKS.map((social) => {
                const SocialIcon = SOCIAL_ICONS[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="precure-footer__social-link"
                    data-cursor="link"
                  >
                    <SocialIcon aria-hidden="true" focusable="false" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h2 className="h6 text-white fw-semibold mb-3">Explore</h2>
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

          <div className="col-6 col-md-3 col-lg-3">
            <h2 className="h6 text-white fw-semibold mb-3">Four Waste Streams</h2>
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

          <div className="col-12 col-md-6 col-lg-4">
            <h2 className="h6 text-white fw-semibold mb-3">Surat, Gujarat</h2>
            <p className="small text-light opacity-75 mb-3">
              Zero Waste India Management (MH) Pvt Ltd
              <br />
              Surat, Gujarat, India
            </p>
            <iframe
              className="precure-footer__map"
              src="https://www.google.com/maps?q=Surat%2C%20Gujarat%2C%20India&output=embed"
              title="Map showing Surat, Gujarat, India"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <hr className="border-secondary border-opacity-25 my-4" />
        <div className="small text-light opacity-75">
          &copy; {year} {BRAND_INFO.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
