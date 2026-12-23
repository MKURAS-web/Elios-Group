import { useEffect } from "react";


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
  TrendingUp
} from "lucide-react";

import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import "./EliosTechnologies.css";
// import "./EliosTechnologies.animations.css";

function EliosTechnologies() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".technology-intro-grid > *, .technology-services-heading > *, .technology-service-group, .technology-approach-heading, .technology-approach-card, .technology-benefits-inner > *, .technology-cta-inner > *, .technology-contact-inner > *"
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
      element.style.setProperty("--reveal-delay", `${(index % 4) * 100}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const serviceGroups = [
    {
      number: "01",
      title: "Network and Infrastructure Solutions",
      description:
        "We design and deliver reliable, secure and scalable infrastructure that connects people, systems and business operations.",
      icon: Network,
      services: [
        {
          icon: Network,
          title: "Structured Cabling and LAN/WAN",
          description:
            "Copper and fibre-optic cabling, patch panels, racks and cable management for offices, campuses and factories."
        },
        {
          icon: Wifi,
          title: "Wireless Network Solutions",
          description:
            "Enterprise Wi-Fi site surveys, network design, deployment, centralised management and high-density coverage."
        },
        {
          icon: Server,
          title: "Data Centre and Server Rooms",
          description:
            "Server room design, build-out and upgrades, including racks, cooling, power conditioning and monitoring."
        },
        {
          icon: HardDrive,
          title: "Server, Storage and Virtualisation",
          description:
            "Physical and virtual servers, SAN/NAS storage and backup systems to improve performance and resilience."
        },
        {
          icon: Sun,
          title: "Solar and Backup Power",
          description:
            "Solar systems, inverters, batteries and UPS solutions that help keep critical ICT equipment running."
        },
        {
          icon: PhoneCall,
          title: "VoIP and Unified Communications",
          description:
            "IP telephony, call centres, messaging and video collaboration through integrated communication platforms."
        },
        {
          icon: Radio,
          title: "Point-to-Point Connectivity",
          description:
            "Wireless links, VPN and SD-WAN solutions connecting branches, remote sites and field operations."
        }
      ]
    },
    {
      number: "02",
      title: "Security, Surveillance and Smart Systems",
      description:
        "We help protect people, facilities and assets through integrated surveillance, access control and smart security technologies.",
      icon: ShieldCheck,
      services: [
        {
          icon: Cctv,
          title: "CCTV and Video Surveillance",
          description:
            "IP camera systems with remote viewing, recording and video analytics for improved site visibility."
        },
        {
          icon: Fingerprint,
          title: "Access Control and Time Attendance",
          description:
            "Biometric and card-based access systems, with attendance solutions that can integrate with HR and payroll."
        },
        {
          icon: Flame,
          title: "Fire Detection and Suppression",
          description:
            "Coordinated fire monitoring, detection and suppression systems for safer facilities."
        },
        {
          icon: Radio,
          title: "IoT and Smart Solutions",
          description:
            "Connected sensors and systems for smart buildings, asset tracking, energy monitoring and automation."
        },
        {
          icon: ShieldCheck,
          title: "Electric Fence Systems",
          description:
            "Perimeter security systems designed to monitor boundaries, detect intrusion and trigger alerts."
        },
        {
          icon: Lock,
          title: "Intruder Alarm Systems",
          description:
            "Alarm and monitoring solutions for homes, offices, warehouses and industrial facilities."
        },
        {
          icon: ScanLine,
          title: "X-ray and Baggage Scanning",
          description:
            "Screening systems for bags and packages at controlled entrances and facilities."
        }
      ]
    },
    {
      number: "03",
      title: "Hardware, Devices and End-User Computing",
      description:
        "We supply and support the computing equipment and digital tools organisations need for productive daily operations.",
      icon: Monitor,
      services: [
        {
          icon: Monitor,
          title: "Computers and Mobile Devices",
          description:
            "Supply of laptops, desktops, tablets and workstations from recognised technology brands."
        },
        {
          icon: Printer,
          title: "Printing and Imaging",
          description:
            "Printers, scanners, multifunction devices and managed printing solutions."
        },
        {
          icon: HardDrive,
          title: "Peripherals and Accessories",
          description:
            "Monitors, UPS units, networking devices, storage media and essential computing accessories."
        },
        {
          icon: Headphones,
          title: "Audio-Visual and Conferencing",
          description:
            "Meeting room systems, projectors, interactive displays and video conferencing equipment."
        },
        {
          icon: CheckCircle2,
          title: "Hardware Maintenance",
          description:
            "Warranty support, repairs, asset tagging, refresh planning and responsible equipment lifecycle management."
        }
      ]
    },
    {
      number: "04",
      title: "Cloud and Managed Services",
      description:
        "We help organisations adopt cloud technologies and maintain dependable IT operations through ongoing technical support.",
      icon: Cloud,
      services: [
        {
          icon: Cloud,
          title: "Cloud Migration and Consulting",
          description:
            "Assessment, planning and migration of applications, data and workloads to public, private or hybrid cloud environments."
        },
        {
          icon: FileText,
          title: "Email and Collaboration Platforms",
          description:
            "Deployment and administration of business email and collaboration platforms, including migration and user support."
        },
        {
          icon: LifeBuoy,
          title: "Managed IT Services",
          description:
            "Proactive monitoring, helpdesk support, patch management, asset management and regular reporting."
        },
        {
          icon: Database,
          title: "Backup and Disaster Recovery",
          description:
            "Automated backup, replication and recovery planning to protect critical data and reduce downtime."
        }
      ]
    },
    {
      number: "05",
      title: "Cybersecurity and Risk Management",
      description:
        "We support organisations in protecting their information, infrastructure and reputation against evolving digital threats.",
      icon: Lock,
      services: [
        {
          icon: ShieldCheck,
          title: "Network Security",
          description:
            "Firewalls, intrusion detection and prevention, web and email filtering, and secure remote access."
        },
        {
          icon: Monitor,
          title: "Endpoint Protection",
          description:
            "Anti-malware, endpoint detection and response, device encryption and mobile device management."
        },
        {
          icon: SearchCheck,
          title: "Security Assessments",
          description:
            "Vulnerability scanning, authorised penetration testing and detailed remediation reports."
        },
        {
          icon: ClipboardCheck,
          title: "ICT Governance, Risk and Compliance",
          description:
            "Policy development, risk registers, audit support and alignment with recognised ICT security frameworks."
        },
        {
          icon: GraduationCap,
          title: "Security Awareness Training",
          description:
            "Staff training and phishing awareness activities that help reduce human-factor security risks."
        }
      ]
    },
    {
      number: "06",
      title: "Enterprise Software and Business Systems",
      description:
        "We implement, develop and integrate business systems that streamline workflows and support better organisational decisions.",
      icon: Workflow,
      services: [
        {
          icon: Workflow,
          title: "ERP Implementation and Support",
          description:
            "System selection, configuration, customisation, data migration, training and support for business operations."
        },
        {
          icon: Database,
          title: "Customer Relationship Management",
          description:
            "CRM solutions that centralise customer information, track sales pipelines and improve service delivery."
        },
        {
          icon: Code,
          title: "Custom Software Development",
          description:
            "Tailor-made web, desktop and mobile applications designed around organisational workflows."
        },
        {
          icon: Plug,
          title: "Systems Integration and APIs",
          description:
            "Connecting ERP, accounting, e-commerce, payment and third-party platforms to improve information flow."
        },
        {
          icon: FileText,
          title: "Workflow Automation",
          description:
            "Digital approvals, e-signatures and document management to reduce paperwork and improve efficiency."
        }
      ]
    }
  ];

  const approach = [
    {
      number: "01",
      title: "Discover",
      description:
        "We study your operations, challenges and business goals.",
      icon: Lightbulb
    },
    {
      number: "02",
      title: "Design",
      description:
        "We propose a practical solution with clear scope, timelines and costs.",
      icon: PenTool
    },
    {
      number: "03",
      title: "Deploy",
      description:
        "We implement the agreed solution while minimising disruption.",
      icon: Rocket
    },
    {
      number: "04",
      title: "Support",
      description:
        "We provide training, documentation and ongoing technical support.",
      icon: LifeBuoy
    },
    {
      number: "05",
      title: "Improve",
      description:
        "We review performance and recommend meaningful improvements.",
      icon: TrendingUp
    }
  ];

  return (
    <>
      <Navbar />

      <main className="technology-page">

        {/* HERO SECTION */}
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
              ELIOS GROUP LIMITED
            </span>

            <h1>
              Technology That
              <br />
              <span>Moves Business Forward.</span>
            </h1>

            <p>
              Smart technology solutions, reliable ICT infrastructure
              and digital innovation designed to help organisations
              operate securely, efficiently and confidently.
            </p>

            <div className="technology-hero-actions">
              <a href="#technology-services" className="technology-primary-btn">
                Explore Our Solutions
                <ArrowUpRight size={18} />
              </a>

              <Link to="/contact" className="technology-secondary-btn">
                Talk to Our Team
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="technology-hero-tags">
              <span>ICT Infrastructure</span>
              <span>Cybersecurity</span>
              <span>Digital Solutions</span>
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
                ABOUT THE DIVISION
              </span>

              <h2>
                Building the technology foundation for
                <span> a smarter future.</span>
              </h2>
            </div>

            <div className="technology-intro-text">
              <p>
                Elios Technologies designs, delivers and supports
                technology solutions for businesses, government
                institutions, profit and non-profit organisations.
              </p>

              <p>
                We combine technical expertise with a practical
                understanding of organisational operations, helping
                technology investments translate into improved
                efficiency, security and growth.
              </p>

              <a href="#technology-services" className="technology-text-link">
                Discover our capabilities
                <ArrowRight size={17} />
              </a>
            </div>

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
                <span className="technology-label">
                  WHAT WE DO
                </span>

                <h2>
                  Our Technology
                  <span> Solutions</span>
                </h2>
              </div>

              <p>
                From infrastructure to enterprise applications,
                we provide integrated technology services that
                support modern organisations.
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
                            key={index}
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

        {/* OUR APPROACH */}
        <section className="technology-approach section-padding">
          <div className="technology-container">

            <div className="technology-approach-heading">
              <span className="technology-label">
                HOW WE WORK
              </span>

              <h2>
                Our Approach to
                <span> Technology Delivery</span>
              </h2>

              <p>
                We follow a practical process that puts your
                organisation's needs at the centre of every solution.
              </p>
            </div>

            <div className="technology-approach-grid">

              {approach.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="technology-approach-card technology-card-animate" key={item.number}>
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
                THE VALUE WE DELIVER
              </span>

              <h2>
                Technology investments
                <span> that work for you.</span>
              </h2>
            </div>

            <div className="technology-benefits-list">
              <div>
                <CheckCircle2 size={20} />
                More efficient operations
              </div>

              <div>
                <CheckCircle2 size={20} />
                Better access to business information
              </div>

              <div>
                <CheckCircle2 size={20} />
                Stronger security and resilience
              </div>

              <div>
                <CheckCircle2 size={20} />
                Improved service delivery
              </div>
            </div>

          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="technology-cta">
          <div className="technology-container technology-cta-inner">

            <div>
              <span>LET'S BUILD SOMETHING BETTER</span>

              <h2>
                Ready to transform
                <br />
                your technology?
              </h2>

              <p>
                Speak to Elios Technologies about your ICT
                infrastructure, security and digital solutions.
              </p>
            </div>

            <Link to="/contact" className="technology-cta-btn">
              Get in Touch
              <ArrowUpRight size={19} />
            </Link>

          </div>
        </section>

        {/* DIVISION CONTACT */}
        <section className="technology-contact">
          <div className="technology-container technology-contact-inner">

            <div>
              <span className="technology-label">
                ELIOS TECHNOLOGIES
              </span>

              <h3>Contact our technology team</h3>
              <p>Dar es Salaam, Ubungo, Tanzania</p>
            </div>

            <div className="technology-contact-details">
              <a href="mailto:info@eliosgroups.com">
                info@eliosgroups.com
              </a>

              <span>+255 687 987 943</span>
              <span>P.O. Box XXXX, Dar es Salaam</span>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default EliosTechnologies;
