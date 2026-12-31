
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import technologiesImage from "../assets/images/technology.jpeg";
import tradeImage from "../assets/images/trade.jpeg";
import energiesImage from "../assets/images/energyhero.jpeg";
import realEstateImage from "../assets/images/realestate.jpeg";

import "./BusinessDivisions.css";

const divisions = [
  {
    title: "ELIOS Technologies",
    description:
      "ICT infrastructure, networking, cybersecurity, surveillance and smart systems, hardware solutions, and enterprise software designed to improve business efficiency and digital transformation.",
    image: technologiesImage,
    path: "/portfolio/technologies"
  },
  {
    title: "ELIOS Trade and Supplies",
    description:
      "Dependable procurement and sourcing of office, stationery, industrial, engineering, construction and safety supplies, supported by logistics and institutional supply solutions.",
    image: tradeImage,
    path: "/portfolio/trade"
  },
  {
    title: "ELIOS Energies",
    description:
      "Energy solutions covering petroleum products, lubricants, solar power systems, generators, inverters and backup power solutions for businesses and communities.",
    image: energiesImage,
    path: "/portfolio/energies"
  },
  {
    title: "ELIOS Real Estate and Housing",
    description:
      "Land acquisition, property development, land administration, valuation, real estate sales, leasing, property management and advisory services.",
    image: realEstateImage,
    path: "/portfolio/real-estate"
  }
];

function BusinessDivisions() {
  return (
    <section
      className="business-divisions section-padding"
      id="portfolio"
    >
      <div className="container">

        {/* Section Heading */}
        <div className="divisions-heading reveal reveal-up">
          <span className="divisions-label">
            OUR BUSINESS PORTFOLIO
          </span>

          <h2>
            Diverse Expertise.
            <br />
            <span>One Group. One Vision.</span>
          </h2>

          <p>
            ELIOS Group Limited operates through four complementary
            business portfolios, bringing together technology,
            trade and supplies, energy, and real estate to provide
            integrated solutions to businesses, institutions
            and individuals.
          </p>
        </div>

        {/* Business Divisions */}
        <div className="divisions-grid">
          {divisions.map((division, index) => (
            <article
              className="division-card reveal reveal-up"
              key={division.title}
              style={{
                transitionDelay: `${(index + 1) * 0.15}s`
              }}
            >
              <div className="division-image">
                <img
                  src={division.image}
                  alt={division.title}
                  loading="lazy"
                />
              </div>

              <h3>{division.title}</h3>

              <p>{division.description}</p>

              <Link
                to={division.path}
                className="division-link"
                aria-label={`Explore ${division.title}`}
              >
                Explore Division
                <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BusinessDivisions;
