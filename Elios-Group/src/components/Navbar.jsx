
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
      number: "01",
      name: "Elios Technologies",
      description:
        "Networking, cybersecurity, smart systems, cloud services and software development.",
      icon: Cpu,
      link: "/portfolio/technologies",
      theme: "technologies"
    },
    {
      number: "02",
      name: "Elios Trade and Supplies",
      description:
        "Office, industrial, construction and safety supplies, procurement and logistics.",
      icon: PackageCheck,
      link: "/portfolio/trade",
      theme: "trade"
    },
    {
      number: "03",
      name: "Elios Energies",
      description:
        "Solar energy, petroleum products, lubricants and backup power solutions.",
      icon: Zap,
      link: "/portfolio/energies",
      theme: "energies"
    },
    {
      number: "04",
      name: "Elios Real Estate",
      description:
        "Land acquisition and sales, property development, valuation and advisory.",
      icon: Building2,
      link: "/portfolio/real-estate",
      theme: "real-estate"
    }
  ];

  const isHome = location.pathname === "/";
  const isAbout = location.pathname === "/about";
  const isPortfolio = location.pathname.startsWith("/portfolio");
  const isContact = location.pathname === "/contact";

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
            alt="ELIOS Group Limited - One stop solution across Technology, Energy and Supplies"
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

          {/* PORTFOLIO MEGA MENU */}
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
              <div className="portfolio-dropdown-inner">

                {/* DROPDOWN INTRODUCTION */}
                <div className="portfolio-dropdown-heading">
                  <span>EXPLORE OUR BUSINESSES</span>

                  <h3>
                    One Group.
                    <br />
                    <span>Four Business Divisions.</span>
                  </h3>

                  <p>
                    Discover our diverse business divisions
                    and the solutions we provide.
                  </p>
                </div>

                {/* DIVISION LINKS */}
                <div className="portfolio-dropdown-grid">

                  {divisions.map((division) => {
                    const Icon = division.icon;

                    return (
                      <Link
                        to={division.link}
                        className={`portfolio-dropdown-item portfolio-${division.theme}`}
                        key={division.number}
                        onClick={closeMenu}
                      >
                        <div className="portfolio-item-top">

                          <div className="portfolio-item-icon">
                            <Icon size={22} />
                          </div>

                          <span>{division.number}</span>

                        </div>

                        <h4>{division.name}</h4>

                        <p>{division.description}</p>

                        <div className="portfolio-item-arrow">
                          <ArrowUpRight size={17} />
                        </div>
                      </Link>
                    );
                  })}

                </div>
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
        <a
          href="mailto:info@eliosgroups.com"
          className="navbar-cta"
        >
          Get in Touch
          <ArrowUpRight size={17} />
        </a>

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
