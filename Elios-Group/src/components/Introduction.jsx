
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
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
            ELIOS Group Limited is a diversified business group
            established in Tanzania, bringing together complementary
            business divisions to deliver integrated solutions
            across different sectors.
          </p>

          <p className="introduction-description">
            Through technology, trade and general supplies, energy,
            and real estate, we aim to provide reliable products
            and services that support businesses, institutions,
            and communities.
          </p>

          {/* Introduction Points */}
          <div className="introduction-points">
            <div>
              <CheckCircle2 size={19} />
              <span>Integrated Business Solutions</span>
            </div>

            <div>
              <CheckCircle2 size={19} />
              <span>Quality and Reliability</span>
            </div>

            <div>
              <CheckCircle2 size={19} />
              <span>Long-term Partnerships</span>
            </div>
          </div>

          <a href="/about" className="introduction-link">
            Discover Our Story
            <ArrowUpRight size={18} />
          </a>

        </div>

        {/* Introduction Visual */}
        <div
          className="introduction-visual reveal reveal-right"
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="introduction-image"></div>

          <div className="introduction-image-caption">
            <span>ELIOS GROUP LIMITED</span>
            <p>Reliable by Design.</p>
          </div>

          <div className="introduction-accent"></div>
        </div>

      </div>
    </section>
  );
}

export default Introduction;
