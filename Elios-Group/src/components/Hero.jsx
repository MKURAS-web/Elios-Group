
import { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

import "./Hero.css";

import buildingImage from "../assets/images/building1.jpg";
import technologiesImage from "../assets/images/image.jpg";
import tradeImage from "../assets/images/building.jpg";
import energiesImage from "../assets/images/building2.jpg";
import realEstateImage from "../assets/images/building3.jpg";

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
      "Welcome to ELIOS Group Limited. We bring together technology, trade and supplies, energy, and real estate solutions under one trusted group — delivering reliable solutions that power business and life."
  },
  {
    id: "technologies",
    image: technologiesImage,
    label: "TECHNOLOGY",
    heading: (
      <>
        Powering Business
        <br />
        Through <span>Smart</span>
        <br />
        Technology.
      </>
    ),
    description:
      "We deliver innovative ICT solutions, networking infrastructure, cybersecurity, smart systems and software development to connect businesses and drive digital transformation."
  },
  {
    id: "trade",
    image: tradeImage,
    label: "TRADE & SUPPLIES",
    heading: (
      <>
        Reliable Supply.
        <br />
        <span>Stronger</span> Business
        <br />
        Connections.
      </>
    ),
    description:
      "From procurement and logistics to office, industrial, construction and safety supplies, we provide dependable sourcing solutions that keep businesses moving."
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
      "We support homes and businesses with energy solutions including solar power, petroleum products, lubricants, generators and dependable backup power systems."
  },
  {
    id: "real-estate",
    image: realEstateImage,
    label: "REAL ESTATE",
    heading: (
      <>
        Building Value.
        <br />
        Creating <span>Better</span>
        <br />
        Spaces.
      </>
    ),
    description:
      "We deliver real estate solutions through land acquisition, property development, sales, management and advisory services — creating opportunities for lasting value."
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
            ? "TANZANIA'S DIVERSIFIED BUSINESS GROUP"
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
          <span>RELIABLE BY DESIGN</span>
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
