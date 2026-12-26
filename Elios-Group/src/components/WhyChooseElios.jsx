
import {
  Layers3,
  ShieldCheck,
  ClipboardCheck,
  Handshake,
  Lightbulb,
  Target
} from "lucide-react";

import { Link } from "react-router-dom";

import "./WhyChooseElios.css";

const reasons = [
  {
    icon: Layers3,
    title: "Integrated Business Solutions",
    description:
      "We bring technology, products, services and infrastructure together across four complementary business portfolios, giving clients one accountable business partner."
  },
  {
    icon: ShieldCheck,
    title: "Integrity & Transparency",
    description:
      "We believe in honest business practices, transparent contracts, responsible decisions and compliance with applicable laws and regulations."
  },
  {
    icon: ClipboardCheck,
    title: "Quality & Accountability",
    description:
      "Our approach emphasizes quality assurance, proper documentation, traceability, safety controls and delivery according to agreed specifications."
  },
  {
    icon: Handshake,
    title: "Trusted Partnerships",
    description:
      "We build long-term relationships with clients, suppliers, public institutions and strategic partners through cooperation and mutual trust."
  },
  {
    icon: Lightbulb,
    title: "Innovation & Efficiency",
    description:
      "We use technology and practical innovation to improve business processes, service delivery, operational efficiency and reporting."
  },
  {
    icon: Target,
    title: "Reliability & Responsibility",
    description:
      "We are committed to responsible service delivery, keeping our promises and protecting people, property and the environment."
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
            What makes ELIOS different is our ability to combine
            technology capabilities with products, services and
            infrastructure under one group. This gives our clients
            access to complementary solutions through one accountable
            business partner.
          </p>

          <Link
            to="/contact"
            className="why-choose-button"
          >
            Partner With Us
            <span>↗</span>
          </Link>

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
