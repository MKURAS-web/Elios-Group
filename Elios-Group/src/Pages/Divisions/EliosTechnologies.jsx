
import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  ArrowRight,
  Network,
  Wifi,
  Server,
  Sun,
  PhoneCall,
  ShieldCheck,
  Cctv,
  Fingerprint,
  Flame,
  Radio,
  ScanLine,
  Monitor,
  Printer,
  Headphones,
  HardDrive,
  Cloud,
  Database,
  Lock,
  SearchCheck,
  ClipboardCheck,
  GraduationCap,
  Workflow,
  Code,
  Plug,
  FileText,
  CheckCircle2,
  Lightbulb,
  PenTool,
  Rocket,
  LifeBuoy,
  TrendingUp,
  MapPin,
  Mail,
  X,
  ChevronLeft,
  ChevronRight,
  Globe2
} from "lucide-react";

import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import networkingImage from "../../assets/images/technology-gallery/networking.jpeg";
import serverRoomImage from "../../assets/images/technology-gallery/server-room.jpg";
import cybersecurityImage from "../../assets/images/technology-gallery/cybersecurity.jpeg";
import cctvImage from "../../assets/images/technology-gallery/cctv.jpeg";
import fibreOpticImage from "../../assets/images/technology-gallery/fibre-optic.jpg";
import softwareImage from "../../assets/images/technology-gallery/software.jpg";

import "./EliosTechnologies.css";

function EliosTechnologies() {
  const [selectedImage, setSelectedImage] = useState(null);

  // TECHNOLOGY CONTACT FORM STATES
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // TECHNOLOGY CONTACT FORM SUBMISSION
  const handleTechnologySubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitted(false);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.trim();
    const email = formData.get("email")?.trim();
    const phone = formData.get("phone")?.trim();
    const company = formData.get("company")?.trim();
    const service = formData.get("service")?.trim();
    const subject = formData.get("subject")?.trim();
    const projectDetails = formData.get("message")?.trim();

    const message = `
Service Required: ${service}

Company / Organisation: ${company || "Not provided"}

Project Details:
${projectDetails}
    `.trim();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            division: "technology",
            subject: subject || service,
            message,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Failed to submit your technology inquiry."
        );
      }

      setSubmitted(true);
      form.reset();

    } catch (error) {
      console.error("Technology inquiry error:", error);

      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again later."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  // SCROLL ANIMATIONS
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".technology-intro-grid > *, .technology-services-heading > *, .technology-service-group, .technology-gallery-heading > *, .technology-gallery-item, .technology-approach-heading, .technology-approach-card, .technology-benefits-inner > *, .technology-cta-inner > *, .technology-contact-heading > *, .technology-contact-layout > *"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((element, index) => {
      element.classList.add("reveal-on-scroll");
      element.style.setProperty(
        "--reveal-delay",
        `${(index % 4) * 100}ms`
      );
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // TECHNOLOGY SERVICE GROUPS
  const serviceGroups = [
    {
      number: "01",
      title: "Network and Infrastructure Solutions",
      description:
        "We design, deploy and support reliable, secure and scalable ICT infrastructure that connects people, systems, branches and business operations.",
      icon: Network,
      services: [
        {
          icon: Network,
          title: "Structured Cabling and LAN/WAN Design",
          description:
            "Copper and fibre-optic cabling, patch panels, racks and cable management designed for offices, campuses and industrial facilities."
        },
        {
          icon: Wifi,
          title: "Wireless Network (Wi-Fi) Solutions",
          description:
            "Site surveys, enterprise Wi-Fi design and deployment, centralised management, guest access and high-density wireless coverage."
        },
        {
          icon: Server,
          title: "Data Centre and Server Room Solutions",
          description:
            "Design, construction and upgrades of server rooms, including racks, cooling, power conditioning, UPS and environmental monitoring."
        },
        {
          icon: HardDrive,
          title: "Server, Storage and Virtualisation",
          description:
            "Supply and configuration of physical and virtual servers, SAN/NAS storage and backup systems to consolidate workloads and improve resilience."
        },
        {
          icon: Sun,
          title: "Solar and Backup Power",
          description:
            "Solar systems, inverters, batteries and UPS solutions that help keep critical ICT equipment operational during power interruptions."
        },
        {
          icon: PhoneCall,
          title: "VoIP and Unified Communications",
          description:
            "IP telephony, call centre solutions, messaging and video collaboration through integrated communication platforms."
        },
        {
          icon: Radio,
          title: "Point-to-Point and Long-Distance Connectivity",
          description:
            "Wireless links, VPN and SD-WAN solutions that connect branch offices, remote sites and field operations."
        }
      ]
    },
    {
      number: "02",
      title: "Security, Surveillance and Smart Systems",
      description:
        "We provide integrated security and smart technologies that help organisations monitor facilities, control access and protect people, property and assets.",
      icon: ShieldCheck,
      services: [
        {
          icon: Cctv,
          title: "CCTV and Video Surveillance",
          description:
            "IP camera systems with remote viewing, recording and video analytics to improve visibility and monitoring of facilities."
        },
        {
          icon: Fingerprint,
          title: "Access Control and Time Attendance",
          description:
            "Biometric, card and facial recognition systems, including attendance solutions that can integrate with HR and payroll platforms."
        },
        {
          icon: Flame,
          title: "Fire Detection and Suppression Systems",
          description:
            "Coordinated fire detection, alarm, monitoring and suppression systems designed to support facility safety."
        },
        {
          icon: Radio,
          title: "IoT and Smart Solutions",
          description:
            "Connected sensors and systems for smart buildings, asset tracking, energy monitoring and industrial automation."
        },
        {
          icon: ShieldCheck,
          title: "Electric Fence Systems",
          description:
            "Perimeter security solutions designed to monitor boundaries, detect intrusion and trigger alerts when security events occur."
        },
        {
          icon: Lock,
          title: "Intruder Alarm Systems",
          description:
            "Alarm and monitoring solutions that help detect unauthorised entry at homes, offices, warehouses and industrial facilities."
        },
        {
          icon: ScanLine,
          title: "X-ray Walk-through and Baggage Scanning",
          description:
            "Security screening solutions for personnel, bags and packages at controlled entrances, offices, ports, schools and other facilities."
        }
      ]
    },
    {
      number: "03",
      title: "Hardware, Devices and End-User Computing",
      description:
        "We source, supply and support computing equipment and workplace technology that organisations depend on for productive daily operations.",
      icon: Monitor,
      services: [
        {
          icon: Monitor,
          title: "Computers and Mobile Devices",
          description:
            "Supply of laptops, desktops, tablets and workstations from recognised technology manufacturers and suppliers."
        },
        {
          icon: Printer,
          title: "Printing and Imaging",
          description:
            "Printers, scanners, multifunction devices and managed print services for business and institutional environments."
        },
        {
          icon: HardDrive,
          title: "Peripherals and Accessories",
          description:
            "Monitors, UPS units, networking devices, storage media and other essential computing accessories."
        },
        {
          icon: Headphones,
          title: "Audio-Visual and Conferencing",
          description:
            "Meeting room systems, projectors, interactive displays and video conferencing equipment for effective collaboration."
        },
        {
          icon: CheckCircle2,
          title: "Hardware Maintenance and Lifecycle Management",
          description:
            "Warranty support, repairs, asset tagging, equipment refresh planning and responsible end-of-life equipment management."
        }
      ]
    },
    {
      number: "04",
      title: "Cloud and Managed Services",
      description:
        "We help organisations adopt cloud technologies, manage their IT environments and maintain dependable systems through ongoing technical support.",
      icon: Cloud,
      services: [
        {
          icon: Cloud,
          title: "Cloud Migration and Consulting",
          description:
            "Assessment, planning and migration of applications, data and workloads to public, private or hybrid cloud environments, with cost optimisation considerations."
        },
        {
          icon: FileText,
          title: "Email and Collaboration Platforms",
          description:
            "Deployment and administration of Microsoft 365, Google Workspace and similar platforms, including migration, security policies and user training."
        },
        {
          icon: LifeBuoy,
          title: "Managed IT Services",
          description:
            "Proactive monitoring, helpdesk support, patch management, asset management and regular reporting under agreed service arrangements."
        },
        {
          icon: Database,
          title: "Backup and Disaster Recovery",
          description:
            "Automated backup, data replication and tested recovery plans that protect critical information and help minimise downtime."
        }
      ]
    },
    {
      number: "05",
      title: "Cybersecurity and Risk Management",
      description:
        "We help organisations strengthen the protection of their information, systems and reputation through practical cybersecurity and ICT risk management solutions.",
      icon: Lock,
      services: [
        {
          icon: ShieldCheck,
          title: "Network Security",
          description:
            "Next-generation firewalls, intrusion detection and prevention, web and email filtering, and secure remote access solutions."
        },
        {
          icon: Monitor,
          title: "Endpoint Protection",
          description:
            "Anti-malware, endpoint detection and response (EDR), device encryption and mobile device management solutions."
        },
        {
          icon: SearchCheck,
          title: "Security Assessments and Penetration Testing",
          description:
            "Vulnerability scanning, authorised security testing and detailed remediation reports to help identify and address weaknesses."
        },
        {
          icon: ClipboardCheck,
          title: "ICT Governance, Risk and Compliance (GRC)",
          description:
            "ICT policy development, risk registers and audit support, with reference to frameworks such as ISO 27001, COBIT and NIST, and applicable local data protection requirements."
        },
        {
          icon: GraduationCap,
          title: "Security Awareness Training",
          description:
            "Staff awareness programmes and phishing simulations designed to reduce human-factor security risks."
        }
      ]
    },
    {
      number: "06",
      title: "Enterprise Software and Business Systems",
      description:
        "We develop, implement and integrate digital business systems that streamline organisational workflows, improve information management and support better decisions.",
      icon: Workflow,
      services: [
        {
          icon: Workflow,
          title: "ERP Implementation and Support",
          description:
            "System selection, configuration, customisation, data migration, user training and support for finance, procurement, inventory, HR and operations."
        },
        {
          icon: Database,
          title: "Customer Relationship Management (CRM)",
          description:
            "CRM solutions that centralise customer information, track sales pipelines and support improved customer service delivery."
        },
        {
          icon: Code,
          title: "Custom Software and Web Application Development",
          description:
            "Tailor-made web, desktop and mobile applications designed around each organisation's operational workflows."
        },
        {
          icon: Plug,
          title: "Systems Integration and APIs",
          description:
            "Integration of ERP, accounting, e-commerce, payment and third-party platforms to reduce manual data entry and improve information flow."
        },
        {
          icon: FileText,
          title: "Workflow Automation and Document Management",
          description:
            "Digital approvals, e-signatures and records management solutions that reduce paperwork and support faster decision-making."
        }
      ]
    }
  ];

  // OUR APPROACH
  const approach = [
    {
      number: "01",
      title: "Discover",
      description:
        "We study your operations, challenges and objectives to understand the technology requirements of your organisation.",
      icon: Lightbulb
    },
    {
      number: "02",
      title: "Design",
      description:
        "We propose a right-sized solution with a clear scope, implementation plan, timelines and costs.",
      icon: PenTool
    },
    {
      number: "03",
      title: "Deploy",
      description:
        "Our technical team implements the agreed solution while working to minimise disruption to daily operations.",
      icon: Rocket
    },
    {
      number: "04",
      title: "Support",
      description:
        "We provide user training, technical documentation and ongoing support under agreed service arrangements.",
      icon: LifeBuoy
    },
    {
      number: "05",
      title: "Improve",
      description:
        "We review solution performance and recommend enhancements that respond to changing organisational needs.",
      icon: TrendingUp
    }
  ];

  // TECHNOLOGY GALLERY
  const technologyGallery = [
    {
      image: networkingImage,
      category: "NETWORK INFRASTRUCTURE",
      title: "Enterprise Networking",
      description:
        "Structured cabling, wireless networks and connectivity solutions."
    },
    {
      image: serverRoomImage,
      category: "DATA CENTRE SOLUTIONS",
      title: "Server Room Infrastructure",
      description:
        "Server, storage, power and data centre environments."
    },
    {
      image: cybersecurityImage,
      category: "CYBERSECURITY",
      title: "Digital Security",
      description:
        "Security solutions for business systems, networks and information."
    },
    {
      image: cctvImage,
      category: "SECURITY SYSTEMS",
      title: "CCTV and Surveillance",
      description:
        "Monitoring, video surveillance and integrated security systems."
    },
    {
      image: fibreOpticImage,
      category: "FIBRE OPTIC TECHNOLOGY",
      title: "Fibre Connectivity",
      description:
        "Fibre-optic infrastructure and high-speed connectivity."
    },
    {
      image: softwareImage,
      category: "SOFTWARE DEVELOPMENT",
      title: "Digital Applications",
      description:
        "Custom software and business applications built around workflows."
    }
  ];

  // GALLERY NAVIGATION
  const showNextImage = () => {
    setSelectedImage((current) =>
      current === null ? 0 : (current + 1) % technologyGallery.length
    );
  };

  const showPreviousImage = () => {
    setSelectedImage((current) =>
      current === null
        ? 0
        : (current - 1 + technologyGallery.length) %
          technologyGallery.length
    );
  };

  // LIGHTBOX KEYBOARD CONTROLS
  useEffect(() => {
    if (selectedImage === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowRight") showNextImage();
      if (event.key === "ArrowLeft") showPreviousImage();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <>
      <Navbar />

      <main className="technology-page">

        {/* HERO */}
        <section className="technology-hero">
          <div className="technology-hero-overlay"></div>

          <div className="technology-hero-content">
            <div className="technology-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Our Portfolio</span>
              <span>/</span>
              <strong>Technologies</strong>
            </div>

            <span className="technology-eyebrow">
              ELIOS TECHNOLOGIES
            </span>

            <span className="technology-hero-positioning">
              SMART DIGITAL SOLUTIONS
            </span>

            <h1>
              Technology That
              <br />
              <span>Moves Business Forward.</span>
            </h1>

            <p>
              We design, deliver and support smart digital solutions,
              reliable ICT infrastructure and secure business systems
              that help organisations operate efficiently, protect
              information and achieve sustainable growth.
            </p>

            <div className="technology-hero-actions">
              <a href="#technology-services" className="technology-primary-btn">
                Explore Our Solutions
                <ArrowUpRight size={18} />
              </a>

              <a href="#technology-contact" className="technology-secondary-btn">
                Talk to Our Team
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="technology-hero-tags">
              <span>ICT Infrastructure</span>
              <span>Cybersecurity</span>
              <span>Enterprise Systems</span>
            </div>

            <div className="technology-hero-trust">
              Trusted partner, Built for the future.
            </div>
          </div>

          <div className="technology-hero-decoration">
            <div className="technology-circle technology-circle-one"></div>
            <div className="technology-circle technology-circle-two"></div>
            <div className="technology-hero-mark">
              <Network size={78} strokeWidth={1} />
            </div>
          </div>

          <div className="technology-rainbow-line"></div>
        </section>

        {/* INTRODUCTION */}
        <section className="technology-intro section-padding">
          <div className="technology-container technology-intro-grid">
            <div className="technology-section-heading">
              <span className="technology-label">
                ABOUT ELIOS TECHNOLOGIES
              </span>

              <h2>
                Smart digital solutions for
                <span> a connected future.</span>
              </h2>

              <p className="technology-intro-highlight">
                ELIOS Technologies: Smart digital solutions.
              </p>
            </div>

            <div className="technology-intro-text">
              <p>
                ELIOS Technologies designs, delivers and supports
                technology solutions for businesses, government
                institutions, profit and non-profit organisations
                and other institutions.
              </p>

              <p>
                We combine technical expertise with a practical
                understanding of organisational operations. Our
                solutions cover ICT infrastructure, security systems,
                computing equipment, cloud services, cybersecurity
                and enterprise software.
              </p>

              <p>
                As part of ELIOS GROUP LIMITED, our role is to help
                clients use technology to improve efficiency,
                strengthen security, support transparency and enable
                sustainable growth.
              </p>

              <a href="#technology-services" className="technology-text-link">
                Discover our capabilities
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* WHO WE SERVE */}
        <section className="technology-audience">
          <div className="technology-container technology-audience-inner">
            <div>
              <span className="technology-label">WHO WE SERVE</span>
              <h2>
                Technology for organisations that move Tanzania forward.
              </h2>
            </div>

            <p>
              We support the technology needs of private businesses,
              government institutions, industries, profit and
              non-profit organisations and other institutional clients.
              Our solutions are shaped around each client's operations,
              requirements and objectives.
            </p>
          </div>
        </section>

        {/* SERVICES */}
        <section
          className="technology-services section-padding"
          id="technology-services"
        >
          <div className="technology-container">
            <div className="technology-services-heading">
              <div>
                <span className="technology-label">WHAT WE DO</span>
                <h2>
                  Our Technology
                  <span> Solutions</span>
                </h2>
              </div>

              <p>
                From the infrastructure that connects an organisation
                to the software that manages its operations, ELIOS
                Technologies brings complementary ICT capabilities
                together under one service portfolio.
              </p>
            </div>

            <div className="technology-service-groups">
              {serviceGroups.map((group) => {
                const GroupIcon = group.icon;

                return (
                  <article
                    className="technology-service-group"
                    key={group.number}
                  >
                    <div className="technology-group-heading">
                      <div className="technology-group-number">
                        {group.number}
                      </div>

                      <div className="technology-group-icon">
                        <GroupIcon size={27} />
                      </div>

                      <div className="technology-group-title">
                        <h3>{group.title}</h3>
                        <p>{group.description}</p>
                      </div>
                    </div>

                    <div className="technology-service-grid">
                      {group.services.map((service, index) => {
                        const ServiceIcon = service.icon;

                        return (
                          <div
                            className="technology-service-card technology-card-animate"
                            key={`${group.number}-${index}`}
                          >
                            <div className="technology-service-icon">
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

        {/* TECHNOLOGY GALLERY */}
        <section className="technology-gallery section-padding">
          <div className="technology-container">
            <div className="technology-gallery-heading">
              <div>
                <span className="technology-label">
                  TECHNOLOGY AREAS
                </span>

                <h2>
                  Technology &
                  <span> Innovation Gallery</span>
                </h2>
              </div>

              <p>
                A visual overview of technology areas covered by our
                service portfolio, from network infrastructure and
                security systems to software and digital applications.
              </p>
            </div>

            <div className="technology-gallery-grid">
              {technologyGallery.map((item, index) => (
                <button
                  type="button"
                  className={`technology-gallery-item gallery-item-${index + 1}`}
                  key={item.title}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span className="technology-gallery-overlay"></span>

                  <span className="technology-gallery-caption">
                    <small>{item.category}</small>

                    <strong>{item.title}</strong>

                    <span className="technology-gallery-view">
                      View image
                      <ArrowUpRight size={16} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* IMAGE LIGHTBOX */}
        {selectedImage !== null && (
          <div
            className="technology-lightbox"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Technology image viewer"
          >
            <button
              type="button"
              className="technology-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image viewer"
            >
              <X size={27} />
            </button>

            <button
              type="button"
              className="technology-lightbox-nav previous"
              onClick={(event) => {
                event.stopPropagation();
                showPreviousImage();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            <div
              className="technology-lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={technologyGallery[selectedImage].image}
                alt={technologyGallery[selectedImage].title}
              />

              <div className="technology-lightbox-caption">
                <span>{technologyGallery[selectedImage].category}</span>
                <h3>{technologyGallery[selectedImage].title}</h3>
                <p>{technologyGallery[selectedImage].description}</p>
                <small>
                  {selectedImage + 1} / {technologyGallery.length}
                </small>
              </div>
            </div>

            <button
              type="button"
              className="technology-lightbox-nav next"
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

        {/* OUR APPROACH */}
        <section className="technology-approach section-padding">
          <div className="technology-container">
            <div className="technology-approach-heading">
              <span className="technology-label">HOW WE WORK</span>

              <h2>
                Our Approach to
                <span> Technology Delivery</span>
              </h2>

              <p>
                We follow a structured, client-focused process to
                ensure that every proposed solution responds to
                operational needs, agreed requirements and expected
                outcomes.
              </p>
            </div>

            <div className="technology-approach-grid">
              {approach.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="technology-approach-card technology-card-animate"
                    key={item.number}
                  >
                    <div className="technology-approach-top">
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
        <section className="technology-benefits section-padding">
          <div className="technology-container technology-benefits-inner">
            <div>
              <span className="technology-label">
                THE VALUE WE AIM TO DELIVER
              </span>

              <h2>
                Technology investments
                <span> that work for you.</span>
              </h2>

              <p className="technology-benefits-description">
                Our focus is on practical technology solutions that
                support better organisational performance and
                dependable service delivery.
              </p>
            </div>

            <div className="technology-benefits-list">
              <div>
                <CheckCircle2 size={20} />
                More efficient organisational operations
              </div>

              <div>
                <CheckCircle2 size={20} />
                Better access to accurate business information
              </div>

              <div>
                <CheckCircle2 size={20} />
                Stronger information security and resilience
              </div>

              <div>
                <CheckCircle2 size={20} />
                Improved service delivery and transparency
              </div>

              <div>
                <CheckCircle2 size={20} />
                Connected systems and streamlined workflows
              </div>

              <div>
                <CheckCircle2 size={20} />
                Technology solutions aligned with business needs
              </div>
            </div>
          </div>
        </section>

        {/* GROUP IDENTITY */}
        <section className="technology-group-identity">
          <div className="technology-container technology-group-identity-inner">
            <span>PART OF ELIOS GROUP LIMITED</span>

            <h2>
              Trusted partner,
              <strong> Built for the future.</strong>
            </h2>

            <p>
              ELIOS Technologies is one of four complementary business
              portfolios of ELIOS GROUP LIMITED, bringing smart digital
              solutions together with the Group's wider commitment to
              technology, energy, trade and housing.
            </p>

            <Link to="/" className="technology-group-link">
              Explore ELIOS Group
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="technology-cta">
          <div className="technology-container technology-cta-inner">
            <div>
              <span>LET'S BUILD SOMETHING BETTER</span>

              <h2>
                Ready to move forward
                <br />
                with smarter technology?
              </h2>

              <p>
                Discuss your ICT infrastructure, cybersecurity,
                business systems or digital transformation requirements
                with ELIOS Technologies.
              </p>
            </div>

            <a href="#technology-contact" className="technology-cta-btn">
              Get in Touch
              <ArrowUpRight size={19} />
            </a>
          </div>
        </section>

        {/* TECHNOLOGY CONTACT */}
        <section
          className="technology-contact"
          id="technology-contact"
        >
          <div className="technology-container">
            <div className="technology-contact-heading">
              <span className="technology-label">GET IN TOUCH</span>

              <h2>
                Let's Discuss Your
                <span> Technology Needs.</span>
              </h2>

              <p>
                Have a technology project, need technical support or
                looking for an ICT solutions partner? Share your
                requirements with us. Our team will be glad to receive
                your inquiry.
              </p>
            </div>

            <div className="technology-contact-layout">

              {/* CONTACT INFORMATION */}
              <div className="technology-contact-info">
                <span className="technology-contact-tag">
                  ELIOS TECHNOLOGIES
                </span>

                <h3>
                  Let's build the right
                  <span> solution together.</span>
                </h3>

                <p className="technology-contact-description">
                  From network infrastructure and cybersecurity to
                  enterprise software and managed IT services, we
                  welcome inquiries from businesses, institutions
                  and organisations seeking practical digital solutions.
                </p>

                <div className="technology-contact-services">
                  <div>
                    <span className="technology-contact-icon">
                      <Network size={21} />
                    </span>
                    <span>ICT Infrastructure & Networking</span>
                  </div>

                  <div>
                    <span className="technology-contact-icon">
                      <ShieldCheck size={21} />
                    </span>
                    <span>Cybersecurity & Smart Systems</span>
                  </div>

                  <div>
                    <span className="technology-contact-icon">
                      <Code size={21} />
                    </span>
                    <span>Software & Digital Solutions</span>
                  </div>

                  <div>
                    <span className="technology-contact-icon">
                      <Server size={21} />
                    </span>
                    <span>Cloud & Managed IT Services</span>
                  </div>
                </div>

                <div className="technology-contact-details">
                  <div className="technology-contact-detail">
                    <span className="technology-contact-email-icon">
                      <Mail size={20} />
                    </span>

                    <div>
                      <small>OFFICIAL EMAIL</small>
                      <a href="mailto:technology@eliosgroups.com">
                        technology@eliosgroups.com
                      </a>
                    </div>
                  </div>

                  <div className="technology-contact-detail">
                    <span className="technology-contact-email-icon">
                      <PhoneCall size={20} />
                    </span>

                    <div>
                      <small>TECHNOLOGY DIVISION PHONE</small>
                      <a href="tel:+255669088271">
                        +255 669 088 271
                      </a>
                    </div>
                  </div>

                  <div className="technology-contact-detail">
                    <span className="technology-contact-email-icon">
                      <FileText size={20} />
                    </span>

                    <div>
                      <small>POSTAL ADDRESS</small>
                      <span>P.O. Box 35777, Dar es Salaam</span>
                    </div>
                  </div>

                  <div className="technology-contact-detail">
                    <span className="technology-contact-email-icon">
                      <MapPin size={20} />
                    </span>

                    <div>
                      <small>OFFICE ADDRESS</small>
                      <span>Ubungo - UCLAS, Dar es Salaam</span>
                    </div>
                  </div>

                  <div className="technology-contact-detail">
                    <span className="technology-contact-email-icon">
                      <Globe2 size={20} />
                    </span>

                    <div>
                      <small>OPERATING LOCATIONS</small>
                      <span>Dar es Salaam & Morogoro</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* TECHNOLOGY CONTACT FORM */}
              <div className="technology-contact-form-wrapper">
                <div className="technology-form-heading">
                  <span>TECHNOLOGY INQUIRY</span>
                  <h3>Tell us about your project.</h3>

                  <p>
                    Complete the form below and provide details about
                    the service or solution you are looking for.
                  </p>
                </div>

                <form
                  className="technology-contact-form"
                  onSubmit={handleTechnologySubmit}
                >
                  <div className="technology-form-row">
                    <div className="technology-form-group">
                      <label htmlFor="technology-name">
                        Full Name <span>*</span>
                      </label>

                      <input
                        type="text"
                        id="technology-name"
                        name="name"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="technology-form-group">
                      <label htmlFor="technology-company">
                        Company / Organisation
                      </label>

                      <input
                        type="text"
                        id="technology-company"
                        name="company"
                        placeholder="Your company name"
                      />
                    </div>
                  </div>

                  <div className="technology-form-row">
                    <div className="technology-form-group">
                      <label htmlFor="technology-email">
                        Email Address <span>*</span>
                      </label>

                      <input
                        type="email"
                        id="technology-email"
                        name="email"
                        placeholder="example@company.com"
                        required
                      />
                    </div>

                    <div className="technology-form-group">
                      <label htmlFor="technology-phone">
                        Phone Number <span>*</span>
                      </label>

                      <input
                        type="tel"
                        id="technology-phone"
                        name="phone"
                        placeholder="+255 ..."
                        required
                      />
                    </div>
                  </div>

                  <div className="technology-form-group">
                    <label htmlFor="technology-service">
                      Service Required <span>*</span>
                    </label>

                    <select
                      id="technology-service"
                      name="service"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select a technology service
                      </option>

                      <option>Network and Infrastructure Solutions</option>
                      <option>Security, Surveillance and Smart Systems</option>
                      <option>Hardware, Devices and End-User Computing</option>
                      <option>Cloud and Managed Services</option>
                      <option>Cybersecurity and Risk Management</option>
                      <option>Enterprise Software and Business Systems</option>
                      <option>Other Technology Services</option>
                    </select>
                  </div>

                  <div className="technology-form-group">
                    <label htmlFor="technology-subject">
                      Subject
                    </label>

                    <input
                      type="text"
                      id="technology-subject"
                      name="subject"
                      placeholder="What is your inquiry about?"
                    />
                  </div>

                  <div className="technology-form-group">
                    <label htmlFor="technology-message">
                      Project Details / Message <span>*</span>
                    </label>

                    <textarea
                      id="technology-message"
                      name="message"
                      rows="5"
                      placeholder="Tell us about your project, requirements or technical needs..."
                      required
                    ></textarea>
                  </div>

                  {/* SUCCESS MESSAGE */}
                  {submitted && (
                    <div className="technology-form-success">
                      <CheckCircle2 size={20} />
                      <span>
                        Your technology inquiry has been submitted
                        successfully. Our team will get back to you.
                      </span>
                    </div>
                  )}

                  {/* ERROR MESSAGE */}
                  {errorMessage && (
                    <div className="technology-form-error">
                      {errorMessage}
                    </div>
                  )}

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    className="technology-form-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Sending..."
                      : "Send Technology Inquiry"}

                    {!isSubmitting && <ArrowRight size={19} />}
                  </button>

                  <p className="technology-form-note">
                    By submitting this inquiry, you agree to be
                    contacted by ELIOS Technologies regarding your
                    request.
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

export default EliosTechnologies;
