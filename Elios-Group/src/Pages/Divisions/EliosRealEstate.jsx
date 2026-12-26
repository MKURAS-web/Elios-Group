import { useEffect, useState } from "react";
import {
  ArrowUpRight, ArrowRight, MapPinned, Trees, Building2, Factory,
  ClipboardCheck, Search, Handshake, Home, Store, Warehouse,
  Ruler, FileCheck2, Scale, TrendingUp, Landmark, Map, ShieldCheck,
  CheckCircle2, Compass, BriefcaseBusiness, Users, X, ChevronLeft,
  ChevronRight, Mail, Phone, MapPin, Send, Building, User, MessageSquare
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./EliosRealEstate.css";

import landImage from "../../assets/images/estate-gallery/land.jpg";
import residentialImage from "../../assets/images/estate-gallery/residential.jpg";
import commercialImage from "../../assets/images/estate-gallery/commercial.jpg";
import industrialImage from "../../assets/images/estate-gallery/industrial.jpg";
import propertyImage from "../../assets/images/estate-gallery/investment.jpg";
import planningImage from "../../assets/images/estate-gallery/planning.jpg";

const galleryImages = [
  {
    src: landImage,
    title: "Land Acquisition",
    description: "Land opportunities and plots for different development needs."
  },
  {
    src: residentialImage,
    title: "Residential Development",
    description: "Residential spaces shaped around location and housing needs."
  },
  {
    src: commercialImage,
    title: "Commercial Properties",
    description: "Property opportunities for offices, retail and business activities."
  },
  {
    src: industrialImage,
    title: "Industrial & Logistics",
    description: "Spaces for industrial, storage and logistics requirements."
  },
  {
    src: propertyImage,
    title: "Property Investment",
    description: "Real estate opportunities supported by informed consideration."
  },
  {
    src: planningImage,
    title: "Land Use & Planning",
    description: "Planning concepts that consider access, land use and facilities."
  }
];

function EliosRealEstate() {
  const [activeImage, setActiveImage] = useState(null);

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    subject: "",
    message: ""
  });

  // SCROLL REVEAL
  useEffect(() => {
    const elements = document.querySelectorAll(`
      .estate-intro-grid > *,
      .estate-section-heading,
      .estate-service-card,
      .estate-process-card,
      .estate-values-inner > *,
      .estate-cta-inner > *,
      .estate-gallery-card,
      .estate-contact-layout > *
    `);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("estate-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    elements.forEach((element) => {
      element.classList.add("estate-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // LIGHTBOX KEYBOARD CONTROLS
  useEffect(() => {
    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (event.key === "ArrowRight") {
        setActiveImage(
          (current) => (current + 1) % galleryImages.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveImage(
          (current) =>
            (current - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  // SERVICES
  const services = [
    {
      number: "01",
      title: "Land Acquisition, Planning and Sale",
      description:
        "Land sourcing and transaction support, with attention to documentation, location and customer requirements.",
      icon: MapPinned,
      items: [
        {
          icon: FileCheck2,
          title: "Surveyed and Titled Plots",
          description:
            "Support in identifying plots with relevant survey and title documentation for review."
        },
        {
          icon: Map,
          title: "Serviced Plots",
          description:
            "Land opportunities with access to available or planned supporting infrastructure and services."
        },
        {
          icon: Search,
          title: "Land Sourcing for clients",
          description:
            "Identification and sourcing of land opportunities according to location, size and intended use."
        },
        {
          icon: ShieldCheck,
          title: "Land Due Diligence",
          description:
            "Coordination of preliminary documentation checks and due diligence processes before decisions are made."
        }
      ]
    },
    {
      number: "02",
      title: "Property Development",
      description:
        "Property development interests across residential, commercial and industrial or logistics spaces.",
      icon: Building2,
      items: [
        {
          icon: Home,
          title: "Residential Development",
          description:
            "Residential property development opportunities designed around housing needs and location."
        },
        {
          icon: Store,
          title: "Commercial Development",
          description:
            "Commercial property opportunities for businesses, offices and service-oriented activities."
        },
        {
          icon: Warehouse,
          title: "Industrial and Logistics Facilities",
          description:
            "Property development opportunities for industrial, storage and logistics requirements."
        },
        {
          icon: Trees,
          title: "Master-Planned Communities",
          description:
            "Planning-oriented development concepts that consider land use, access and supporting facilities."
        },
        {
          icon: Handshake,
          title: "Development Partnerships",
          description:
            "Exploration of partnerships with landowners, investors and other development stakeholders."
        }
      ]
    },
    {
      number: "03",
      title: "Valuation, Research and Advisory",
      description:
        "Property information and advisory support to help inform real estate decisions and investment planning.",
      icon: Scale,
      items: [
        {
          icon: ClipboardCheck,
          title: "Property Valuation",
          description:
            "Property valuation coordination and related assessment services through appropriate professionals."
        },
        {
          icon: TrendingUp,
          title: "Market Research",
          description:
            "Research into property market conditions, location factors and relevant market opportunities."
        },
        {
          icon: Ruler,
          title: "Feasibility Assessment",
          description:
            "Assessment of project considerations, intended use and potential development requirements."
        },
        {
          icon: BriefcaseBusiness,
          title: "Land and properties Investment Advisory",
          description:
            "Real estate investment guidance and advisory coordination based on client objectives."
        }
      ]
    }
  ];

  // PROCESS
  const process = [
    {
      number: "01",
      title: "Understand",
      description:
        "We listen to your property goals, preferred location, budget and intended use.",
      icon: Users
    },
    {
      number: "02",
      title: "Explore",
      description:
        "We identify relevant land or property opportunities for further consideration.",
      icon: Search
    },
    {
      number: "03",
      title: "Review",
      description:
        "We encourage appropriate documentation review and due diligence before commitments.",
      icon: FileCheck2
    },
    {
      number: "04",
      title: "Connect",
      description:
        "We coordinate communication with relevant stakeholders and service partners.",
      icon: Handshake
    }
  ];

  // FORM HANDLING
  const updateForm = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

  const submitForm = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      form.subject || "Real Estate Enquiry"
    );

    const body = encodeURIComponent(
      `Name: ${form.name}
Company: ${form.company}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}

Message:
${form.message}`
    );

    window.location.href =
      `mailto:estate@eliosgroups.com?subject=${subject}&body=${body}`;
  };

  // GALLERY NAVIGATION
  const changeImage = (direction) => {
    setActiveImage(
      (current) =>
        (current + direction + galleryImages.length) % galleryImages.length
    );
  };

  return (
    <>
      <Navbar />

      <main className="estate-page">

        {/* HERO */}
        <section className="estate-hero">
          <div className="estate-hero-grid" />
          <div className="estate-glow estate-glow-one" />
          <div className="estate-glow estate-glow-two" />

          <div className="estate-container estate-hero-content">

            <div className="estate-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Our Portfolio</span>
              <span>/</span>
              <strong>Elios Real Estate</strong>
            </div>

            <span className="estate-eyebrow">
              ELIOS REAL ESTATE
            </span>

            <h1>
              Building Value.
              <br />
              <span>Creating Opportunities.</span>
            </h1>

            <p>
              Real estate interests spanning land acquisition, property
              development, valuation, market research and investment advisory.
            </p>

            <div className="estate-hero-actions">

              <a href="#estate-services" className="estate-primary-btn">
                Explore Our Services
                <ArrowUpRight size={18} />
              </a>

              {/* TALK TO OUR TEAM - SCROLLS TO ELIOS REAL ESTATE CONTACT */}
              <a href="#estate-contact" className="estate-secondary-btn">
                Talk to Our Team
                <ArrowRight size={18} />
              </a>

            </div>

            <div className="estate-hero-tags">
              <span>Land Opportunities</span>
              <span>Property Development</span>
              <span>Real Estate Advisory</span>
            </div>

          </div>

          <div className="estate-hero-visual" aria-hidden="true">

            <div className="estate-building-back building-back-one" />
            <div className="estate-building-back building-back-two" />

            <div className="estate-building-main">
              <div className="estate-building-roof" />

              <div className="estate-building-windows">
                {Array.from({ length: 12 }).map((_, index) => (
                  <span key={index} />
                ))}
              </div>

              <div className="estate-building-door" />
            </div>

            <div className="estate-visual-ground" />
            <div className="estate-visual-ring ring-one" />
            <div className="estate-visual-ring ring-two" />

            <div className="estate-floating-card estate-card-location">
              <MapPinned size={18} />
              <span>Land & Property</span>
            </div>

            <div className="estate-floating-card estate-card-growth">
              <TrendingUp size={18} />
              <span>Development Potential</span>
            </div>

          </div>

          <div className="estate-rainbow-line" />
        </section>

        {/* INTRO */}
        <section className="estate-intro section-padding">
          <div className="estate-container estate-intro-grid">

            <div className="estate-section-heading">
              <span className="estate-label">
                ABOUT THE DIVISION
              </span>

              <h2>
                Real estate opportunities shaped by
                <span> informed decisions.</span>
              </h2>
            </div>

            <div className="estate-intro-text">

              <p>
                Elios Real Estate focuses on land acquisition and sale,
                property development, and valuation, research and advisory services.
              </p>

              <p>
                Our approach is grounded in understanding each client's
                objectives, considering relevant property information and
                encouraging proper review before important real estate decisions.
              </p>

              <a href="#estate-services" className="estate-text-link">
                Discover our capabilities
                <ArrowRight size={17} />
              </a>

            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section
          className="estate-services section-padding"
          id="estate-services"
        >
          <div className="estate-container">

            <div className="estate-section-heading estate-services-heading">
              <div>
                <span className="estate-label">WHAT WE DO</span>

                <h2>
                  Our real estate
                  <span> capabilities.</span>
                </h2>
              </div>

              <p>
                Explore our key areas of focus across land, property and
                real estate advisory.
              </p>
            </div>

            <div className="estate-service-grid">

              {services.map((service) => {
                const ServiceIcon = service.icon;

                return (
                  <article
                    className="estate-service-card"
                    key={service.number}
                  >

                    <div className="estate-service-card-head">
                      <div className="estate-service-main-icon">
                        <ServiceIcon size={28} />
                      </div>

                      <span>{service.number}</span>
                    </div>

                    <h3>{service.title}</h3>

                    <p className="estate-service-description">
                      {service.description}
                    </p>

                    <div className="estate-service-items">

                      {service.items.map((item) => {
                        const ItemIcon = item.icon;

                        return (
                          <div
                            className="estate-service-item"
                            key={item.title}
                          >
                            <div className="estate-item-icon">
                              <ItemIcon size={18} />
                            </div>

                            <div>
                              <h4>{item.title}</h4>
                              <p>{item.description}</p>
                            </div>
                          </div>
                        );
                      })}

                    </div>
                  </article>
                );
              })}

            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="estate-gallery-section section-padding">
          <div className="estate-container">

            <div className="estate-section-heading estate-gallery-heading">
              <span className="estate-label">
                PROPERTY & DEVELOPMENT
              </span>

              <h2>
                Explore our real estate
                <span> focus areas.</span>
              </h2>

              <p>
                A visual look at the types of land and property opportunities
                within our areas of interest.
              </p>
            </div>

            <div className="estate-gallery-grid">

              {galleryImages.map((item, index) => (
                <button
                  className={`estate-gallery-card estate-gallery-card-${index + 1}`}
                  key={item.title}
                  onClick={() => setActiveImage(index)}
                  type="button"
                  aria-label={`View ${item.title}`}
                >
                  <img src={item.src} alt={item.title} />

                  <span className="estate-gallery-shade" />

                  <span className="estate-gallery-copy">
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </span>

                  <span className="estate-gallery-open">
                    <ArrowUpRight size={20} />
                  </span>
                </button>
              ))}

            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="estate-process section-padding">
          <div className="estate-container">

            <div className="estate-section-heading estate-process-heading">
              <span className="estate-label">OUR APPROACH</span>

              <h2>
                From property goals to
                <span> informed next steps.</span>
              </h2>

              <p>
                A considered process helps keep property discussions clear
                and organised.
              </p>
            </div>

            <div className="estate-process-grid">

              {process.map((step) => {
                const StepIcon = step.icon;

                return (
                  <article
                    className="estate-process-card"
                    key={step.number}
                  >
                    <span className="estate-process-number">
                      {step.number}
                    </span>

                    <div className="estate-process-icon">
                      <StepIcon size={24} />
                    </div>

                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                );
              })}

            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="estate-values section-padding">
          <div className="estate-container estate-values-inner">

            <div>
              <span className="estate-label">
                THE ELIOS APPROACH
              </span>

              <h2>
                Property decisions deserve
                <span> clarity and care.</span>
              </h2>

              <p>
                We value transparency, responsible engagement and clear
                communication when exploring land and property opportunities.
              </p>
            </div>

            <div className="estate-value-points">

              <div>
                <ShieldCheck size={22} />
                <span>Attention to documentation and due diligence</span>
              </div>

              <div>
                <Compass size={22} />
                <span>Consideration of location and intended use</span>
              </div>

              <div>
                <Handshake size={22} />
                <span>Collaborative stakeholder engagement</span>
              </div>

              <div>
                <Landmark size={22} />
                <span>Long-term perspective on property value</span>
              </div>

            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="estate-cta">
          <div className="estate-container estate-cta-inner">

            <div>
              <span className="estate-label">
                LET'S EXPLORE THE POSSIBILITIES
              </span>

              <h2>Have a land or property requirement?</h2>

              <p>
                Tell us what you are looking for and start a conversation
                with Elios Real Estate.
              </p>
            </div>

            <a href="#estate-contact" className="estate-primary-btn">
              Contact Elios
              <ArrowUpRight size={18} />
            </a>

          </div>
        </section>

        {/* ELIOS REAL ESTATE CONTACT */}
        <section
          className="estate-contact section-padding"
          id="estate-contact"
        >
          <div className="estate-container estate-contact-layout">

            {/* CONTACT INFORMATION */}
            <div className="estate-contact-copy">

              <span className="estate-label">
                CONTACT ELIOS REAL ESTATE
              </span>

              <h2>
                Let's discuss your
                <span> property goals.</span>
              </h2>

              <p>
                Have a question, land requirement, development idea or
                investment opportunity? Send our team a message.
                We would be glad to hear from you.
              </p>

              <div className="estate-contact-details">

                <div>
                  <span className="estate-contact-icon">
                    <Mail size={19} />
                  </span>

                  <span>
                    <small>EMAIL ADDRESS</small>
                    <strong>estate@eliosgroups.com</strong>
                  </span>
                </div>

                <div>
                  <span className="estate-contact-icon">
                    <Phone size={19} />
                  </span>

                  <span>
                    <small>PHONE NUMBER</small>
                    <strong>
                      <a href="tel:+255669088268">
                        +255 669 088 268
                      </a>
                    </strong>
                  </span>
                </div>

                <div>
                  <span className="estate-contact-icon">
                    <MapPin size={19} />
                  </span>

                  <span>
                    <small>LOCATION</small>
                    <strong>Dar es Salaam, Ubungo, Tanzania</strong>
                  </span>
                </div>

                <div>
                  <span className="estate-contact-icon">
                    <Building size={19} />
                  </span>

                  <span>
                    <small>POSTAL ADDRESS</small>
                    <strong>P.O Box 35777</strong>
                  </span>
                </div>

              </div>

              <div className="estate-contact-note">
                <CheckCircle2 size={18} />
                Clear communication. Responsible property engagement.
              </div>

            </div>

            {/* CONTACT FORM */}
            <form
              className="estate-contact-form"
              onSubmit={submitForm}
            >

              <div className="estate-form-heading">
                <span>PROPERTY ENQUIRY</span>
                <h3>Send us a message</h3>

                <p>
                  Fill in the details below and our team can follow up with you.
                </p>
              </div>

              <div className="estate-form-grid">

                <label>
                  <span>Full Name *</span>

                  <div className="estate-input-wrap">
                    <User size={17} />

                    <input
                      name="name"
                      value={form.name}
                      onChange={updateForm}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                </label>

                <label>
                  <span>Company / Organisation</span>

                  <div className="estate-input-wrap">
                    <Building size={17} />

                    <input
                      name="company"
                      value={form.company}
                      onChange={updateForm}
                      placeholder="Company name"
                    />
                  </div>
                </label>

                <label>
                  <span>Email Address *</span>

                  <div className="estate-input-wrap">
                    <Mail size={17} />

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={updateForm}
                      placeholder="name@example.com"
                      required
                    />
                  </div>
                </label>

                <label>
                  <span>Phone Number</span>

                  <div className="estate-input-wrap">
                    <Phone size={17} />

                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={updateForm}
                      placeholder="+255 ..."
                    />
                  </div>
                </label>

                <label className="estate-form-full">
                  <span>Area of Interest *</span>

                  <select
                    name="service"
                    value={form.service}
                    onChange={updateForm}
                    required
                  >
                    <option value="">Select a service</option>
                    <option>Land Acquisition, Planning and Sale</option>
                    <option>Residential Property Development</option>
                    <option>Commercial Property Development</option>
                    <option>Industrial and Logistics Facilities</option>
                    <option>Valuation, Research and Advisory</option>
                    <option>Development Partnership</option>
                    <option>Other Enquiry</option>
                  </select>
                </label>

                <label className="estate-form-full">
                  <span>Subject</span>

                  <input
                    className="estate-plain-input"
                    name="subject"
                    value={form.subject}
                    onChange={updateForm}
                    placeholder="What is your enquiry about?"
                  />
                </label>

                <label className="estate-form-full">
                  <span>Message *</span>

                  <div className="estate-textarea-wrap">
                    <MessageSquare size={17} />

                    <textarea
                      name="message"
                      value={form.message}
                      onChange={updateForm}
                      placeholder="Tell us about your property requirements..."
                      rows="5"
                      required
                    />
                  </div>
                </label>

              </div>

              <button type="submit" className="estate-submit-btn">
                Send Enquiry
                <Send size={17} />
              </button>

              <small className="estate-form-disclaimer">
                Your email application will open with your enquiry details ready to send.
              </small>

            </form>

          </div>
        </section>

      </main>

      {/* IMAGE LIGHTBOX */}
      {activeImage !== null && (
        <div
          className="estate-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Real estate gallery image"
          onClick={() => setActiveImage(null)}
        >

          <button
            className="estate-lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close image viewer"
          >
            <X size={25} />
          </button>

          <button
            className="estate-lightbox-arrow estate-lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              changeImage(-1);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={30} />
          </button>

          <div
            className="estate-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].title}
            />

            <div>
              <strong>{galleryImages[activeImage].title}</strong>

              <p>{galleryImages[activeImage].description}</p>

              <small>
                {activeImage + 1} / {galleryImages.length}
              </small>
            </div>
          </div>

          <button
            className="estate-lightbox-arrow estate-lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              changeImage(1);
            }}
            aria-label="Next image"
          >
            <ChevronRight size={30} />
          </button>

        </div>
      )}

      <Footer />
    </>
  );
}

export default EliosRealEstate;