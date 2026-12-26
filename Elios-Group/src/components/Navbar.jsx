
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Cpu,
  PackageCheck,
  Zap,
  Building2
} from "lucide-react";

import "./Navbar.css";
import Logo from "../assets/logo/elios-group.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setPortfolioOpen(false);
  };

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  const divisions = [
    {
      name: "Elios Technologies",
      icon: Cpu,
      link: "/portfolio/technologies"
    },
    {
      name: "Elios Trade and Supplies",
      icon: PackageCheck,
      link: "/portfolio/trade"
    },
    {
      name: "Elios Energies",
      icon: Zap,
      link: "/portfolio/energies"
    },
    {
      name: "Elios Real Estate",
      icon: Building2,
      link: "/portfolio/real-estate"
    }
  ];

  const isHome = location.pathname === "/";
  const isAbout = location.pathname === "/about";
  const isPortfolio = location.pathname.startsWith("/portfolio");
  const isContact = location.pathname === "/contact";

  // Check kama mtumiaji yupo kwenye Real Estate
  const isRealEstate =
    location.pathname === "/portfolio/real-estate";

  // Get in Touch destination
  const getInTouchLink = isRealEstate
    ? "#estate-contact"
    : "/contact";

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* COMPANY LOGO */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="ELIOS Group Limited Home"
        >
          <img
            src={Logo}
            alt="ELIOS Group Limited"
            className="navbar-logo-image"
          />
        </Link>

        {/* NAVIGATION LINKS */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>

          <Link
            to="/"
            className={isHome ? "active-link" : ""}
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={isAbout ? "active-link" : ""}
            onClick={closeMenu}
          >
            About Us
          </Link>

          {/* PORTFOLIO DROPDOWN */}
          <div
            className={`navbar-portfolio ${
              portfolioOpen ? "portfolio-open" : ""
            }`}
            onMouseEnter={() => setPortfolioOpen(true)}
            onMouseLeave={() => setPortfolioOpen(false)}
          >
            <button
              type="button"
              className={`portfolio-trigger ${
                isPortfolio ? "active-link" : ""
              }`}
              onClick={() => setPortfolioOpen(!portfolioOpen)}
              aria-expanded={portfolioOpen}
            >
              Our Portfolio

              <ChevronDown
                size={15}
                className="portfolio-chevron"
              />
            </button>

            <div className="portfolio-dropdown">
              <div className="portfolio-simple-list">

                {divisions.map((division) => {
                  const Icon = division.icon;

                  return (
                    <Link
                      to={division.link}
                      className="portfolio-simple-link"
                      key={division.link}
                      onClick={closeMenu}
                    >
                      <span className="portfolio-simple-icon">
                        <Icon size={19} />
                      </span>

                      <span>{division.name}</span>
                    </Link>
                  );
                })}

              </div>
            </div>
          </div>

          <Link
            to="/contact"
            className={isContact ? "active-link" : ""}
            onClick={closeMenu}
          >
            Contact Us
          </Link>

        </nav>

        {/* CTA BUTTON */}
        <Link
          to={getInTouchLink}
          className="navbar-cta"
          onClick={closeMenu}
        >
          Get in Touch
          <ArrowUpRight size={17} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
