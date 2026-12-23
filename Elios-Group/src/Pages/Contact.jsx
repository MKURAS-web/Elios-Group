
import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Building2,
  ArrowUpRight,
  Send,
  Globe,
  Clock,
  CheckCircle2
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "./Contact.css";

const divisions = [
  {
    name: "Elios Technologies",
    email: "techonology@eliosgroups.com,",
    icon: Building2,
    color: "tech"
  },
  {
    name: "Elios Trade and General Supplies",
    email: "supply@eliosgroups.com",
    icon: Building2,
    color: "trade"
  },
  {
    name: "Elios Energies",
    email: "energy@eliosgroups.com",
    icon: Building2,
    color: "energy"
  },
  {
    name: "Elios Real Estate & Housing",
    email: "estate@eliosgroups.com",
    icon: Building2,
    color: "estate"
  }
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [notice, setNotice] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setNotice(
      "Thank you for your interest. Our messaging service will be available soon."
    );

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">
      <Navbar />

      <main>

        {/* HERO SECTION */}
        <section className="contact-hero">
          <div className="contact-hero-overlay"></div>
          <div className="contact-hero-glow"></div>
          <div className="contact-hero-rainbow"></div>

          <div className="container contact-hero-content">

            <div className="contact-eyebrow">
              <span className="eyebrow-line"></span>
              GET IN TOUCH
            </div>

            <h1>
              Let's Build Something
              <span> Great Together.</span>
            </h1>

            <p>
              Have a project, business inquiry or partnership opportunity?
              We would love to hear from you. Connect with Elios Group
              and discover how we can work together.
            </p>

            <div className="contact-hero-bottom">
              <span>ELIOS GROUP LIMITED</span>
              <span>RELIABLE BY DESIGN</span>
            </div>

          </div>
        </section>

        {/* CONTACT INFORMATION */}
        <section className="contact-information section-padding">
          <div className="container">

            <div className="contact-section-heading">
              <span className="section-label">
                OUR CONTACT DETAILS
              </span>

              <h2>
                We Are Here to <span>Connect.</span>
              </h2>

              <p>
                Reach out to our team through the following contact channels.
                We are ready to hear from you.
              </p>
            </div>

            <div className="contact-info-grid">

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Mail size={25} />
                </div>

                <div className="contact-info-text">
                  <span className="contact-card-label">EMAIL ADDRESS</span>
                  <h3>Email Us</h3>

                  <a href="mailto:info@eliosgroups.com">
                    info@eliosgroups.com
                  </a>

                  <p>General business inquiries</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Phone size={25} />
                </div>

                <div className="contact-info-text">
                  <span className="contact-card-label">PHONE NUMBER</span>
                  <h3>Call Us</h3>

                  <span className="contact-info-value">
                    +255 669 088 270
                  </span>

                  <p>Call our business team</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <MapPin size={25} />
                </div>

                <div className="contact-info-text">
                  <span className="contact-card-label">OUR LOCATION</span>
                  <h3>Visit Us</h3>

                  <span className="contact-info-value">
                    Dar es Salaam, Ubungo - UCLAS
                  </span>

                  <p>Head Office – Ubungo</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Globe size={25} />
                </div>

                <div className="contact-info-text">
                  <span className="contact-card-label">OFFICIAL WEBSITE</span>
                  <h3>Find Us Online</h3>

                  <a
                    href="https://eliosgroups.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    www.eliosgroups.com
                  </a>

                  <p>Explore our business group</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section className="contact-form-section section-padding">
          <div className="container">

            <div className="contact-form-layout">

              {/* LEFT SIDE */}
              <div className="contact-form-intro">

                <span className="section-label">
                  SEND AN INQUIRY
                </span>

                <h2>
                  Let's Start a
                  <span> Conversation.</span>
                </h2>

                <p className="contact-intro-description">
                  Have a question, business opportunity or project in mind?
                  Get in touch with our team. We would be glad to hear from you.
                </p>

                <div className="contact-intro-divider"></div>

                <h3 className="contact-block-heading">
                  Get in Touch
                </h3>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Mail size={19} />
                  </div>

                  <div>
                    <strong>Email Address</strong>
                    <span>info@eliosgroups.com</span>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <strong>Location</strong>
                    <span>Dar es Salaam, Tanzania</span>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Globe size={19} />
                  </div>

                  <div>
                    <strong>Website</strong>
                    <span>www.eliosgroups.com</span>
                  </div>
                </div>

                <div className="contact-form-note">
                  <Clock size={18} />
                  <span>We look forward to hearing from you.</span>
                </div>

                <div className="contact-intro-brand">
                  <span>ELIOS GROUP LIMITED</span>
                  <span>RELIABLE BY DESIGN.</span>
                </div>

              </div>

              {/* RIGHT SIDE - FORM */}
              <div className="contact-form-card">

                <div className="contact-form-card-heading">
                  <span>YOUR MESSAGE</span>
                  <h3>Send Us an Inquiry</h3>
                  <p>
                    Fill in the details below and tell us how we can help.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>

                  <div className="form-row">

                    <div className="form-group">
                      <label htmlFor="contact-name">
                        Full Name <span>*</span>
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email">
                        Email Address <span>*</span>
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        placeholder="Your email address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject">
                      Subject <span>*</span>
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      placeholder="What is your inquiry about?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">
                      Your Message <span>*</span>
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows="6"
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="contact-submit-btn"
                  >
                    <span>Send Message</span>
                    <Send size={17} />
                  </button>

                  {notice && (
                    <div className="contact-notice">
                      <CheckCircle2 size={18} />
                      <p>{notice}</p>
                    </div>
                  )}

                </form>
              </div>

            </div>
          </div>
        </section>

        {/* DIVISION CONTACTS */}
        <section className="division-contact-section section-padding">
          <div className="container">

            <div className="contact-section-heading">
              <span className="section-label">
                OUR BUSINESS DIVISIONS
              </span>

              <h2>
                Connect With Our <span>Divisions.</span>
              </h2>

              <p>
                For specific business inquiries, explore our division
                contact channels.
              </p>
            </div>

            <div className="division-contact-grid">

              {divisions.map((division) => {
                const Icon = division.icon;

                return (
                  <div
                    className={`division-contact-card ${division.color}`}
                    key={division.name}
                  >
                    <div className="division-contact-top">
                      <div className="division-contact-icon">
                        <Icon size={23} />
                      </div>

                      <ArrowUpRight size={19} className="division-contact-arrow" />
                    </div>

                    <h3>{division.name}</h3>

                    <a href={`mailto:${division.email}`}>
                      {division.email}
                    </a>

                    <div className="division-contact-line"></div>
                  </div>
                );
              })}

            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="contact-final-cta">
          <div className="contact-cta-glow"></div>

          <div className="container contact-cta-content">

            <span className="contact-cta-label">
              ELIOS GROUP LIMITED
            </span>

            <h2>
              One Trusted Group for
              <span> Every Business.</span>
            </h2>

            <p>
              Reliable energy, smart technology, quality supplies
              and lasting solutions.
            </p>

            <a href="mailto:info@eliosgroups.com">
              Contact Our Team
              <ArrowUpRight size={19} />
            </a>

          </div>
        </section>

      </main>

      <div className="contact-footer-wrapper">
        <Footer />
      </div>

    </div>
  );
}

export default Contact;
