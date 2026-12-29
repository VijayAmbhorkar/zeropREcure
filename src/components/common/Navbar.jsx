import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import companyLogo from "../../assets/images/logo/company-logo.png";
import { BRAND_INFO, NAV_LINKS } from "../../data/navigationData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`sticky-top precure-navbar ${isScrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar navbar-expand-lg py-2" aria-label="Primary Navigation">
        <div className="container">
          <Link
            className="precure-brand"
            to="/"
            onClick={closeMenu}
            data-cursor="link"
            aria-label="ZeroPrecure Home"
          >
            <img
              src={companyLogo}
              alt="ZeroPrecure pREcure official logo"
              className="precure-brand__logo"
              width="36"
              height="36"
              loading="eager"
              fetchPriority="high"
            />
            {/* <span className="precure-brand__text">
              <span className="precure-brand__title">
                {BRAND_INFO.name}{" "}
                <span className="fw-semibold text-muted small">/ {BRAND_INFO.shortName}</span>
              </span>
              <span className="precure-brand__sub">{BRAND_INFO.tagline}</span>
            </span> */}
          </Link>

          <button
            className="navbar-toggler precure-toggler"
            type="button"
            aria-controls="precurePrimaryNav"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"} fs-5`} aria-hidden="true" />
          </button>

          <div
            className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
            id="precurePrimaryNav"
          >
            <ul className="navbar-nav mx-auto my-2 my-lg-0 align-items-lg-center gap-lg-1">
              {NAV_LINKS.map((item) => (
                <li className="nav-item" key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    onClick={closeMenu}
                    data-cursor="link"
                    className={({ isActive }) =>
                      `nav-link precure-nav-link ${isActive ? "active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center pt-2 pt-lg-0">
              <Link
                to={BRAND_INFO.ctaPath}
                onClick={closeMenu}
                data-cursor="link"
                className="btn precure-nav-cta d-inline-flex align-items-center gap-2"
              >
                <span>{BRAND_INFO.ctaLabel}</span>
                <i className="bi bi-arrow-right-short fs-5 lh-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
