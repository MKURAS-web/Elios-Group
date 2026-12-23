
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  ArrowUp
} from "lucide-react";

import logo from "../assets/logo/elios-group.png";
import "./Footer.css";

function Footer() {
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer
      className={`site-footer ${isVisible ? "footer-visible" : ""}`}
      ref={footerRef}
    >

      {/* =====================================
          FULL WIDTH LAYERED WAVES
      ====================================== */}

      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 180" preserveAspectRatio="none">

          <path
            className="wave wave-back"
            d="
              M0,55
              C180,105 330,15 520,48
              C720,82 850,120 1040,65
              C1200,20 1320,40 1440,58
              L1440,180 L0,180 Z
            "
          />

          <path
            className="wave wave-middle"
            d="
              M0,85
              C190,35 340,115 530,85
              C730,52 850,35 1040,90
              C1210,135 1320,75 1440,82
              L1440,180 L0,180 Z
            "
          />

          <path
            className="wave wave-front"
            d="
              M0,115
              C190,75 340,145 540,112
              C730,80 870,125 1040,115
              C1210,105 1320,125 1440,105
              L1440,180 L0,180 Z
            "
          />

        </svg>
      </div>

      {/* =====================================
          FLOATING ELIOS LOGO
      ====================================== */}

      <div className="footer-floating-brand">

        <div className="footer-floating-brand-inner">

          <img
            src={logo}
            alt="ELIOS Group Limited"
          />

          <span className="footer-floating-tagline">
            Reliable by Design.
          </span>

          <div className="footer-floating-colors">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

      </div>

      {/* =====================================
          DARK FOOTER SECTION
      ====================================== */}

      <div className="footer-dark-section">

        <div className="footer-container">

          <div className="footer-main">

            {/* ABOUT ELIOS */}
            <div className="footer-brand footer-animate footer-left">

              <h3 className="footer-heading">
                About Elios Group
              </h3>

              <p className="footer-description">
                Bringing together technology, trade and supplies,
                energy, and real estate solutions under one trusted
                group — delivering reliable solutions that power
                business and life.
              </p>

              <div className="footer-brand-line"></div>

            </div>

            {/* QUICK LINKS */}
            <div className="footer-links footer-animate footer-up delay-1">

              <h4>Quick Links</h4>

              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/#divisions">Our Businesses</Link>
              <Link to="/#why-choose">Why Choose Us</Link>
              <Link to="/contact">Contact Us</Link>

            </div>

            {/* DIVISIONS */}
            <div className="footer-links footer-animate footer-up delay-2">

              <h4>Our Divisions</h4>

              <Link to="/portfolio/technologies">
                Elios Technologies
              </Link>

              <Link to="/portfolio/trade">
                Elios Trade and Supplies
              </Link>

              <Link to="/portfolio/energies">
                Elios Energies
              </Link>

              <Link to="/portfolio/real-estate">
                Elios Real Estate
              </Link>

            </div>

            {/* CONTACT */}
            <div className="footer-contact footer-animate footer-right delay-3">

              <h4>Get in Touch</h4>

              {/* EMAIL */}
              <a href="mailto:info@eliosgroups.com">
                <Mail size={17} />
                <span>info@eliosgroups.com</span>
              </a>

              {/* PHONE NUMBER */}
              <div className="footer-location">
                <Phone size={17} />
                <span>+255 669 088 270</span>
              </div>
{/*               
              <div className="footer-location">
                <Document size={17} />
                <span>P.O. Box 35777</span>
              </div> */}


              {/* LOCATION */}
              <div className="footer-location">
                <MapPin size={17} />
                <span>Dar es Salaam, Ubungo - UCLAS</span>
              </div>

              <Link to="/contact" className="footer-contact-link">
                Contact Our Team
                <ArrowUpRight size={17} />
              </Link>

            </div>

          </div>

          {/* FOOTER BOTTOM */}

          <div className="footer-bottom footer-animate footer-up delay-3">

            <p>
              © {new Date().getFullYear()} ELIOS GROUP LIMITED.
              All Rights Reserved.
            </p>

            <button
              type="button"
              className="footer-back-top"
              onClick={scrollToTop}
            >
              Back to Top
              <ArrowUp size={16} />
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
