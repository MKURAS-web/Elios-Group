import { useEffect, useState } from "react";
import {
  ArrowUpRight, ArrowRight, Sun, PanelsTopLeft, Droplets, Lightbulb,
  Fuel, Gauge, BatteryCharging, Zap, Power, Leaf, ShieldCheck,
  CheckCircle2, ClipboardCheck, Search, Settings, Truck, Headset,
  Home, Factory, Waves, ThermometerSun, Building2, PlugZap,
  X, ChevronLeft, ChevronRight, Mail, Phone, MapPin, Send
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./EliosEnergies.css";

// Add these six images inside: src/assets/images/energy-gallery/
import solarPanelsImage from "../../assets/images/energy-gallery/solar.jpg";
import commercialSolarImage from "../../assets/images/energy-gallery/csolar.jpg";
import solarPumpingImage from "../../assets/images/energy-gallery/wsolar.jpg";
import petroleumImage from "../../assets/images/energy-gallery/petroleum.jpg";
import generatorImage from "../../assets/images/energy-gallery/generators.jpg";
import batteryImage from "../../assets/images/energy-gallery/battery.jpg";

function EliosEnergies() {
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);

  const gallery = [
    {
      image: solarPanelsImage,
      title: "Solar Energy Systems",
      category: "SOLAR ENERGY",
      description: "Solar power solutions for residential and commercial energy requirements."
    },
    {
      image: commercialSolarImage,
      title: "Commercial Solar Solutions",
      category: "COMMERCIAL ENERGY",
      description: "Solar energy systems designed for business facilities and industrial operations."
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
      description: "Fuel, oils and lubricant products that support transport, machinery and business operations."
    },
    {
      image: generatorImage,
      title: "Generator Solutions",
      category: "BACKUP POWER",
      description: "Generator solutions for homes, offices, commercial facilities and operational sites."
    },
    {
      image: batteryImage,
      title: "Battery and Inverter Systems",
      category: "POWER CONTINUITY",
      description: "Battery storage, UPS and inverter options for essential equipment and facilities."
    }
  ];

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

  useEffect(() => {
    if (selectedGalleryItem === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedGalleryItem(null);
      if (event.key === "ArrowRight") {
        setSelectedGalleryItem((current) => (current + 1) % gallery.length);
      }
      if (event.key === "ArrowLeft") {
        setSelectedGalleryItem((current) => (current - 1 + gallery.length) % gallery.length);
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
    setSelectedGalleryItem((current) => (current - 1 + gallery.length) % gallery.length);
  };

  const showNextImage = () => {
    setSelectedGalleryItem((current) => (current + 1) % gallery.length);
  };

  const categories = [
    {
      number: "01",
      title: "Solar Energy Solutions",
      description: "Solar power solutions designed for homes, businesses and essential infrastructure.",
      icon: Sun,
      services: [
        { icon: Home, title: "Residential Solar Systems", description: "Solar power solutions for household electricity needs and improved energy independence." },
        { icon: Factory, title: "Commercial and Industrial Solar", description: "Solar energy systems for commercial facilities, institutions and industrial operations." },
        { icon: Waves, title: "Solar Water Pumping", description: "Solar-powered water pumping solutions for suitable agricultural, domestic and commercial applications." },
        { icon: Lightbulb, title: "Solar Street and Security Lighting", description: "Solar lighting solutions for streets, compounds, facilities and security applications." },
        { icon: ThermometerSun, title: "Solar Water Heating", description: "Solar water heating systems for residential, hospitality and commercial requirements." }
      ]
    },
    {
      number: "02",
      title: "Petroleum and Lubricant Products",
      description: "Fuel, oils and lubricant supply solutions to support transport, equipment and business operations.",
      icon: Fuel,
      services: [
        { icon: Truck, title: "Bulk Fuel Supply", description: "Coordinated bulk fuel supply arrangements based on customer volumes and delivery requirements." },
        { icon: Gauge, title: "Retail Filling Station", description: "Retail petroleum service opportunities and related fuel station operations." },
        { icon: Building2, title: "On-Site Fuel Storage", description: "Fuel storage supply solutions for organisations with on-site operational requirements." },
        { icon: Droplets, title: "Lubricants and Oils", description: "Lubricants and oil products for vehicles, machinery and equipment." },
        { icon: ClipboardCheck, title: "Fleet Fuel Management", description: "Fuel management support for fleet operators and organisations with recurring fuel needs." }
      ]
    },
    {
      number: "03",
      title: "Backup Power and Energy Solutions",
      description: "Power continuity options to help reduce disruption when the main electricity supply is unavailable.",
      icon: BatteryCharging,
      services: [
        { icon: Power, title: "Generator Solutions", description: "Generator supply options for homes, offices, commercial facilities and operational sites." },
        { icon: PlugZap, title: "UPS and Inverter Systems", description: "Uninterruptible power and inverter solutions for essential equipment and facilities." },
        { icon: BatteryCharging, title: "Battery Storage", description: "Battery storage options to support backup power and selected renewable energy systems." },
        { icon: Zap, title: "Hybrid Power Systems", description: "Integrated power solutions combining suitable energy sources, storage and backup systems." }
      ]
    }
  ];

  const process = [
    { number: "01", title: "Assess", description: "We understand your energy needs, site conditions and operational priorities.", icon: Search },
    { number: "02", title: "Plan", description: "We identify suitable products and solution options for your requirements.", icon: ClipboardCheck },
    { number: "03", title: "Coordinate", description: "We coordinate supply and implementation requirements with clear communication.", icon: Settings },
    { number: "04", title: "Support", description: "We remain available for follow-up and ongoing customer support.", icon: Headset }
  ];

  return (
    <>
      <Navbar />
      <main className="energy-page">
        {/* HERO — retained in its original design and colour palette */}
        <section className="energy-hero">
          <div className="energy-hero-pattern" />
          <div className="energy-orb energy-orb-one" />
          <div className="energy-orb energy-orb-two" />
          <div className="energy-container energy-hero-content">
            <div className="energy-breadcrumb">
              <Link to="/">Home</Link><span>/</span><span>Our Portfolio</span><span>/</span><strong>Elios Energies</strong>
            </div>
            <span className="energy-eyebrow">ELIOS GROUP LIMITED</span>
            <h1>Powering Progress.<br /><span>Enabling Possibilities.</span></h1>
            <p>
              Practical energy solutions spanning solar power, petroleum products
              and dependable backup systems for homes and businesses.
            </p>
            <div className="energy-hero-actions">
              <a href="#energy-services" className="energy-primary-btn">Explore Energy Solutions <ArrowUpRight size={18} /></a>
              <a href="#energy-contact" className="energy-secondary-btn">Talk to Our Team <ArrowRight size={18} /></a>
            </div>
            <div className="energy-hero-tags">
              <span>Solar Energy</span><span>Fuel and Lubricants</span><span>Backup Power</span>
            </div>
          </div>
          <div className="energy-hero-visual" aria-hidden="true">
            <div className="energy-sun-glow" />
            <div className="energy-sun-core"><Sun size={88} strokeWidth={1.1} /></div>
            <div className="energy-orbit orbit-one" />
            <div className="energy-orbit orbit-two" />
            <div className="energy-floating-card energy-card-top"><PanelsTopLeft size={19} /><span>Solar Solutions</span></div>
            <div className="energy-floating-card energy-card-bottom"><BatteryCharging size={19} /><span>Power Continuity</span></div>
          </div>
          <div className="energy-rainbow-line" />
        </section>

        <section className="energy-intro section-padding">
          <div className="energy-container energy-intro-grid">
            <div className="energy-section-heading">
              <span className="energy-label">ABOUT THE DIVISION</span>
              <h2>Energy solutions that support <span>everyday life and business.</span></h2>
            </div>
            <div className="energy-intro-text">
              <p>
                Elios Energies focuses on energy products and solutions across
                solar power, petroleum and lubricants, and backup power systems.
              </p>
              <p>
                We aim to understand each customer's requirements and coordinate
                suitable solutions for residential, commercial and operational needs.
              </p>
              <a href="#energy-services" className="energy-text-link">
                Discover our capabilities <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="energy-services section-padding" id="energy-services">
          <div className="energy-container">
            <div className="energy-section-heading energy-services-heading">
              <span className="energy-label">WHAT WE DO</span>
              <h2>Our energy <span>capabilities.</span></h2>
              <p>Explore the areas in which Elios Energies provides products and solution support.</p>
            </div>
            <div className="energy-categories">
              {categories.map((category) => {
                const CategoryIcon = category.icon;
                return (
                  <article className="energy-category" key={category.number}>
                    <div className="energy-category-head">
                      <div className="energy-category-icon"><CategoryIcon size={29} /></div>
                      <span className="energy-category-number">{category.number}</span>
                    </div>
                    <h3>{category.title}</h3>
                    <p className="energy-category-description">{category.description}</p>
                    <div className="energy-service-list">
                      {category.services.map((service) => {
                        const ServiceIcon = service.icon;
                        return (
                          <div className="energy-service-item" key={service.title}>
                            <div className="energy-service-icon"><ServiceIcon size={19} /></div>
                            <div><h4>{service.title}</h4><p>{service.description}</p></div>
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

        <section className="energy-gallery section-padding">
          <div className="energy-container">
            <div className="energy-gallery-heading">
              <div>
                <span className="energy-label">OUR ENERGY SOLUTIONS</span>
                <h2>Powering possibilities <span>in action.</span></h2>
              </div>
              <p>
                Explore some of the energy areas and solutions covered by Elios Energies.
                Select any image to view it in a larger format.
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
                    <span className="energy-gallery-view">View image <ArrowUpRight size={16} /></span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="energy-process section-padding">
          <div className="energy-container">
            <div className="energy-section-heading energy-approach-heading">
              <span className="energy-label">HOW WE WORK</span>
              <h2>A clear approach to <span>energy solutions.</span></h2>
              <p>We focus on understanding requirements and coordinating the right next steps.</p>
            </div>
            <div className="energy-process-grid">
              {process.map((step) => {
                const StepIcon = step.icon;
                return (
                  <article className="energy-process-card" key={step.number}>
                    <span className="energy-process-number">{step.number}</span>
                    <div className="energy-process-icon"><StepIcon size={25} /></div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="energy-benefits section-padding">
          <div className="energy-container energy-benefits-inner">
            <div>
              <span className="energy-label">THE ELIOS APPROACH</span>
              <h2>Focused on reliability, <span>responsibility and service.</span></h2>
              <p>We value clear communication, practical recommendations and dependable coordination throughout the customer journey.</p>
            </div>
            <div className="energy-benefit-points">
              <div><ShieldCheck size={22} /><span>Responsible solution coordination</span></div>
              <div><CheckCircle2 size={22} /><span>Customer-focused requirements assessment</span></div>
              <div><Leaf size={22} /><span>Interest in practical energy options</span></div>
            </div>
          </div>
        </section>

        <section className="energy-cta">
          <div className="energy-container energy-cta-inner">
            <div>
              <span className="energy-label">LET'S POWER WHAT'S NEXT</span>
              <h2>Looking for an energy solution?</h2>
              <p>Share your requirements with the Elios Energies team.</p>
            </div>
            <Link to="/contact" className="energy-primary-btn">Contact Elios <ArrowUpRight size={18} /></Link>
          </div>
        </section>

        <section className="energy-contact section-padding" id="energy-contact">
          <div className="energy-container">
            <div className="energy-contact-heading">
              <span className="energy-label">GET IN TOUCH</span>
              <h2>Let's start a conversation <span>about energy.</span></h2>
              <p>Have a project, supply requirement or question? Send the Elios Energies team an inquiry.</p>
            </div>

            <div className="energy-contact-layout">
              <aside className="energy-contact-info">
                <span className="energy-contact-kicker">CONTACT ELIOS ENERGIES</span>
                <h3>Let's discuss your <span>energy needs.</span></h3>
                <p>
                  Get in touch with our team to discuss solar, petroleum, lubricant
                  or backup power requirements. We would be glad to hear from you.
                </p>
                <div className="energy-contact-details">
                  <div className="energy-contact-detail">
                    <span className="energy-contact-detail-icon"><Mail size={19} /></span>
                    <div><small>EMAIL ADDRESS</small><strong>energy@eliosgroups.com</strong></div>
                  </div>
                  <div className="energy-contact-detail">
                    <span className="energy-contact-detail-icon"><Phone size={19} /></span>
                    <div><small>PHONE NUMBER</small><strong>+255 669 088 273</strong></div>
                  </div>
                  <div className="energy-contact-detail">
                    <span className="energy-contact-detail-icon"><Building2 size={19} /></span>
                    <div><small>P.O. BOX</small><strong>P.O Box 35777</strong></div>
                  </div>
                  <div className="energy-contact-detail">
                    <span className="energy-contact-detail-icon"><MapPin size={19} /></span>
                    <div><small>LOCATION</small><strong>Dar es Salaam, Ubungo, Tanzania</strong></div>
                  </div>
                </div>
                <div className="energy-contact-note">
                  <Sun size={20} />
                  <span>Powering homes, businesses and operational needs with practical energy solutions.</span>
                </div>
              </aside>

              <div className="energy-contact-form-wrapper">
                <div className="energy-form-heading">
                  <span>ENERGY INQUIRY</span>
                  <h3>Tell us about your requirement</h3>
                  <p>Complete the form below and your email application will open with the inquiry details.</p>
                </div>

                <form
                  className="energy-contact-form"
                  action="mailto:energy@eliosgroups.com"
                  method="post"
                  encType="text/plain"
                >
                  <div className="energy-form-row">
                    <label>Full Name<input type="text" name="Full Name" placeholder="Your full name" required /></label>
                    <label>Company / Organisation<input type="text" name="Company" placeholder="Company name" /></label>
                  </div>
                  <div className="energy-form-row">
                    <label>Email Address<input type="email" name="Email" placeholder="name@example.com" required /></label>
                    <label>Phone Number<input type="tel" name="Phone" placeholder="+255 ..." required /></label>
                  </div>
                  <div className="energy-form-row">
                    <label>
                      Energy Service
                      <select name="Energy Service" defaultValue="" required>
                        <option value="" disabled>Select an energy service</option>
                        <option>Solar Energy Solutions</option>
                        <option>Petroleum and Lubricant Products</option>
                        <option>Backup Power and Energy Solutions</option>
                        <option>Other Energy Requirement</option>
                      </select>
                    </label>
                    <label>Subject<input type="text" name="Subject" placeholder="Inquiry subject" required /></label>
                  </div>
                  <label className="energy-message-label">
                    Your Message
                    <textarea name="Message" rows="5" placeholder="Tell us about your project, location or energy requirements..." required />
                  </label>
                  <button type="submit" className="energy-submit-btn">Send Inquiry <Send size={17} /></button>
                </form>
                <p className="energy-form-disclaimer">This form uses your device's default email application. It is not connected to a website database.</p>
              </div>
            </div>
          </div>
        </section>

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
              onClick={(event) => { event.stopPropagation(); showPreviousImage(); }}
            >
              <ChevronLeft size={28} />
            </button>
            <figure className="energy-lightbox-content" onClick={(event) => event.stopPropagation()}>
              <img src={gallery[selectedGalleryItem].image} alt={gallery[selectedGalleryItem].title} />
              <figcaption>
                <span>{gallery[selectedGalleryItem].category}</span>
                <h3>{gallery[selectedGalleryItem].title}</h3>
                <p>{gallery[selectedGalleryItem].description}</p>
                <small>{selectedGalleryItem + 1} / {gallery.length}</small>
              </figcaption>
            </figure>
            <button
              className="energy-lightbox-nav energy-lightbox-next"
              type="button"
              aria-label="Next image"
              onClick={(event) => { event.stopPropagation(); showNextImage(); }}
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
