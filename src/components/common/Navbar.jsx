import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import companyLogo from "../../assets/images/logo/company-logo.png";
import Icon from "./Icon";
import { BRAND_INFO, NAV_LINKS, ROUTES } from "../../data/siteConfig";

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
    <header
      className={`sticky-top precure-navbar ${isScrolled ? "is-scrolled" : ""}`}
    >
      <nav
        className="navbar navbar-expand-lg py-2"
        aria-label="Primary Navigation"
      >
        <div className="container">
          <Link
            className="precure-brand"
            to={ROUTES.HOME}
            onClick={closeMenu}
            data-cursor="link"
            aria-label={`${BRAND_INFO.shortName} Waste Guide`}
          >
            <img
              src={companyLogo}
              alt={`${BRAND_INFO.shortName} official logo`}
              className="precure-brand__logo"
              width="90"
              height="90"
              loading="eager"
              fetchPriority="high"
            />
          </Link>

          <button
            className="navbar-toggler precure-toggler"
            type="button"
            aria-controls="precurePrimaryNav"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <Icon name={isOpen ? "close" : "menu"} className="fs-5" />
          </button>

          <div
            className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
            id="precurePrimaryNav"
          >
            <ul className="navbar-nav ms-auto my-2 my-lg-0 align-items-lg-center gap-lg-1">
              {NAV_LINKS.map((item) => (
                <li className="nav-item" key={item.path}>
                  <NavLink
                    to={item.path}
                    end={Boolean(item.end)}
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

          </div>
        </div>
      </nav>
    </header>
  );
}
