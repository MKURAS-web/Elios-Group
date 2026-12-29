
import { useState } from "react";
import { Link } from "react-router-dom";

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
    description:
      "Technology solutions, ICT infrastructure, networking, software development, cybersecurity and smart systems.",
    email: "technology@eliosgroups.com",
    phone: "+255 669 088 271",
    phoneLink: "+255669088271",
    path: "/portfolio/technologies#technology-contact",
    color: "tech",
    initials: "ET"
  },
  {
    name: "Elios Trade and Supplies",
    description:
      "Procurement, wholesale and retail, import and export, and general supplies for businesses and institutions.",
    email: "supply@eliosgroups.com",
    phone: "+255 669 088 272",
    phoneLink: "+255669088272",
    path: "/portfolio/trade#trade-contact",
    color: "trade",
    initials: "TS"
  },
  {
    name: "Elios Energies",
    description:
      "Energy solutions covering petroleum, solar systems, generators, inverters, UPS and backup power.",
    email: "energy@eliosgroups.com",
    phone: "+255 669 088 273",
    phoneLink: "+255669088273",
    path: "/portfolio/energies#energy-contact",
    color: "energy",
    initials: "EE"
  },
  {
    name: "Elios Real Estate",
    description:
      "Property development, acquisition, sales, letting and professional property management services.",
    email: "estate@eliosgroups.com",
    phone: "+255 669 088 268",
    phoneLink: "+255669088268",
    path: "/portfolio/real-estate#estate-contact",
    color: "estate",
    initials: "ER"
  }
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // HANDLE FORM INPUTS
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
    setErrorMessage("");
  };

  // SUBMIT FORM TO LARAVEL API
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitted(false);
    setErrorMessage("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            ...formData,
            division: "general"
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        const validationError = result.errors
          ? Object.values(result.errors)[0][0]
          : null;

        throw new Error(
          validationError ||
          result.message ||
          "Something went wrong. Please try again."
        );
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("Contact form error:", error);

      setErrorMessage(
        error.message ||
        "Unable to send your message. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">

        {/* HERO SECTION */}
        <section className="contact-hero">
          <div className="contact-hero-overlay"></div>

          <div className="contact-container contact-hero-content">
            <span className="contact-eyebrow">
              <span></span>
              GET IN TOUCH
            </span>

            <h1>
              Let's Start a <span>Conversation.</span>
            </h1>

            <p>
              Whether you are looking for technology solutions, supplies,
              energy services or real estate opportunities, our team is
              ready to assist you.
            </p>

            <a href="#contact-form" className="contact-hero-btn">
              Contact Our Team
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="contact-hero-bottom">
            <span>ELIOS GROUP LIMITED</span>
            <span>Reliable by Design.</span>
          </div>
        </section>

        {/* CONTACT INFORMATION */}
        <section className="contact-information" id="contact-main">
          <div className="contact-container">

            <div className="contact-section-heading">
              <span className="contact-eyebrow dark">
                WE ARE HERE TO HELP
              </span>

              <h2>
                Connect With <span>Elios Group</span>
              </h2>

              <p>
                Reach out to us through any of the channels below.
                We look forward to hearing from you.
              </p>
            </div>

            <div className="contact-info-grid">

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Mail size={23} />
                </div>

                <div>
                  <h3>Email Address</h3>
                  <a href="mailto:info@eliosgroups.com">
                    info@eliosgroups.com
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Phone size={23} />
                </div>

                <div>
                  <h3>Phone Number</h3>
                  <a href="tel:+255669088270">
                    +255 669 088 270
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3>Our Location</h3>
                  <p>Dar es Salaam, Ubungo - UCLAS, Tanzania</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Building2 size={23} />
                </div>

                <div>
                  <h3>Postal Address</h3>
                  <p>P.O. Box 35777</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CONTACT FORM SECTION */}
        <section className="contact-main-section">
          <div className="contact-container contact-main-grid">

            {/* LEFT CONTACT INFORMATION */}
            <div className="contact-form-intro">
              <span className="contact-eyebrow">
                CONTACT ELIOS GROUP
              </span>

              <h2>
                Have a Project or
                <span> Business Inquiry?</span>
              </h2>

              <p>
                We believe every successful partnership starts with a
                conversation. Tell us what you need, and our team will
                be ready to assist.
              </p>

              <div className="contact-intro-details">

                {/* EMAIL */}
                <div className="contact-intro-item">
                  <div className="contact-intro-icon">
                    <Mail size={19} />
                  </div>

                  <div>
                    <span>EMAIL US</span>
                    <a href="mailto:info@eliosgroups.com">
                      info@eliosgroups.com
                    </a>
                  </div>
                </div>

                {/* PHONE */}
                <div className="contact-intro-item">
                  <div className="contact-intro-icon">
                    <Phone size={19} />
                  </div>

                  <div>
                    <span>CALL US</span>
                    <a href="tel:+255669088270">
                      +255 669 088 270
                    </a>
                  </div>
                </div>

                {/* LOCATION */}
                <div className="contact-intro-item">
                  <div className="contact-intro-icon">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <span>VISIT US</span>
                    <p>Ubungo - UCLAS, Dar es Salaam</p>
                  </div>
                </div>

                {/* POSTAL ADDRESS */}
                <div className="contact-intro-item">
                  <div className="contact-intro-icon">
                    <Building2 size={19} />
                  </div>

                  <div>
                    <span>POSTAL ADDRESS</span>
                    <p>P.O. Box 35777</p>
                  </div>
                </div>

                {/* WEBSITE */}
                <div className="contact-intro-item">
                  <div className="contact-intro-icon">
                    <Globe size={19} />
                  </div>

                  <div>
                    <span>WEBSITE</span>
                    <a
                      href="https://eliosgroups.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      www.eliosgroups.com
                    </a>
                  </div>
                </div>

              </div>

              <div className="contact-working-hours">
                <Clock size={19} />
                <div>
                  <strong>We're ready to hear from you</strong>
                  <p>
                    Contact our team for business inquiries and support.
                  </p>
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="contact-form-wrapper" id="contact-form">

              <div className="contact-form-heading">
                <span>LET'S TALK</span>
                <h3>Send Us a Message</h3>
                <p>Fill in the form below and tell us how we can help.</p>
              </div>

              {/* SUCCESS MESSAGE */}
              {submitted && (
                <div className="contact-success-message">
                  <CheckCircle2 size={19} />
                  Your message has been submitted successfully.
                  Our team will get back to you soon.
                </div>
              )}

              {/* ERROR MESSAGE */}
              {errorMessage && (
                <div className="contact-error-message">
                  {errorMessage}
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>

                <div className="contact-form-row">

                  <div className="contact-field">
                    <label htmlFor="contact-name">Full Name *</label>

                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">Email Address *</label>

                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">Subject *</label>

                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    placeholder="What is your inquiry about?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Your Message *</label>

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
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}

                  {!isSubmitting && <Send size={17} />}
                </button>

                <p className="contact-form-note">
                  Your enquiry will be sent directly to the ELIOS GROUP LIMITED team.
                </p>

              </form>
            </div>

          </div>
        </section>

        {/* DIVISION CONTACT CARDS */}
        <section className="division-contact-section">
          <div className="contact-container">

            <div className="contact-section-heading">
              <span className="contact-eyebrow dark">
                OUR BUSINESS DIVISIONS
              </span>

              <h2>
                Contact the Right <span>Division</span>
              </h2>

              <p>
                Each division has a dedicated team ready to help you.
                Choose the division that best matches your needs.
              </p>
            </div>

            <div className="division-contact-grid">

              {divisions.map((division) => (
                <article
                  className={`division-contact-card ${division.color}`}
                  key={division.name}
                >

                  <div className="division-card-top">
                    <div className="division-card-icon">
                      <Building2 size={25} />
                    </div>

                    <span className="division-card-initials">
                      {division.initials}
                    </span>
                  </div>

                  <h3>{division.name}</h3>

                  <p className="division-card-description">
                    {division.description}
                  </p>

                  <div className="division-card-divider"></div>

                  <a
                    href={`mailto:${division.email}`}
                    className="division-contact-email"
                  >
                    <Mail size={16} />
                    <span>{division.email}</span>
                  </a>

                  <a
                    href={`tel:${division.phoneLink}`}
                    className="division-contact-phone"
                  >
                    <Phone size={16} />
                    <span>{division.phone}</span>
                  </a>

                  <Link
                    to={division.path}
                    className="division-visit-btn"
                  >
                    Contact This Division
                    <ArrowUpRight size={17} />
                  </Link>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="contact-final-cta">
          <div className="contact-container contact-final-content">

            <div>
              <span>ELIOS GROUP LIMITED</span>

              <h2>
                Building Partnerships.
                <br />
                Delivering Solutions.
              </h2>

              <p>
                Let's work together to create value and achieve
                lasting results.
              </p>
            </div>

            <a
              href="#contact-form"
              className="contact-cta-btn"
            >
              Get in Touch
              <ArrowUpRight size={18} />
            </a>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Contact;
