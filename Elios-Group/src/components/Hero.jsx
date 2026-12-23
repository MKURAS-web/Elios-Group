
import { ArrowRight, Play } from "lucide-react";
import "./Hero.css";
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-rainbow"></div>

      <div className="hero-content container">

        <div className="hero-label reveal reveal-up">
          <span></span>
          TANZANIA'S DIVERSIFIED BUSINESS GROUP
        </div>

        <h1 className="reveal reveal-up" style={{ transitionDelay: "0.15s" }}>
          Building Tomorrow
          <br />
          Through <span>Integrated</span>
          <br />
          Solutions.
        </h1>

        <p
          className="hero-description reveal reveal-up"
          style={{ transitionDelay: "0.3s" }}
        >
          ELIOS Group Limited brings together technology, trade and
          general supplies, energy, and real estate solutions under
          one trusted group — delivering reliable solutions that
          power business and life.
        </p>

        <div
          className="hero-buttons reveal reveal-up"
          style={{ transitionDelay: "0.45s" }}
        >
          <a href="#portfolio" className="hero-primary-btn">
            Explore Our Businesses
            <ArrowRight size={18} />
          </a>

          <a href="/about" className="hero-secondary-btn">
            <span className="play-icon">
              <Play size={14} fill="currentColor" />
            </span>
            Discover Elios
          </a>
        </div>

        <div
          className="hero-divisions reveal reveal-up"
          style={{ transitionDelay: "0.6s" }}
        >
          <span>TECHNOLOGY</span>
          <i></i>
          <span>TRADE & SUPPLIES</span>
          <i></i>
          <span>ENERGY</span>
          <i></i>
          <span>REAL ESTATE</span>
        </div>

        <div
          className="hero-bottom reveal reveal-up"
          style={{ transitionDelay: "0.75s" }}
        >
          <span>RELIABLE BY DESIGN</span>
          <span className="hero-bottom-line"></span>
          <span>EST. 2026</span>
        </div>

      </div>
    </section>
  );
}

export default Hero;
