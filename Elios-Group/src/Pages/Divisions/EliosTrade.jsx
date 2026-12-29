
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
  ChevronRight,
  Sprout,
  Wheat,
  BookOpen,
  Globe,
  ShoppingBasket,
  Building2,
  ClipboardCheck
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

const categories = [
  {
    number: "01",
    title: "Office Supplies and Stationery",
    description:
      "Essential workplace products that help businesses and institutions maintain organised, efficient and productive working environments.",
    icon: BriefcaseBusiness,
    services: [
      {
        icon: ClipboardList,
        title: "Stationery and Paper Products",
        description:
          "Printing paper, notebooks, files, folders, envelopes, pens and everyday office essentials."
      },
      {
        icon: Printer,
        title: "Printing Consumables",
        description:
          "Printer toner, ink cartridges, labels, ribbons and related printing supplies."
      },
      {
        icon: Armchair,
        title: "Office Furniture",
        description:
          "Desks, chairs, filing cabinets, shelving, workstations and reception furniture."
      },
      {
        icon: Coffee,
        title: "Pantry and Cleaning Supplies",
        description:
          "Tea, coffee, workplace consumables, hygiene products, detergents and janitorial items."
      },
      {
        icon: Package,
        title: "Branded and Promotional Items",
        description:
          "Corporate gifts, uniforms, promotional materials and branded stationery."
      }
    ]
  },
  {
    number: "02",
    title: "Industrial and Engineering Supplies",
    description:
      "Sourcing tools, equipment, components and materials that support industrial, engineering and technical operations.",
    icon: Wrench,
    services: [
      {
        icon: Settings,
        title: "Tools and Equipment",
        description:
          "Hand tools, power tools, measuring instruments and workshop equipment."
      },
      {
        icon: Zap,
        title: "Electrical Supplies",
        description:
          "Cables, sockets, switchgear, lighting, motors and electrical protection devices."
      },
      {
        icon: Cog,
        title: "Mechanical Spares and Fasteners",
        description:
          "Bearings, belts, pumps, valves, hoses, nuts, bolts and mechanical fittings."
      },
      {
        icon: Hammer,
        title: "Welding and Fabrication Materials",
        description:
          "Welding electrodes, gases, steel sections, plates, pipes and fabrication supplies."
      },
      {
        icon: Droplets,
        title: "Lubricants and Industrial Chemicals",
        description:
          "Industrial oils, greases, solvents and selected cleaning and maintenance chemicals."
      }
    ]
  },
  {
    number: "03",
    title: "Construction and Building Materials",
    description:
      "Building products and project materials for construction, renovation, infrastructure and property development requirements.",
    icon: Construction,
    services: [
      {
        icon: Construction,
        title: "Structural Materials",
        description:
          "Cement, steel bars, roofing sheets, timber, blocks and other structural materials."
      },
      {
        icon: Paintbrush,
        title: "Finishing Materials",
        description:
          "Tiles, paints, ceiling materials, doors, windows and sanitary ware."
      },
      {
        icon: DoorOpen,
        title: "Hardware and Fittings",
        description:
          "Locks, hinges, ironmongery, fixtures and general site installation consumables."
      },
      {
        icon: Boxes,
        title: "Bulk Project Supply",
        description:
          "Coordinated sourcing and delivery of construction materials based on project requirements and bills of quantities."
      }
    ]
  },
  {
    number: "04",
    title: "Safety, Health and Protective Equipment",
    description:
      "Workplace safety products and protective supplies that support responsible working environments across different sectors.",
    icon: HardHat,
    services: [
      {
        icon: ShieldCheck,
        title: "Personal Protective Equipment",
        description:
          "Safety helmets, boots, gloves, goggles, reflective vests, masks and protective overalls."
      },
      {
        icon: PackageCheck,
        title: "Fire Safety Equipment",
        description:
          "Fire extinguishers, fire blankets, hose reels and related fire-safety accessories."
      },
      {
        icon: CheckCircle2,
        title: "First Aid and Medical Consumables",
        description:
          "First-aid kits, sanitisers, protective gloves and basic workplace medical supplies."
      },
      {
        icon: BadgeCheck,
        title: "Workplace Safety Equipment",
        description:
          "Safety signs, barriers, spill kits, emergency lighting and workplace safety accessories."
      }
    ]
  },
  {
    number: "05",
    title: "Institutional and General Supplies",
    description:
      "A broad range of products for educational institutions, public organisations, businesses and other institutional requirements.",
    icon: Building2,
    services: [
      {
        icon: BookOpen,
        title: "Educational Materials",
        description:
          "Learning materials, educational stationery, teaching resources and school consumables."
      },
      {
        icon: ShoppingBasket,
        title: "Food and Household Products",
        description:
          "Selected food products, household goods and general institutional consumables."
      },
      {
        icon: Package,
        title: "Cleaning and Hygiene Products",
        description:
          "Cleaning materials, hygiene supplies and general facility maintenance products."
      },
      {
        icon: Armchair,
        title: "Institutional Furniture",
        description:
          "Furniture and equipment for offices, schools, institutions and shared facilities."
      }
    ]
  },
  {
    number: "06",
    title: "Agricultural Inputs and Supplies",
    description:
      "Agricultural products and equipment intended to support farming activities and related operational requirements.",
    icon: Sprout,
    services: [
      {
        icon: Wheat,
        title: "Seeds and Fertilisers",
        description:
          "Agricultural seeds, fertilisers and selected farming inputs."
      },
      {
        icon: Settings,
        title: "Farming Tools and Equipment",
        description:
          "Farm tools, agricultural equipment and general farming accessories."
      },
      {
        icon: Droplets,
        title: "Irrigation Equipment",
        description:
          "Irrigation materials, water distribution equipment and related accessories."
      },
      {
        icon: Sprout,
        title: "Animal Feeds",
        description:
          "Animal feed products and selected agricultural consumables."
      }
    ]
  },
  {
    number: "07",
    title: "Procurement, Logistics and Trade Services",
    description:
      "Coordinated sourcing, purchasing, supply management and distribution solutions designed around customer specifications.",
    icon: Truck,
    services: [
      {
        icon: Search,
        title: "General Trading and Sourcing",
        description:
          "Wholesale, retail, import and export sourcing for general and specialised product requirements."
      },
      {
        icon: FileCheck,
        title: "Tender and Bulk Supply",
        description:
          "Quotation preparation and supply coordination for corporate, institutional and tender-based requirements."
      },
      {
        icon: ClipboardCheck,
        title: "Procurement Support",
        description:
          "Supplier sourcing, purchasing coordination, inventory control and contract supply management."
      },
      {
        icon: Warehouse,
        title: "Warehousing and Distribution",
        description:
          "Storage, inventory handling, packaging and coordinated distribution to offices, project sites and other destinations."
      },
      {
        icon: Route,
        title: "Transport and Delivery",
        description:
          "Delivery coordination directly or through suitable contracted logistics providers."
      },
      {
        icon: Headset,
        title: "After-Sales Support",
        description:
          "Order follow-up, warranty coordination, returns and customer support relating to supplied products."
      }
    ]
  },
  {
    number: "08",
    title: "Agency and Distribution Services",
    description:
      "Trade representation and distribution opportunities connecting manufacturers, suppliers and customers.",
    icon: Handshake,
    services: [
      {
        icon: Globe,
        title: "Supplier Representation",
        description:
          "Agency and representation opportunities for eligible local and international manufacturers and suppliers."
      },
      {
        icon: PackageCheck,
        title: "Product Distribution",
        description:
          "Distribution and supply coordination for products based on agreed commercial arrangements."
      },
      {
        icon: Handshake,
        title: "Business Partnerships",
        description:
          "Commercial cooperation, distributorship arrangements and mutually beneficial supply relationships."
      }
    ]
  }
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We review your product specifications, quantities, budget considerations, timelines and delivery requirements.",
    icon: Search
  },
  {
    number: "02",
    title: "Source and Quote",
    description:
      "We identify suitable products and sourcing options, then prepare a clear quotation for your review.",
    icon: Package
  },
  {
    number: "03",
    title: "Confirm and Order",
    description:
      "Following approval, we coordinate the procurement details and communicate expected supply timelines.",
    icon: ClipboardCheck
  },
  {
    number: "04",
    title: "Quality Check and Deliver",
    description:
      "We coordinate product checks against the agreed specifications and arrange delivery to the agreed location.",
    icon: Truck
  },
  {
    number: "05",
    title: "Support",
    description:
      "We provide order follow-up and coordinate relevant after-sales support, returns and warranty queries.",
    icon: Headset
  }
];

const gallery = [
  {
    image: officeImage,
    category: "OFFICE SUPPLIES",
    title: "Office Supplies and Stationery",
    description:
      "Workplace essentials, office furniture and stationery products."
  },
  {
    image: industrialImage,
    category: "INDUSTRIAL SUPPLIES",
    title: "Industrial and Engineering",
    description:
      "Tools, equipment and materials for technical operations."
  },
  {
    image: constructionImage,
    category: "CONSTRUCTION",
    title: "Building Materials",
    description:
      "Materials and products for construction and development projects."
  },
  {
    image: safetyImage,
    category: "SAFETY EQUIPMENT",
    title: "Health and Workplace Safety",
    description:
      "Protective equipment and safety products for the workplace."
  },
  {
    image: logisticsImage,
    category: "PROCUREMENT AND LOGISTICS",
    title: "Procurement Solutions",
    description:
      "Coordinated sourcing, procurement and delivery services."
  },
  {
    image: warehouseImage,
    category: "SUPPLY AND DISTRIBUTION",
    title: "Warehousing and Distribution",
    description:
      "Organised supply handling, storage and distribution solutions."
  }
];

function EliosTrade() {
  const [selectedImage, setSelectedImage] = useState(null);

  // FORM SUBMISSION STATES
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // TRADE CONTACT FORM SUBMISSION
  const handleTradeSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitted(false);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("Full Name")?.trim(),
      email: formData.get("Email")?.trim(),
      phone: formData.get("Phone Number")?.trim(),
      division: "trade",
      subject:
        formData.get("Subject")?.trim() ||
        formData.get("Supply Category"),
      message: [
        `Company / Organisation: ${formData.get("Company") || "Not provided"}`,
        `Supply Category: ${formData.get("Supply Category")}`,
        "",
        "Product Specifications / Requirements:",
        formData.get("Requirements")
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
            "Unable to send your supply inquiry. Please try again."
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

        {/* HERO */}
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

            <span className="trade-eyebrow">
              ELIOS TRADE AND SUPPLIES
            </span>

            <h1>
              Supplying What
              <br />
              <span>Moves Business Forward.</span>
            </h1>

            <p>
              Your procurement and supply partner for quality products,
              industrial materials, institutional requirements and
              coordinated trade solutions.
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
              <span>General Trading</span>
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
                One dependable partner for
                <span> diverse supply needs.</span>
              </h2>
            </div>

            <div className="trade-intro-text">
              <p>
                ELIOS Trade and Supplies sources, distributes and delivers
                a broad range of products for businesses, government
                institutions, contractors, non-profit organisations and
                industrial operators.
              </p>

              <p>
                Our approach is centred on understanding customer
                requirements, identifying suitable sourcing options and
                coordinating procurement and delivery through a structured
                and transparent process.
              </p>

              <p>
                From everyday office essentials to specialised industrial
                materials, institutional products and agricultural inputs,
                we aim to simplify supply requirements through one
                coordinated business partner.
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
                We support a wide range of procurement needs, from routine
                workplace consumables to specialised industrial products,
                project materials and distribution requirements.
              </p>
            </div>

            <div className="trade-category-list">
              {categories.map((category) => {
                const CategoryIcon = category.icon;

                return (
                  <article
                    className="trade-category"
                    key={category.number}
                  >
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

        {/* GALLERY */}
        <section className="trade-gallery section-padding">
          <div className="trade-container">
            <div className="trade-gallery-heading">
              <div>
                <span className="trade-label">
                  OUR SUPPLY CATEGORIES
                </span>

                <h2>
                  Trade and Supplies
                  <span> Gallery</span>
                </h2>
              </div>

              <p>
                Explore visual representations of the product categories
                and supply areas covered by ELIOS Trade and Supplies.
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
              type="button"
              className="trade-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image viewer"
            >
              <X size={27} />
            </button>

            <button
              type="button"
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
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
              />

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
              type="button"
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
              <span className="trade-label">OUR APPROACH</span>

              <h2>
                A structured process from request
                <span> to delivery.</span>
              </h2>

              <p>
                Every supply request is organised around your specifications,
                approval process, quality requirements and delivery priorities.
              </p>
            </div>

            <div className="trade-process-grid">
              {process.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="trade-process-card"
                    key={item.number}
                  >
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
                Procurement made more
                <span> coordinated and dependable.</span>
              </h2>

              <p className="trade-benefits-description">
                We seek to simplify the purchasing process by coordinating
                sourcing, product requirements and supply arrangements
                around each customer's needs.
              </p>
            </div>

            <div className="trade-benefits-list">
              <div>
                <CheckCircle2 size={20} />
                Sourcing aligned with customer specifications
              </div>

              <div>
                <CheckCircle2 size={20} />
                Multiple product categories under one partner
              </div>

              <div>
                <CheckCircle2 size={20} />
                Clear quotations and procurement coordination
              </div>

              <div>
                <CheckCircle2 size={20} />
                Product checks against agreed requirements
              </div>

              <div>
                <CheckCircle2 size={20} />
                Coordinated warehousing and delivery arrangements
              </div>

              <div>
                <CheckCircle2 size={20} />
                Order follow-up and after-sales support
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
                with ELIOS Trade and Supplies.
              </p>
            </div>

            <a href="#trade-contact" className="trade-cta-btn">
              Request a Discussion
              <ArrowUpRight size={19} />
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section
          className="trade-contact section-padding"
          id="trade-contact"
        >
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
                  From office essentials to industrial equipment,
                  agricultural inputs and project materials, we are ready
                  to understand your requirements and coordinate suitable
                  supply solutions.
                </p>

                <div className="trade-contact-services">
                  <div>
                    <span><Package size={20} /></span>
                    Office and Institutional Supplies
                  </div>

                  <div>
                    <span><Wrench size={20} /></span>
                    Industrial and Engineering Products
                  </div>

                  <div>
                    <span><Sprout size={20} /></span>
                    Agricultural Inputs
                  </div>

                  <div>
                    <span><HardHat size={20} /></span>
                    Safety and Protective Equipment
                  </div>

                  <div>
                    <span><Truck size={20} /></span>
                    Procurement and Logistics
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
                      <small>TRADE DIVISION PHONE</small>
                      <a href="tel:+255669088272">
                        +255 669 088 272
                      </a>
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
                  onSubmit={handleTradeSubmit}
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
                      <option>Institutional and General Supplies</option>
                      <option>Agricultural Inputs and Supplies</option>
                      <option>Procurement and Logistics</option>
                      <option>Agency and Distribution</option>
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

                  {/* SUCCESS MESSAGE */}
                  {submitted && (
                    <div
                      className="trade-form-success"
                      role="status"
                    >
                      <CheckCircle2 size={19} />
                      <span>
                        Your supply inquiry has been submitted successfully.
                        Our team will contact you soon.
                      </span>
                    </div>
                  )}

                  {/* ERROR MESSAGE */}
                  {errorMessage && (
                    <div
                      className="trade-form-error"
                      role="alert"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="trade-form-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Sending Inquiry..."
                      : "Send Supply Inquiry"}

                    {!isSubmitting && <ArrowRight size={19} />}
                  </button>

                  <p className="trade-form-note">
                    By submitting this inquiry, you agree to be contacted
                    by the ELIOS Trade and Supplies team regarding your request.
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
