
import { useEffect, useRef, useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Building2,
  Send,
  MessageCircle,
  Copy,
  Check,
  CheckCircle2
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const sectionRef = useRef(null);

  const [highlightVisible, setHighlightVisible] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // SCROLL ANIMATION
  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHighlightVisible(true);
          }
        });
      },
      {
        threshold: 0.25
      }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  // COPY CONTACT INFORMATION
  const handleCopy = async (label, value) => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard is not available.");
      }

      await navigator.clipboard.writeText(value);

      setCopiedField(label);

      setTimeout(() => {
        setCopiedField("");
      }, 2000);

    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  // HANDLE FORM INPUTS
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setSubmitted(false);
    setErrorMessage("");
  };

  // SEND ENQUIRY TO LARAVEL API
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
        "Unable to send your enquiry. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`contact-section ${highlightVisible ? "is-in-view" : ""}`}
      id="contact"
    >
      <div className="contact-container">
        <div className="contact-layout">

          {/* LEFT: COMPANY CONTACT INFORMATION */}
          <div className="contact-information">
            <div className="contact-left-content">

              <span className="contact-overline">
                <span className="contact-overline-dot"></span>
                CONTACT ELIOS GROUP
              </span>

              <h2>
                Let&apos;s Start a
                <span> Conversation.</span>
              </h2>

              <p className="contact-intro">
                Have a question, business opportunity or project in mind?
                Get in touch with our team directly or use the form beside.
              </p>

              <div className="contact-separator"></div>

              <h4 className="contact-section-heading">
                COMPANY CONTACT INFORMATION
              </h4>

              <div className="contact-details">

                {/* EMAIL */}
                <div className="contact-detail-row contact-highlight-target">
                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>

                  <div className="contact-detail-body">
                    <span>Email Address</span>
                    <a href="mailto:info@eliosgroups.com">
                      info@eliosgroups.com
                    </a>
                  </div>

                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() =>
                      handleCopy("email", "info@eliosgroups.com")
                    }
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copiedField === "email"
                      ? <Check size={15} />
                      : <Copy size={15} />}
                  </button>
                </div>

                {/* PHONE */}
                <div className="contact-detail-row contact-highlight-target">
                  <div className="contact-icon">
                    <Phone size={20} />
                  </div>

                  <div className="contact-detail-body">
                    <span>Phone Number</span>
                    <a href="tel:+255669088270">
                      +255 669 088 270
                    </a>
                  </div>

                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() =>
                      handleCopy("phone", "+255669088270")
                    }
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    {copiedField === "phone"
                      ? <Check size={15} />
                      : <Copy size={15} />}
                  </button>
                </div>

                {/* POSTAL ADDRESS */}
                <div className="contact-detail-row">
                  <div className="contact-icon">
                    <Building2 size={20} />
                  </div>

                  <div className="contact-detail-body">
                    <span>Postal Address</span>
                    <p>P.O. Box 35777</p>
                  </div>
                </div>

                {/* LOCATION */}
                <div className="contact-detail-row">
                  <div className="contact-icon">
                    <MapPin size={20} />
                  </div>

                  <div className="contact-detail-body">
                    <span>Office Location</span>
                    <p>Dar es Salaam, Ubungo - UCLAS</p>
                  </div>
                </div>

              </div>

              {copiedField && (
                <div className="contact-copied-toast">
                  Copied {copiedField} to clipboard.
                </div>
              )}

            </div>

            <div className="contact-left-footer">
              <div>
                <strong>ELIOS GROUP LIMITED</strong>
                <span>Reliable by Design.</span>
              </div>

              <div className="contact-footer-line"></div>
            </div>

            <div className="contact-bg-circle circle-one"></div>
            <div className="contact-bg-circle circle-two"></div>
          </div>

          {/* RIGHT: CONTACT FORM */}
          <div className="contact-form-panel">

            <div className="contact-form-header">
              <div>
                <span className="contact-form-overline">
                  SEND US A MESSAGE
                </span>

                <h3>Let&apos;s Talk.</h3>

                <p>
                  Have a question, business enquiry or project in mind?
                  Fill out the form below and our team will be glad to assist you.
                </p>
              </div>

              <div className="contact-message-icon">
                <MessageCircle size={23} />
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="contact-fields-row">

                <div className="contact-field">
                  <label htmlFor="home-contact-name">
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="home-contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="home-contact-email">
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="home-contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                  />
                </div>

              </div>

              <div className="contact-field">
                <label htmlFor="home-contact-subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="home-contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="home-contact-message">
                  Message
                </label>

                <textarea
                  id="home-contact-message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your enquiry..."
                  required
                ></textarea>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Sending..."
                  : "Send Your Enquiry"}

                {!isSubmitting && <Send size={17} />}
              </button>

              {/* SUCCESS MESSAGE */}
              {submitted && (
                <div className="contact-success-banner">
                  <CheckCircle2 size={19} />

                  <span>
                    Your enquiry has been submitted successfully.
                    Thank you for contacting ELIOS GROUP LIMITED.
                  </span>
                </div>
              )}

              {/* ERROR MESSAGE */}
              {errorMessage && (
                <div className="contact-error-banner">
                  {errorMessage}
                </div>
              )}

            </form>

            <div className="contact-form-note">
              <span></span>

              <p>
                Thank you for considering ELIOS Group Limited.
                We look forward to hearing from you.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
