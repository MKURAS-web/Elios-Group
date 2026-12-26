
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import "./Introduction.css";

function Introduction() {
  return (
    <section className="introduction section-padding" id="about">
      <div className="container introduction-container">

        {/* Introduction Content */}
        <div className="introduction-content reveal reveal-left">

          <span className="introduction-label">
            <span></span>
            WHO WE ARE
          </span>

          <h2>
            One Group.
            <br />
            <span>Multiple Solutions.</span>
          </h2>

          <p className="introduction-description">
            ELIOS Group Limited is a Tanzanian holding and operating
            company established in 2026. We bring together complementary
            businesses under one corporate structure, guided by shared
            governance, professional standards and a commitment to
            responsible business.
          </p>

          <p className="introduction-description">
            Our four business portfolios — ELIOS Technologies,
            ELIOS Trade and Supplies, ELIOS Energies, and ELIOS
            Real Estate and Housing — provide integrated products
            and services to businesses, public institutions,
            organizations and individuals.
          </p>

          <p className="introduction-description">
            By combining technology capabilities with products,
            services and infrastructure, we aim to provide clients
            with one accountable partner while creating lasting
            value through reliable and innovative solutions.
          </p>

          {/* Introduction Points */}
          <div className="introduction-points">
            <div>
              <CheckCircle2 size={19} />
              <span>Integrity and Responsible Business</span>
            </div>

            <div>
              <CheckCircle2 size={19} />
              <span>Reliable and Quality Solutions</span>
            </div>

            <div>
              <CheckCircle2 size={19} />
              <span>Innovation and Long-term Partnerships</span>
            </div>
          </div>

          <Link to="/about" className="introduction-link">
            Discover Our Story
            <ArrowUpRight size={18} />
          </Link>

        </div>

        {/* Introduction Visual */}
        <div
          className="introduction-visual reveal reveal-right"
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="introduction-image"></div>

          <div className="introduction-image-caption">
            <span>ELIOS GROUP LIMITED</span>
            <p>Diversified Strength, Unified Excellence.</p>
          </div>

          <div className="introduction-accent"></div>
        </div>

      </div>
    </section>
  );
}

export default Introduction;
