
import {
  Layers3,
  ShieldCheck,
  ClipboardCheck,
  Handshake,
  Lightbulb,
  Target
} from "lucide-react";

import "./WhyChooseElios.css";

const reasons = [
  {
    icon: Layers3,
    title: "Integrated Solutions",
    description:
      "Technology, trade, energy and real estate capabilities brought together under one group."
  },
  {
    icon: ShieldCheck,
    title: "Integrity & Compliance",
    description:
      "A commitment to honest business practices, transparent dealings and applicable regulatory requirements."
  },
  {
    icon: ClipboardCheck,
    title: "Quality Assurance",
    description:
      "An approach built around quality checks, proper documentation, traceability and responsible delivery."
  },
  {
    icon: Handshake,
    title: "Long-term Partnerships",
    description:
      "Building lasting relationships with clients, suppliers, institutions and business partners."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Using technology and practical ideas to improve efficiency and service delivery."
  },
  {
    icon: Target,
    title: "Reliability",
    description:
      "A commitment to delivering agreed solutions responsibly, on time and to specification."
  }
];

function WhyChooseElios() {
  return (
    <section
      className="why-choose section-padding"
      id="why-choose"
    >
      <div className="container why-choose-container">

        {/* WHY CHOOSE HEADING */}
        <div className="why-choose-heading reveal reveal-left">

          <span className="why-choose-label">
            <span></span>
            WHY CHOOSE ELIOS
          </span>

          <h2>
            Your Partner
            <br />
            <span>in Progress.</span>
          </h2>

          <p>
            We bring complementary business capabilities together
            to help businesses and institutions access practical,
            reliable solutions through one accountable group.
          </p>

          <a href="#contact" className="why-choose-button">
            Partner With Us
            <span>↗</span>
          </a>

        </div>

        {/* WHY CHOOSE REASONS */}
        <div className="why-choose-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <div
                className="why-choose-item reveal reveal-up"
                key={reason.title}
                style={{
                  transitionDelay: `${(index + 1) * 0.12}s`
                }}
              >
                <div className="why-choose-icon">
                  <Icon size={25} strokeWidth={1.7} />
                </div>

                <div>
                  {/* <span className="why-choose-number">
                    0{index + 1}
                  </span> */}

                  <h3>{reason.title}</h3>

                  <p>{reason.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseElios;
