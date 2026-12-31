
import { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

import "./Hero.css";

import buildingImage from "../assets/images/home.jpeg";
import technologiesImage from "../assets/images/technology.jpeg";
import tradeImage from "../assets/images/trade.jpeg";
import energiesImage from "../assets/images/energyhero.jpeg";
import realEstateImage from "../assets/images/realestate.jpeg";

const slides = [
  {
    id: "welcome",
    image: buildingImage,
    label: "WELCOME",
    heading: (
      <>
        Building Tomorrow
        <br />
        Through <span>Integrated</span>
        <br />
        Solutions.
      </>
    ),
    description:
      "Welcome to ELIOS Group Limited, a Tanzanian diversified business group established in 2026. We bring together technology, energy, trade and supplies, and real estate under one group, delivering integrated solutions that create lasting value for businesses and communities."
  },
  {
    id: "technologies",
    image: technologiesImage,
    label: "TECHNOLOGY",
    heading: (
      <>
        Empowering Business
        <br />
        Through <span>Smart</span>
        <br />
        Technology.
      </>
    ),
    description:
      "Through ELIOS Technologies, we provide ICT infrastructure, networking, cybersecurity, surveillance and smart systems, hardware solutions, and enterprise software to improve efficiency and support digital transformation."
  },
  {
    id: "trade",
    image: tradeImage,
    label: "TRADE & SUPPLIES",
    heading: (
      <>
        Dependable Supply.
        <br />
        <span>Quality</span> Products.
        <br />
        Stronger Partnerships.
      </>
    ),
    description:
      "ELIOS Trade and Supplies focuses on dependable sourcing and supply of office, industrial, engineering, construction and safety products, supported by procurement, logistics and responsible business partnerships."
  },
  {
    id: "energies",
    image: energiesImage,
    label: "ENERGY",
    heading: (
      <>
        Powering Progress
        <br />
        Through <span>Reliable</span>
        <br />
        Energy.
      </>
    ),
    description:
      "ELIOS Energies focuses on petroleum products, lubricants, solar energy systems, generators, inverters and backup power solutions to support reliable and sustainable energy access."
  },
  {
    id: "real-estate",
    image: realEstateImage,
    label: "REAL ESTATE",
    heading: (
      <>
        Creating Value.
        <br />
        Developing <span>Better</span>
        <br />
        Spaces.
      </>
    ),
    description:
      "ELIOS Real Estate and Housing provides solutions in land acquisition, property development, land administration, property sales, leasing, management and advisory services."
  }
];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(slideInterval);
  }, []);

  const currentSlide = slides[activeSlide];

  const handleExploreBusinesses = (event) => {
    event.preventDefault();

    document.getElementById("portfolio")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <section className="hero" id="home">
      <div
        key={currentSlide.id}
        className="hero-background"
        style={{
          backgroundImage: `url(${currentSlide.image})`
        }}
        aria-hidden="true"
      />

      <div className="hero-overlay"></div>
      <div className="hero-rainbow"></div>

      <div className="hero-content container">
        <div
          key={`${currentSlide.id}-label`}
          className="hero-label hero-slide-text"
        >
          <span></span>

          {currentSlide.id === "welcome"
            ? "TANZANIAN DIVERSIFIED BUSINESS GROUP"
            : `ELIOS ${currentSlide.label}`}
        </div>

        <div
          key={`${currentSlide.id}-content`}
          className="hero-slide-copy"
        >
          <h1>{currentSlide.heading}</h1>

          <div className="hero-description-actions">
            <p className="hero-description">
              {currentSlide.description}
            </p>

            <div className="hero-buttons">
              <a
                href="#portfolio"
                className="hero-primary-btn"
                onClick={handleExploreBusinesses}
              >
                Explore Our Businesses
                <ArrowRight size={18} />
              </a>

              <Link to="/about" className="hero-secondary-btn">
                <span className="play-icon">
                  <Play size={14} fill="currentColor" />
                </span>
                Discover Elios
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DIVERSIFIED STRENGTH, UNIFIED EXCELLENCE.</span>
          <span className="hero-bottom-line"></span>
          <span>EST. 2026</span>
        </div>

        <div className="hero-slide-indicators">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={
                activeSlide === index
                  ? "hero-slide-indicator active"
                  : "hero-slide-indicator"
              }
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${slide.label} slide`}
              aria-current={
                activeSlide === index ? "true" : undefined
              }
            >
              <span className="indicator-label">
                {slide.label}
              </span>

              <span className="indicator-line"></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
