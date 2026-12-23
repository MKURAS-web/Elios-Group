import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  Send,
  MessageCircle,
  Copy,
  Check
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const sectionRef = useRef(null);
  const [highlightVisible, setHighlightVisible] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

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

  const handleCopy = (label, value) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoLink = `mailto:info@eliosgroups.com?subject=${encodeURIComponent(
      formData.subject || "Website Enquiry"
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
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
                <div className="contact-detail-row contact-highlight-target">
                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>
                  <div className="contact-detail-body">
                    <span>Email Address</span>
                    <a href="mailto:info@eliosgroups.com">info@eliosgroups.com</a>
                  </div>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => handleCopy("email", "info@eliosgroups.com")}
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copiedField === "email" ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="contact-detail-row contact-highlight-target">
                  <div className="contact-icon">
                    <Phone size={20} />
                  </div>
                  <div className="contact-detail-body">
                    <span>Phone Number</span>
                    <a href="tel:+255000000000">+255 669 088 270</a>
                  </div>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => handleCopy("phone", "+255 XXXXXX")}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    {copiedField === "phone" ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="contact-detail-row">
                  <div className="contact-icon">
                    <Building2 size={20} />
                  </div>
                  <div className="contact-detail-body">
                    <span>Postal Address</span>
                    <p>P.O. Box 35777</p>
                  </div>
                </div>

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
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your enquiry..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Send Your Enquiry
                <Send size={17} />
              </button>

              {submitted && (
                <div className="contact-success-banner">
                  Your email client has been prepared with your enquiry. You can also reach us directly using the details on the left.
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