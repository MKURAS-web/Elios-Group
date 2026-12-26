
import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  ArrowRight,
  BriefcaseBusiness,
  ClipboardList,
  Package,
  Truck,
  Wrench,
  HardHat,
  ShieldCheck,
  Printer,
  Armchair,
  Coffee,
  Settings,
  Hammer,
  Zap,
  Cog,
  Droplets,
  Construction,
  Paintbrush,
  DoorOpen,
  Boxes,
  Warehouse,
  FileCheck,
  Handshake,
  Search,
  BadgeCheck,
  Headset,
  CheckCircle2,
  Route,
  PackageCheck,
  Mail,
  Phone,
  MapPin,
  FileText,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import officeImage from "../../assets/images/trade-gallery/office.jpg";
import industrialImage from "../../assets/images/trade-gallery/industry.jpg";
import constructionImage from "../../assets/images/trade-gallery/construction.jpg";
import safetyImage from "../../assets/images/trade-gallery/safety.jpg";
import logisticsImage from "../../assets/images/trade-gallery/logistics.jpg";
import warehouseImage from "../../assets/images/trade-gallery/warehouse.jpg";

import "./EliosTrade.css";

function EliosTrade() {
  const [selectedImage, setSelectedImage] = useState(null);

  // SCROLL REVEAL
  useEffect(() => {
    const elements = document.querySelectorAll(`
      .trade-intro-grid > *,
      .trade-services-heading > *,
      .trade-category,
      .trade-gallery-heading > *,
      .trade-gallery-item,
      .trade-approach-heading,
      .trade-process-card,
      .trade-benefits-inner > *,
      .trade-cta-inner > *,
      .trade-contact-heading > *,
      .trade-contact-layout > *
    `);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );

    elements.forEach((element, index) => {
      element.classList.add("trade-reveal");
      element.style.setProperty(
        "--trade-reveal-delay",
        `${(index % 4) * 90}ms`
      );
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // LIGHTBOX KEYBOARD AND SCROLL CONTROL
  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedImage((current) => {
          const nextIndex = (current.index + 1) % gallery.length;
          return { ...gallery[nextIndex], index: nextIndex };
        });
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) => {
          const previousIndex =
            (current.index - 1 + gallery.length) % gallery.length;

          return {
            ...gallery[previousIndex],
            index: previousIndex
          };
        });
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  const categories = [
    {
      number: "01",
      title: "Office Supplies and Stationery",
      description:
        "Essential workplace products that help teams stay organised, equipped and productive.",
      icon: BriefcaseBusiness,
      services: [
        { icon: ClipboardList, title: "Stationery and Paper Products", description: "Writing materials, notebooks, files, folders, paper and everyday office essentials." },
        { icon: Printer, title: "Printing Consumables", description: "Printer cartridges, toner, ink, labels and related printing supplies." },
        { icon: Armchair, title: "Office Furniture", description: "Desks, chairs, cabinets, workstations and practical office furnishings." },
        { icon: Coffee, title: "Pantry and Office Consumables", description: "Workplace pantry items, hygiene products and routine office consumables." },
        { icon: Package, title: "Branded and Promotional Items", description: "Branded stationery, corporate gifts and promotional merchandise." }
      ]
    },
    {
      number: "02",
      title: "Industrial and Engineering Supplies",
      description:
        "Sourcing equipment, components and materials that support industrial and technical operations.",
      icon: Wrench,
      services: [
        { icon: Settings, title: "Tools and Equipment", description: "Hand tools, power tools, workshop equipment and operational supplies." },
        { icon: Zap, title: "Electrical Supplies", description: "Electrical accessories, cables, fittings, switches and installation materials." },
        { icon: Cog, title: "Mechanical Spares and Fasteners", description: "Mechanical components, bearings, bolts, nuts, fasteners and replacement parts." },
        { icon: Hammer, title: "Welding and Fabrication Materials", description: "Welding consumables, fabrication materials and related workshop supplies." },
        { icon: Droplets, title: "Lubricants and Industrial Chemicals", description: "Lubricants, oils and selected industrial chemical products." }
      ]
    },
    {
      number: "03",
      title: "Construction and Building Materials",
      description:
        "Materials and project supplies for construction, renovation and property development requirements.",
      icon: Construction,
      services: [
        { icon: Construction, title: "Structural Materials", description: "Selected structural and general building materials for project requirements." },
        { icon: Paintbrush, title: "Finishing Materials", description: "Finishing products and materials for interior and exterior works." },
        { icon: DoorOpen, title: "Hardware Items", description: "Building hardware, fittings, fixtures and installation accessories." },
        { icon: Boxes, title: "Bulk Project Supply", description: "Coordinated sourcing and supply of materials based on project schedules and requirements." }
      ]
    },
    {
      number: "04",
      title: "Safety, Health and Protective Equipment",
      description:
        "Workplace safety products that support safer working environments across different sectors.",
      icon: HardHat,
      services: [
        { icon: ShieldCheck, title: "Personal Protective Equipment", description: "Safety helmets, gloves, protective clothing, footwear, eye and hearing protection." },
        { icon: PackageCheck, title: "Fire Safety Equipment", description: "Fire extinguishers, fire blankets and related fire-safety products." },
        { icon: CheckCircle2, title: "First Aid and Medical Consumables", description: "First-aid kits, basic medical consumables and workplace emergency supplies." },
        { icon: BadgeCheck, title: "Workplace Safety Signage and Equipment", description: "Warning signs, safety notices, barriers and workplace safety accessories." }
      ]
    },
    {
      number: "05",
      title: "Procurement, Logistics and Trade Services",
      description:
        "A coordinated approach to sourcing, procurement and distribution to help customers obtain the supplies they need.",
      icon: Truck,
      services: [
        { icon: Search, title: "General Trading and Sourcing", description: "Product identification, supplier sourcing and procurement support based on customer specifications." },
        { icon: FileCheck, title: "Tender and Bulk Supply", description: "Support for tender-based requirements, quotations and bulk supply orders." },
        { icon: Handshake, title: "Framework agreements and Managed Supply", description: "Supply arrangements designed around recurring organisational requirements." },
        { icon: Warehouse, title: "Warehousing and Distribution", description: "Coordinated handling, storage and distribution planning for supplied goods." },
        { icon: Headset, title: "After-Sales Support", description: "Order follow-up and customer support to help address supply-related queries." }
      ]
    }
  ];

  const process = [
    { number: "01", title: "Understand", description: "We clarify your specifications, quantities, timelines and delivery requirements.", icon: Search },
    { number: "02", title: "Source", description: "We identify suitable products and sourcing options for your requirements.", icon: Package },
    { number: "03", title: "Coordinate", description: "We manage procurement details and coordinate supply arrangements.", icon: Route },
    { number: "04", title: "Deliver", description: "We coordinate delivery and keep communication clear throughout the process.", icon: Truck },
    { number: "05", title: "Support", description: "We remain available for follow-up and after-sales assistance.", icon: Headset }
  ];

  // TRADE GALLERY
  const gallery = [
    {
      image: officeImage,
      category: "OFFICE SUPPLIES",
      title: "Office Supplies & Stationery",
      description: "Workplace essentials, office furniture and stationery products."
    },
    {
      image: industrialImage,
      category: "INDUSTRIAL SUPPLIES",
      title: "Industrial & Engineering",
      description: "Tools, equipment and materials for technical operations."
    },
    {
      image: constructionImage,
      category: "CONSTRUCTION",
      title: "Building Materials",
      description: "Materials and products for construction and development projects."
    },
    {
      image: safetyImage,
      category: "SAFETY EQUIPMENT",
      title: "Health & Workplace Safety",
      description: "Protective equipment and safety products for the workplace."
    },
    {
      image: logisticsImage,
      category: "PROCUREMENT & LOGISTICS",
      title: "Procurement Solutions",
      description: "Coordinated sourcing, procurement and delivery services."
    },
    {
      image: warehouseImage,
      category: "SUPPLY & DISTRIBUTION",
      title: "Warehousing & Distribution",
      description: "Organised supply handling and distribution solutions."
    }
  ];

  const openImage = (item, index) => {
    setSelectedImage({ ...item, index });
  };

  const showNextImage = () => {
    setSelectedImage((current) => {
      const nextIndex = (current.index + 1) % gallery.length;
      return { ...gallery[nextIndex], index: nextIndex };
    });
  };

  const showPreviousImage = () => {
    setSelectedImage((current) => {
      const previousIndex =
        (current.index - 1 + gallery.length) % gallery.length;

      return { ...gallery[previousIndex], index: previousIndex };
    });
  };

  return (
    <>
      <Navbar />

      <main className="trade-page">

        {/* HERO - ORIGINAL DESIGN PRESERVED */}
        <section className="trade-hero">
          <div className="trade-hero-pattern" />
          <div className="trade-hero-orb trade-orb-one" />
          <div className="trade-hero-orb trade-orb-two" />

          <div className="trade-container trade-hero-content">
            <div className="trade-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Our Portfolio</span>
              <span>/</span>
              <strong>Trade and Supplies</strong>
            </div>

            <span className="trade-eyebrow">ELIOS TRADE AND SUPPLY</span>

            <h1>
              Supplying What
              <br />
              <span>Moves Business Forward.</span>
            </h1>

            <p>
              Reliable sourcing, quality supplies and coordinated procurement
              solutions for offices, industries and development projects.
            </p>

            <div className="trade-hero-actions">
              <a href="#trade-services" className="trade-primary-btn">
                Explore Our Supplies <ArrowUpRight size={18} />
              </a>

              <a href="#trade-contact" className="trade-secondary-btn">
                Talk to Our Team <ArrowRight size={18} />
              </a>
            </div>

            <div className="trade-hero-tags">
              <span>Procurement</span>
              <span>Industrial Supplies</span>
              <span>Logistics</span>
            </div>
          </div>

          <div className="trade-hero-visual" aria-hidden="true">
            <div className="trade-visual-ring ring-one" />
            <div className="trade-visual-ring ring-two" />
            <div className="trade-visual-icon">
              <PackageCheck size={82} strokeWidth={1.1} />
            </div>
            <div className="trade-floating-card floating-card-top">
              <Package size={19} />
              <span>Quality Supplies</span>
            </div>
            <div className="trade-floating-card floating-card-bottom">
              <Truck size={19} />
              <span>Coordinated Delivery</span>
            </div>
          </div>

          <div className="trade-rainbow-line" />
        </section>

        {/* INTRODUCTION */}
        <section className="trade-intro section-padding">
          <div className="trade-container trade-intro-grid">
            <div className="trade-section-heading">
              <span className="trade-label">ABOUT THE DIVISION</span>
              <h2>
                Dependable supply solutions for
                <span> everyday operations.</span>
              </h2>
            </div>

            <div className="trade-intro-text">
              <p>
                Elios Trade and Supplies provides sourcing and supply solutions
                across office, industrial, engineering, construction and safety
                product categories.
              </p>

              <p>
                We focus on understanding customer requirements, coordinating
                suitable supply options and supporting procurement processes
                with clear communication and dependable service.
              </p>

              <a href="#trade-services" className="trade-text-link">
                Discover our capabilities
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          className="trade-services section-padding"
          id="trade-services"
        >
          <div className="trade-container">
            <div className="trade-services-heading trade-section-heading">
              <div>
                <span className="trade-label">WHAT WE SUPPLY</span>
                <h2>
                  Our Trade
                  <span> and Supply Solutions</span>
                </h2>
              </div>

              <p>
                From everyday office essentials to specialised industrial and
                project materials, we support a broad range of supply requirements.
              </p>
            </div>

            <div className="trade-category-list">
              {categories.map((category) => {
                const CategoryIcon = category.icon;

                return (
                  <article className="trade-category" key={category.number}>
                    <div className="trade-category-heading">
                      <span className="trade-category-number">
                        {category.number}
                      </span>

                      <div className="trade-category-icon">
                        <CategoryIcon size={27} />
                      </div>

                      <div className="trade-category-title">
                        <h3>{category.title}</h3>
                        <p>{category.description}</p>
                      </div>
                    </div>

                    <div className="trade-service-grid">
                      {category.services.map((service, index) => {
                        const ServiceIcon = service.icon;

                        return (
                          <div
                            className="trade-service-card"
                            key={`${category.number}-${index}`}
                          >
                            <div className="trade-service-icon">
                              <ServiceIcon size={21} />
                            </div>

                            <h4>{service.title}</h4>
                            <p>{service.description}</p>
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

        {/* TRADE GALLERY */}
        <section className="trade-gallery section-padding">
          <div className="trade-container">
            <div className="trade-gallery-heading">
              <div>
                <span className="trade-label">
                  OUR SUPPLIES IN ACTION
                </span>

                <h2>
                  Trade & Supplies
                  <span> Gallery</span>
                </h2>
              </div>

              <p>
                Explore some of the product categories and supply solutions
                that support businesses, industries and development projects.
              </p>
            </div>

            <div className="trade-gallery-grid">
              {gallery.map((item, index) => (
                <button
                  type="button"
                  className={`trade-gallery-item trade-gallery-item-${index + 1}`}
                  key={item.title}
                  onClick={() => openImage(item, index)}
                  aria-label={`View ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className="trade-gallery-overlay">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <div className="trade-gallery-view">
                      <ArrowUpRight size={21} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* IMAGE LIGHTBOX */}
        {selectedImage && (
          <div
            className="trade-lightbox"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              className="trade-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image viewer"
            >
              <X size={27} />
            </button>

            <button
              className="trade-lightbox-arrow trade-lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPreviousImage();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            <div
              className="trade-lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.image} alt={selectedImage.title} />

              <div className="trade-lightbox-caption">
                <span>{selectedImage.category}</span>
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
                <small>
                  {selectedImage.index + 1} / {gallery.length}
                </small>
              </div>
            </div>

            <button
              className="trade-lightbox-arrow trade-lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNextImage();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        )}

        {/* OUR PROCESS */}
        <section className="trade-process section-padding">
          <div className="trade-container">
            <div className="trade-approach-heading">
              <span className="trade-label">HOW WE WORK</span>
              <h2>
                A clear process from request
                <span> to delivery.</span>
              </h2>
              <p>
                We organise each supply request around your specifications,
                timelines and operational priorities.
              </p>
            </div>

            <div className="trade-process-grid">
              {process.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="trade-process-card" key={item.number}>
                    <div className="trade-process-top">
                      <span>{item.number}</span>
                      <Icon size={25} />
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="trade-benefits section-padding">
          <div className="trade-container trade-benefits-inner">
            <div>
              <span className="trade-label">THE VALUE WE DELIVER</span>
              <h2>
                Supply partnerships built around
                <span> your requirements.</span>
              </h2>
            </div>

            <div className="trade-benefits-list">
              <div>
                <CheckCircle2 size={20} />
                Sourcing aligned with your specifications
              </div>
              <div>
                <CheckCircle2 size={20} />
                Multiple product categories in one place
              </div>
              <div>
                <CheckCircle2 size={20} />
                Coordinated procurement and logistics
              </div>
              <div>
                <CheckCircle2 size={20} />
                Clear communication and follow-up support
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="trade-cta">
          <div className="trade-container trade-cta-inner">
            <div>
              <span>LET'S SUPPORT YOUR NEXT REQUIREMENT</span>

              <h2>
                Looking for a reliable
                <br />
                supply partner?
              </h2>

              <p>
                Share your product specifications or procurement requirements
                with Elios Trade and Supplies.
              </p>
            </div>

            <a href="#trade-contact" className="trade-cta-btn">
              Request a Discussion
              <ArrowUpRight size={19} />
            </a>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="trade-contact section-padding" id="trade-contact">
          <div className="trade-container">
            <div className="trade-contact-heading">
              <span className="trade-label">GET IN TOUCH</span>

              <h2>
                Let's Discuss Your
                <span> Supply Requirements.</span>
              </h2>

              <p>
                Looking for products, procurement support or a dependable
                supply partner? Send us your requirements and our team will
                be glad to assist.
              </p>
            </div>

            <div className="trade-contact-layout">

              {/* CONTACT INFORMATION */}
              <div className="trade-contact-info">
                <span className="trade-contact-tag">
                  ELIOS TRADE AND SUPPLIES
                </span>

                <h3>
                  Let's find the right
                  <span> supply solution.</span>
                </h3>

                <p className="trade-contact-description">
                  From office essentials to industrial equipment and project
                  materials, we are ready to understand your requirements
                  and coordinate suitable supply solutions.
                </p>

                <div className="trade-contact-services">
                  <div>
                    <span><Package size={20} /></span>
                    Office & General Supplies
                  </div>

                  <div>
                    <span><Wrench size={20} /></span>
                    Industrial & Engineering Products
                  </div>

                  <div>
                    <span><HardHat size={20} /></span>
                    Safety & Protective Equipment
                  </div>

                  <div>
                    <span><Truck size={20} /></span>
                    Procurement & Logistics
                  </div>
                </div>

                <div className="trade-contact-details">

                  <div className="trade-contact-detail">
                    <span className="trade-contact-detail-icon">
                      <Mail size={20} />
                    </span>
                    <div>
                      <small>EMAIL ADDRESS</small>
                      <a href="mailto:supply@eliosgroups.com">
                        supply@eliosgroups.com
                      </a>
                    </div>
                  </div>

                  <div className="trade-contact-detail">
                    <span className="trade-contact-detail-icon">
                      <Phone size={20} />
                    </span>
                    <div>
                      <small>PHONE NUMBER</small>
                      <span>+255 669 088 272</span>
                    </div>
                  </div>

                  <div className="trade-contact-detail">
                    <span className="trade-contact-detail-icon">
                      <FileText size={20} />
                    </span>
                    <div>
                      <small>P.O. BOX</small>
                      <span>P.O. Box 35777</span>
                    </div>
                  </div>

                  <div className="trade-contact-detail">
                    <span className="trade-contact-detail-icon">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <small>OUR LOCATION</small>
                      <span>Dar es Salaam, Ubungo - UCLAS</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* CONTACT FORM */}
              <div className="trade-contact-form-wrapper">
                <div className="trade-form-heading">
                  <span>SUPPLY INQUIRY</span>
                  <h3>Tell us what you need.</h3>
                  <p>
                    Complete the form below with your product or procurement
                    requirements.
                  </p>
                </div>

                <form
                  className="trade-contact-form"
                  action="mailto:info@eliosgroups.com"
                  method="post"
                  encType="text/plain"
                >
                  <div className="trade-form-row">
                    <div className="trade-form-group">
                      <label htmlFor="trade-name">
                        Full Name <span>*</span>
                      </label>
                      <input
                        type="text"
                        id="trade-name"
                        name="Full Name"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="trade-form-group">
                      <label htmlFor="trade-company">
                        Company / Organisation
                      </label>
                      <input
                        type="text"
                        id="trade-company"
                        name="Company"
                        placeholder="Your company name"
                      />
                    </div>
                  </div>

                  <div className="trade-form-row">
                    <div className="trade-form-group">
                      <label htmlFor="trade-email">
                        Email Address <span>*</span>
                      </label>
                      <input
                        type="email"
                        id="trade-email"
                        name="Email"
                        placeholder="example@company.com"
                        required
                      />
                    </div>

                    <div className="trade-form-group">
                      <label htmlFor="trade-phone">
                        Phone Number <span>*</span>
                      </label>
                      <input
                        type="tel"
                        id="trade-phone"
                        name="Phone Number"
                        placeholder="+255 ..."
                        required
                      />
                    </div>
                  </div>

                  <div className="trade-form-group">
                    <label htmlFor="trade-service">
                      Supply Category <span>*</span>
                    </label>

                    <select
                      id="trade-service"
                      name="Supply Category"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select a supply category
                      </option>
                      <option>Office Supplies and Stationery</option>
                      <option>Industrial and Engineering Supplies</option>
                      <option>Construction and Building Materials</option>
                      <option>Safety, Health and Protective Equipment</option>
                      <option>Procurement and Logistics</option>
                      <option>General Trading and Other Supplies</option>
                    </select>
                  </div>

                  <div className="trade-form-group">
                    <label htmlFor="trade-subject">Subject</label>
                    <input
                      type="text"
                      id="trade-subject"
                      name="Subject"
                      placeholder="What is your inquiry about?"
                    />
                  </div>

                  <div className="trade-form-group">
                    <label htmlFor="trade-message">
                      Product Specifications / Message <span>*</span>
                    </label>
                    <textarea
                      id="trade-message"
                      name="Requirements"
                      rows="5"
                      placeholder="Describe the products, quantities, specifications or procurement requirements..."
                      required
                    />
                  </div>

                  <button type="submit" className="trade-form-submit">
                    Send Supply Inquiry
                    <ArrowRight size={19} />
                  </button>

                  <p className="trade-form-note">
                    By submitting this inquiry, you agree to be contacted
                    by the Elios Trade and Supplies team regarding your request.
                  </p>
                </form>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default EliosTrade;
