
import { useEffect, useState } from "react";
import {
  ArrowUpRight, ArrowRight, Sun, PanelsTopLeft, Droplets, Lightbulb,
  Fuel, Gauge, BatteryCharging, Zap, Power, Leaf, ShieldCheck,
  CheckCircle2, ClipboardCheck, Search, Settings, Truck, Headset,
  Home, Factory, Waves, ThermometerSun, Building2, PlugZap,
  X, ChevronLeft, ChevronRight, Mail, Phone, MapPin, Send,
  Flame, Warehouse, Shield, Wrench, FileCheck, Route
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./EliosEnergies.css";

import solarPanelsImage from "../../assets/images/energy-gallery/solar.jpeg";
import commercialSolarImage from "../../assets/images/energy-gallery/csolar.jpeg";
import solarPumpingImage from "../../assets/images/energy-gallery/wsolar.jpeg";
import petroleumImage from "../../assets/images/energy-gallery/petroleum.jpg";
import generatorImage from "../../assets/images/energy-gallery/generators.jpg";
import batteryImage from "../../assets/images/energy-gallery/battery.jpg";

function EliosEnergies() {
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);

  // FORM SUBMISSION STATES
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const gallery = [
    {
      image: solarPanelsImage,
      title: "Solar Energy Systems",
      category: "SOLAR ENERGY",
      description: "Solar power solutions for residential, commercial and selected industrial energy requirements."
    },
    {
      image: commercialSolarImage,
      title: "Commercial Solar Solutions",
      category: "COMMERCIAL ENERGY",
      description: "Solar energy options designed for business facilities, institutions and industrial operations."
    },
    {
      image: solarPumpingImage,
      title: "Solar Water Pumping",
      category: "WATER SOLUTIONS",
      description: "Solar-powered water pumping options for suitable agricultural, domestic and commercial applications."
    },
    {
      image: petroleumImage,
      title: "Petroleum and Lubricants",
      category: "FUEL & LUBRICANTS",
      description: "Fuel, oils and lubricant products to support transport, machinery and business operations."
    },
    {
      image: generatorImage,
      title: "Generator Solutions",
      category: "BACKUP POWER",
      description: "Generator options for homes, offices, commercial facilities and operational sites."
    },
    {
      image: batteryImage,
      title: "Battery and Inverter Systems",
      category: "POWER CONTINUITY",
      description: "Battery storage, UPS and inverter options for essential equipment and facilities."
    }
  ];

  // ENERGY CONTACT FORM SUBMISSION
  const handleEnergySubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitted(false);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("Full Name")?.trim(),
      email: formData.get("Email")?.trim(),
      phone: formData.get("Phone")?.trim(),
      division: "energy",
      subject:
        formData.get("Subject")?.trim() ||
        formData.get("Energy Service"),
      message: [
        `Company / Organisation: ${formData.get("Company") || "Not provided"}`,
        `Energy Service: ${formData.get("Energy Service")}`,
        "",
        "Customer Message:",
        formData.get("Message")
      ].join("\n")
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        if (response.status === 422 && result.errors) {
          const firstError = Object.values(result.errors).flat()[0];

          throw new Error(
            firstError || "Please check the information you entered."
          );
        }

        throw new Error(
          result.message ||
            "Unable to send your energy inquiry. Please try again."
        );
      }

      setSubmitted(true);
      form.reset();
    } catch (error) {
      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // SCROLL REVEAL
  useEffect(() => {
    const elements = document.querySelectorAll(`
      .energy-intro-grid > *,
      .energy-section-heading,
      .energy-category,
      .energy-process-card,
      .energy-benefits-inner > *,
      .energy-cta-inner > *,
      .energy-gallery-heading > *,
      .energy-gallery-item,
      .energy-contact-heading > *,
      .energy-contact-layout > *
    `);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("energy-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    elements.forEach((element) => {
      element.classList.add("energy-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // LIGHTBOX KEYBOARD AND SCROLL CONTROL
  useEffect(() => {
    if (selectedGalleryItem === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedGalleryItem(null);

      if (event.key === "ArrowRight") {
        setSelectedGalleryItem((current) => (current + 1) % gallery.length);
      }

      if (event.key === "ArrowLeft") {
        setSelectedGalleryItem((current) =>
          (current - 1 + gallery.length) % gallery.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedGalleryItem, gallery.length]);

  const showPreviousImage = () => {
    setSelectedGalleryItem((current) =>
      (current - 1 + gallery.length) % gallery.length
    );
  };

  const showNextImage = () => {
    setSelectedGalleryItem((current) =>
      (current + 1) % gallery.length
    );
  };

  const categories = [
    {
      number: "01",
      title: "Solar Energy Solutions",
      description: "Reliable and sustainable solar energy options for homes, businesses, institutions and essential infrastructure.",
      icon: Sun,
      services: [
        {
          icon: Home,
          title: "Residential Solar Systems",
          description: "Solar power options for household electricity needs and improved energy independence."
        },
        {
          icon: Factory,
          title: "Commercial and Industrial Solar",
          description: "Solar energy systems for commercial facilities, institutions and industrial operations."
        },
        {
          icon: Waves,
          title: "Solar Water Pumping",
          description: "Solar-powered water pumping solutions for suitable agricultural, domestic and commercial applications."
        },
        {
          icon: Lightbulb,
          title: "Solar Street and Security Lighting",
          description: "Solar lighting options for streets, compounds, facilities and security applications."
        },
        {
          icon: ThermometerSun,
          title: "Solar Water Heating",
          description: "Solar water heating systems for residential, hospitality and commercial requirements."
        }
      ]
    },
    {
      number: "02",
      title: "Petroleum, Gas and Lubricants",
      description: "Fuel, gas, oils and lubricant sourcing and supply solutions for transport, equipment and business operations.",
      icon: Fuel,
      services: [
        {
          icon: Truck,
          title: "Bulk Fuel Supply",
          description: "Coordinated bulk fuel supply arrangements based on customer volumes and delivery requirements."
        },
        {
          icon: Gauge,
          title: "Filling Station Solutions",
          description: "Supply and development opportunities for retail and containerized filling station concepts, subject to applicable approvals."
        },
        {
          icon: Warehouse,
          title: "Fuel Storage Solutions",
          description: "Fuel storage equipment and on-site storage solution options for organisations with operational requirements."
        },
        {
          icon: Droplets,
          title: "Lubricants and Industrial Oils",
          description: "Lubricant and oil products for vehicles, machinery, equipment and industrial applications."
        },
        {
          icon: Flame,
          title: "Gas Solutions",
          description: "Sourcing and supply coordination for suitable LPG, CNG, LNG and natural gas requirements."
        },
        {
          icon: ClipboardCheck,
          title: "Fleet Fuel Management",
          description: "Fuel management support for fleet operators and organisations with recurring fuel requirements."
        }
      ]
    },
    {
      number: "03",
      title: "Backup Power and Energy Storage",
      description: "Power continuity solutions designed to support homes, offices, businesses and critical operations.",
      icon: BatteryCharging,
      services: [
        {
          icon: Power,
          title: "Generator Solutions",
          description: "Generator supply options for homes, offices, commercial facilities and operational sites."
        },
        {
          icon: PlugZap,
          title: "UPS and Inverter Systems",
          description: "Uninterruptible power and inverter solutions for essential equipment and facilities."
        },
        {
          icon: BatteryCharging,
          title: "Battery Storage Systems",
          description: "Battery storage options to support backup power and selected renewable energy systems."
        },
        {
          icon: Zap,
          title: "Hybrid Power Systems",
          description: "Integrated solutions combining suitable solar, battery storage and generator systems."
        }
      ]
    },
    {
      number: "04",
      title: "Energy Infrastructure and Support",
      description: "Supporting equipment, project coordination and operational requirements across energy applications.",
      icon: Settings,
      services: [
        {
          icon: Wrench,
          title: "Energy Equipment Support",
          description: "Sourcing and coordination of equipment and related support for selected energy applications."
        },
        {
          icon: Route,
          title: "Petroleum Logistics",
          description: "Coordination of petroleum product movement, delivery requirements and related logistics."
        },
        {
          icon: Building2,
          title: "Energy Infrastructure",
          description: "Support for suitable energy infrastructure requirements, including storage and distribution facilities."
        },
        {
          icon: Shield,
          title: "Safety and Environmental Considerations",
          description: "Attention to applicable safety procedures, environmental considerations and regulatory requirements."
        }
      ]
    }
  ];

  const process = [
    {
      number: "01",
      title: "Assess",
      description: "We understand your energy needs, site conditions, budget and operational priorities.",
      icon: Search
    },
    {
      number: "02",
      title: "Plan",
      description: "We identify suitable products, technical options and solution requirements.",
      icon: ClipboardCheck
    },
    {
      number: "03",
      title: "Coordinate",
      description: "We coordinate sourcing, supply and implementation requirements with clear communication.",
      icon: Settings
    },
    {
      number: "04",
      title: "Support",
      description: "We remain available for follow-up, product-related assistance and customer support.",
      icon: Headset
    }
  ];

  return (
    <>
      <Navbar />

      <main className="energy-page">

        {/* HERO */}
        <section className="energy-hero">
          <div className="energy-hero-pattern" />
          <div className="energy-orb energy-orb-one" />
          <div className="energy-orb energy-orb-two" />

          <div className="energy-container energy-hero-content">
            <div className="energy-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Our Portfolio</span>
              <span>/</span>
              <strong>Elios Energies</strong>
            </div>

            <span className="energy-eyebrow">ELIOS GROUP LIMITED</span>

            <h1>
              Powering Progress.
              <br />
              <span>Enabling Possibilities.</span>
            </h1>

            <p>
              Reliable and sustainable energy solutions spanning solar power,
              petroleum products, gas, and dependable backup systems for
              homes, businesses and essential operations.
            </p>

            <div className="energy-hero-actions">
              <a href="#energy-services" className="energy-primary-btn">
                Explore Energy Solutions <ArrowUpRight size={18} />
              </a>

              <a href="#energy-contact" className="energy-secondary-btn">
                Talk to Our Team <ArrowRight size={18} />
              </a>
            </div>

            <div className="energy-hero-tags">
              <span>Solar Energy</span>
              <span>Fuel and Lubricants</span>
              <span>Gas Solutions</span>
              <span>Backup Power</span>
            </div>
          </div>

          <div className="energy-hero-visual" aria-hidden="true">
            <div className="energy-sun-glow" />
            <div className="energy-sun-core">
              <Sun size={88} strokeWidth={1.1} />
            </div>
            <div className="energy-orbit orbit-one" />
            <div className="energy-orbit orbit-two" />

            <div className="energy-floating-card energy-card-top">
              <PanelsTopLeft size={19} />
              <span>Solar Solutions</span>
            </div>

            <div className="energy-floating-card energy-card-bottom">
              <BatteryCharging size={19} />
              <span>Power Continuity</span>
            </div>
          </div>

          <div className="energy-rainbow-line" />
        </section>

        {/* ABOUT */}
        <section className="energy-intro section-padding">
          <div className="energy-container energy-intro-grid">
            <div className="energy-section-heading">
              <span className="energy-label">ABOUT ELIOS ENERGIES</span>

              <h2>
                Reliable and sustainable energy for
                <span> everyday life and business.</span>
              </h2>
            </div>

            <div className="energy-intro-text">
              <p>
                ELIOS Energies is a business division of ELIOS GROUP LIMITED,
                focused on energy products and solutions across solar power,
                petroleum, gas, lubricants and backup power systems.
              </p>

              <p>
                We serve residential, commercial, institutional and industrial
                requirements through customer-focused sourcing, supply
                coordination and practical energy solution options.
              </p>

              <p>
                Our approach is built around understanding customer needs,
                responsible service delivery, quality considerations and
                dependable communication.
              </p>

              <a href="#energy-services" className="energy-text-link">
                Discover our capabilities <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="energy-services section-padding" id="energy-services">
          <div className="energy-container">
            <div className="energy-section-heading energy-services-heading">
              <span className="energy-label">WHAT WE DO</span>

              <h2>
                Our energy <span>capabilities.</span>
              </h2>

              <p>
                Explore our key business areas and the products, services
                and solution support available through ELIOS Energies.
              </p>
            </div>

            <div className="energy-categories">
              {categories.map((category) => {
                const CategoryIcon = category.icon;

                return (
                  <article className="energy-category" key={category.number}>
                    <div className="energy-category-head">
                      <div className="energy-category-icon">
                        <CategoryIcon size={29} />
                      </div>

                      <span className="energy-category-number">
                        {category.number}
                      </span>
                    </div>

                    <h3>{category.title}</h3>

                    <p className="energy-category-description">
                      {category.description}
                    </p>

                    <div className="energy-service-list">
                      {category.services.map((service) => {
                        const ServiceIcon = service.icon;

                        return (
                          <div className="energy-service-item" key={service.title}>
                            <div className="energy-service-icon">
                              <ServiceIcon size={19} />
                            </div>

                            <div>
                              <h4>{service.title}</h4>
                              <p>{service.description}</p>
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
        <section className="energy-gallery section-padding">
          <div className="energy-container">
            <div className="energy-gallery-heading">
              <div>
                <span className="energy-label">OUR ENERGY SOLUTIONS</span>

                <h2>
                  Powering possibilities <span>in action.</span>
                </h2>
              </div>

              <p>
                Explore the energy areas and solutions covered by ELIOS
                Energies. Select any image to view it in a larger format.
              </p>
            </div>

            <div className="energy-gallery-grid">
              {gallery.map((item, index) => (
                <button
                  type="button"
                  className={`energy-gallery-item energy-gallery-item-${index + 1}`}
                  key={item.title}
                  onClick={() => setSelectedGalleryItem(index)}
                  aria-label={`View ${item.title}`}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />

                  <span className="energy-gallery-overlay" />

                  <span className="energy-gallery-caption">
                    <small>{item.category}</small>
                    <strong>{item.title}</strong>

                    <span className="energy-gallery-view">
                      View image <ArrowUpRight size={16} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="energy-process section-padding">
          <div className="energy-container">
            <div className="energy-section-heading energy-approach-heading">
              <span className="energy-label">HOW WE WORK</span>

              <h2>
                A clear approach to <span>energy solutions.</span>
              </h2>

              <p>
                Our process focuses on understanding customer requirements
                and coordinating appropriate products and solutions.
              </p>
            </div>

            <div className="energy-process-grid">
              {process.map((step) => {
                const StepIcon = step.icon;

                return (
                  <article className="energy-process-card" key={step.number}>
                    <span className="energy-process-number">
                      {step.number}
                    </span>

                    <div className="energy-process-icon">
                      <StepIcon size={25} />
                    </div>

                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="energy-benefits section-padding">
          <div className="energy-container energy-benefits-inner">
            <div>
              <span className="energy-label">THE ELIOS APPROACH</span>

              <h2>
                Focused on reliability,
                <span> responsibility and service.</span>
              </h2>

              <p>
                We value clear communication, practical recommendations
                and dependable coordination throughout the customer journey.
                Our work is guided by integrity, reliability, safety,
                responsibility and partnership.
              </p>
            </div>

            <div className="energy-benefit-points">
              <div>
                <ShieldCheck size={22} />
                <span>Responsible solution coordination</span>
              </div>

              <div>
                <CheckCircle2 size={22} />
                <span>Customer-focused requirements assessment</span>
              </div>

              <div>
                <Leaf size={22} />
                <span>Interest in practical and sustainable energy options</span>
              </div>

              <div>
                <FileCheck size={22} />
                <span>Attention to quality and applicable requirements</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="energy-cta">
          <div className="energy-container energy-cta-inner">
            <div>
              <span className="energy-label">LET'S POWER WHAT'S NEXT</span>

              <h2>Looking for an energy solution?</h2>

              <p>
                Share your requirements with the ELIOS Energies team.
              </p>
            </div>

            <Link to="/contact" className="energy-primary-btn">
              Contact Elios <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        {/* CONTACT */}
        <section className="energy-contact section-padding" id="energy-contact">
          <div className="energy-container">
            <div className="energy-contact-heading">
              <span className="energy-label">GET IN TOUCH</span>

              <h2>
                Let's start a conversation <span>about energy.</span>
              </h2>

              <p>
                Have a project, supply requirement or question?
                Send the ELIOS Energies team an inquiry.
              </p>
            </div>

            <div className="energy-contact-layout">
              <aside className="energy-contact-info">
                <span className="energy-contact-kicker">
                  CONTACT ELIOS ENERGIES
                </span>

                <h3>
                  Let's discuss your <span>energy needs.</span>
                </h3>

                <p>
                  Get in touch with our team to discuss solar, petroleum,
                  gas, lubricant or backup power requirements. We would
                  be glad to hear from you.
                </p>

                <div className="energy-contact-details">
                  <div className="energy-contact-detail">
                    <span className="energy-contact-detail-icon">
                      <Mail size={19} />
                    </span>

                    <div>
                      <small>EMAIL ADDRESS</small>
                      <strong>energy@eliosgroups.com</strong>
                    </div>
                  </div>

                  <div className="energy-contact-detail">
                    <span className="energy-contact-detail-icon">
                      <Phone size={19} />
                    </span>

                    <div>
                      <small>PHONE NUMBER</small>
                      <strong>+255 669 088 273</strong>
                    </div>
                  </div>

                  <div className="energy-contact-detail">
                    <span className="energy-contact-detail-icon">
                      <Building2 size={19} />
                    </span>

                    <div>
                      <small>POSTAL ADDRESS</small>
                      <strong>P.O. Box 35777</strong>
                    </div>
                  </div>

                  <div className="energy-contact-detail">
                    <span className="energy-contact-detail-icon">
                      <MapPin size={19} />
                    </span>

                    <div>
                      <small>LOCATION</small>
                      <strong>Ubungo, Dar es Salaam, Tanzania</strong>
                    </div>
                  </div>
                </div>

                <div className="energy-contact-note">
                  <Sun size={20} />
                  <span>
                    Powering homes, businesses and operational needs
                    with practical energy solutions.
                  </span>
                </div>
              </aside>

              <div className="energy-contact-form-wrapper">
                <div className="energy-form-heading">
                  <span>ENERGY INQUIRY</span>

                  <h3>Tell us about your requirement</h3>

                  <p>
                    Complete the form below and our team will receive
                    your inquiry directly.
                  </p>
                </div>

                <form
                  className="energy-contact-form"
                  onSubmit={handleEnergySubmit}
                >
                  <div className="energy-form-row">
                    <label>
                      Full Name
                      <input
                        type="text"
                        name="Full Name"
                        placeholder="Your full name"
                        required
                      />
                    </label>

                    <label>
                      Company / Organisation
                      <input
                        type="text"
                        name="Company"
                        placeholder="Company name"
                      />
                    </label>
                  </div>

                  <div className="energy-form-row">
                    <label>
                      Email Address
                      <input
                        type="email"
                        name="Email"
                        placeholder="name@example.com"
                        required
                      />
                    </label>

                    <label>
                      Phone Number
                      <input
                        type="tel"
                        name="Phone"
                        placeholder="+255 ..."
                        required
                      />
                    </label>
                  </div>

                  <div className="energy-form-row">
                    <label>
                      Energy Service
                      <select name="Energy Service" defaultValue="" required>
                        <option value="" disabled>
                          Select an energy service
                        </option>
                        <option>Solar Energy Solutions</option>
                        <option>Petroleum and Lubricant Products</option>
                        <option>Gas Solutions</option>
                        <option>Backup Power and Energy Storage</option>
                        <option>Energy Infrastructure and Support</option>
                        <option>Other Energy Requirement</option>
                      </select>
                    </label>

                    <label>
                      Subject
                      <input
                        type="text"
                        name="Subject"
                        placeholder="Inquiry subject"
                      />
                    </label>
                  </div>

                  <label className="energy-message-label">
                    Your Message
                    <textarea
                      name="Message"
                      rows="5"
                      placeholder="Tell us about your project, location or energy requirements..."
                      required
                    />
                  </label>

                  {/* SUCCESS MESSAGE */}
                  {submitted && (
                    <div className="energy-form-success" role="status">
                      <CheckCircle2 size={19} />
                      <span>
                        Your energy inquiry has been submitted successfully.
                        Our team will contact you soon.
                      </span>
                    </div>
                  )}

                  {/* ERROR MESSAGE */}
                  {errorMessage && (
                    <div className="energy-form-error" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="energy-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending Inquiry..." : "Send Inquiry"}
                    {!isSubmitting && <Send size={17} />}
                  </button>
                </form>

                <p className="energy-form-disclaimer">
                  Your inquiry will be submitted securely through the
                  ELIOS contact system.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* IMAGE VIEWER */}
        {selectedGalleryItem !== null && (
          <div
            className="energy-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Energy gallery image viewer"
            onClick={() => setSelectedGalleryItem(null)}
          >
            <button
              className="energy-lightbox-close"
              type="button"
              onClick={() => setSelectedGalleryItem(null)}
              aria-label="Close image"
            >
              <X size={25} />
            </button>

            <button
              className="energy-lightbox-nav energy-lightbox-prev"
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                showPreviousImage();
              }}
            >
              <ChevronLeft size={28} />
            </button>

            <figure
              className="energy-lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={gallery[selectedGalleryItem].image}
                alt={gallery[selectedGalleryItem].title}
              />

              <figcaption>
                <span>{gallery[selectedGalleryItem].category}</span>

                <h3>{gallery[selectedGalleryItem].title}</h3>

                <p>{gallery[selectedGalleryItem].description}</p>

                <small>
                  {selectedGalleryItem + 1} / {gallery.length}
                </small>
              </figcaption>
            </figure>

            <button
              className="energy-lightbox-nav energy-lightbox-next"
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                showNextImage();
              }}
            >
              <ChevronRight size={28} />
            </button>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default EliosEnergies;
