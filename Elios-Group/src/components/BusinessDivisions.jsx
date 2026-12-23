
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import technologiesImage from "../assets/images/building.jpg";
import tradeImage from "../assets/images/building1.jpg";
import energiesImage from "../assets/images/building2.jpg";
import realEstateImage from "../assets/images/building3.jpg";

import "./BusinessDivisions.css";

const divisions = [
  {
    title: "Elios Technologies",
    description:
      "Smart technology solutions, software development, ICT consultancy, networking, cybersecurity and digital systems.",
    image: technologiesImage,
    path: "/portfolio/technologies"
  },
  {
    title: "Elios Trade & General Supplies",
    description:
      "General trading, procurement, wholesale and retail supplies, logistics and institutional supply solutions.",
    image: tradeImage,
    path: "/portfolio/trade"
  },
  {
    title: "Elios Energies",
    description:
      "Energy solutions covering petroleum products, gas, solar systems, generators, inverters and power backup.",
    image: energiesImage,
    path: "/portfolio/energies"
  },
  {
    title: "Elios Real Estate & Housing",
    description:
      "Property acquisition, real estate development, property management, sales and letting solutions.",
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
            Through our four business divisions, ELIOS Group brings
            together complementary capabilities to deliver reliable
            solutions across multiple industries.
          </p>
        </div>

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
