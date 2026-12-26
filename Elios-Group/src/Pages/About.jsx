
import { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Handshake,
  Lightbulb,
  Target,
  Award,
  Code,
  Truck,
  Zap,
  Building2,
  Users,
  Globe2,
  FileCheck,
  CheckCircle2,
  ArrowUpRight,
  BriefcaseBusiness,
  Network
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Counter from "../components/Counter";

import technologiesImage from "../assets/images/building.jpg";
import tradeImage from "../assets/images/building1.jpg";
import energiesImage from "../assets/images/building2.jpg";
import realEstateImage from "../assets/images/building3.jpg";

import arnoldImage from "../assets/images/Anord.jpg";
import paulinaImage from "../assets/images/paulina.jpg";

import "./About.css";

function About() {
  // SCROLL ANIMATION
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // CORE VALUES
  const values = [
    {
      icon: ShieldCheck,
      title: "Integrity",
      description:
        "We uphold honest dealing, transparency and ethical conduct in our business relationships and contracts."
    },
    {
      icon: Target,
      title: "Reliability",
      description:
        "We are committed to delivering on our promises, meeting agreed specifications and providing dependable services."
    },
    {
      icon: Award,
      title: "Safety & Responsibility",
      description:
        "We promote safe operations and responsible practices that protect people, property and the environment."
    },
    {
      icon: Handshake,
      title: "Partnership",
      description:
        "We build long-term relationships with clients, suppliers, institutions and strategic partners."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We embrace practical technology and new ideas to improve efficiency, service delivery and business performance."
    }
  ];

  // BUSINESS DIVISIONS
  const divisions = [
    {
      number: "01",
      icon: Code,
      title: "ELIOS Technologies",
      path: "/portfolio/technologies",
      description:
        "Delivering smart digital solutions, ICT infrastructure and technology services that help businesses and institutions operate efficiently and securely.",
      image: technologiesImage,
      services: [
        "Software development and digital systems",
        "ICT infrastructure and networking",
        "Cybersecurity and technical support",
        "Surveillance and smart systems",
        "Hardware and enterprise solutions"
      ],
      color: "technology"
    },
    {
      number: "02",
      icon: Truck,
      title: "ELIOS Trade and Supplies",
      path: "/portfolio/trade",
      description:
        "Providing dependable sourcing, procurement and supply services for businesses, institutions and organisations.",
      image: tradeImage,
      services: [
        "General trading and procurement",
        "Office and stationery supplies",
        "Industrial and engineering supplies",
        "Construction and safety supplies",
        "Import, export and logistics support"
      ],
      color: "trade"
    },
    {
      number: "03",
      icon: Zap,
      title: "ELIOS Energies",
      path: "/portfolio/energies",
      description:
        "Supporting reliable and sustainable energy through petroleum products, energy equipment and power solutions.",
      image: energiesImage,
      services: [
        "Petroleum and gas-related business",
        "Fuel and lubricants",
        "Solar energy solutions",
        "Generators and power backup systems",
        "Inverters and UPS solutions"
      ],
      color: "energy"
    },
    {
      number: "04",
      icon: Building2,
      title: "ELIOS Real Estate and Housing",
      path: "/portfolio/real-estate",
      description:
        "Creating quality and affordable spaces through property acquisition, development, management and real estate services.",
      image: realEstateImage,
      services: [
        "Land and property acquisition",
        "Property development",
        "Land administration and planning",
        "Property sales and leasing",
        "Property management and advisory"
      ],
      color: "real-estate"
    }
  ];

  // STRATEGIC OBJECTIVES
  const objectives = [
    "Develop diversified and complementary business portfolios that respond to market opportunities and customer needs.",
    "Serve private businesses, public institutions, industries and individuals through reliable products and professional services.",
    "Build sustainable business relationships through contracts, agencies, distributorships, partnerships and joint ventures.",
    "Promote quality assurance, traceability, proper documentation and safety controls across business activities.",
    "Pursue lawful business opportunities in Tanzania and regional or international markets where legally permitted."
  ];

  // CLIENT GROUPS AND TARGET SECTORS
  const clientGroups = [
    {
      icon: BriefcaseBusiness,
      title: "Businesses & Organisations",
      description:
        "Private companies and organisations seeking dependable supplies, technology, energy and operational solutions."
    },
    {
      icon: Building2,
      title: "Government & Institutions",
      description:
        "Public institutions and government organisations requiring professional supplies, procurement and integrated services."
    },
    {
      icon: Network,
      title: "Industrial Sectors",
      description:
        "Mining, construction, agriculture, transport and manufacturing sectors with infrastructure, equipment and energy needs."
    },
    {
      icon: Users,
      title: "Individuals & Communities",
      description:
        "Individuals and communities seeking relevant products, property opportunities, housing and selected services."
    }
  ];

  // COMMITMENTS
  const commitments = [
    {
      icon: CheckCircle2,
      title: "Integrated Solutions",
      description:
        "Bringing technology, products, services and infrastructure capabilities together under one group."
    },
    {
      icon: FileCheck,
      title: "Quality & Accountability",
      description:
        "Emphasising quality assurance, traceability, documentation and responsible service delivery."
    },
    {
      icon: Handshake,
      title: "Long-term Partnerships",
      description:
        "Building lasting relationships with clients, suppliers, institutions and strategic partners."
    },
    {
      icon: Lightbulb,
      title: "Technology-driven Approach",
      description:
        "Using practical technology and digital systems to track, manage and report business operations."
    }
  ];

  return (
    <div className="about-page">
      <Navbar />

      <main>
        {/* ABOUT HERO */}
        <section className="about-hero">
          <div className="about-hero-overlay"></div>

          <div className="container about-hero-content">
            <span className="about-label">
              <span></span>
              ABOUT ELIOS GROUP
            </span>

            <h1>
              A Group Built on
              <br />
              <span>Trust, Innovation</span>
              <br />
              & Reliability.
            </h1>

            <p>
              Discover who we are, what we stand for
              and how we bring together technology,
              energy, trade and real estate to create
              lasting value.
            </p>

            <div className="about-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>About Us</span>
            </div>
          </div>
        </section>

        {/* COMPANY OVERVIEW */}
        <section className="about-overview section-padding">
          <div className="container about-overview-grid">
            <div className="about-overview-content reveal reveal-left">
              <span className="about-section-label">
                WHO WE ARE
              </span>

              <h2>
                One Trusted Group
                <br />
                <span>For Every Business.</span>
              </h2>

              <p>
                ELIOS GROUP LIMITED is a Tanzanian private
                company limited by shares, incorporated in
                2026 under the Companies Act of Tanzania.
                The company brings together four complementary
                business portfolios: technology, trade and
                supplies, energy, and real estate and housing.
              </p>

              <p>
                Our business approach focuses on delivering
                reliable products, professional services and
                practical solutions to private businesses,
                public institutions, industries and individuals.
              </p>

              <p>
                Through shared governance, professional
                standards and responsible business practices,
                we aim to simplify customer needs and provide
                one accountable partner across complementary
                business areas.
              </p>

              <div className="about-overview-facts">
                <div className="about-fact">
                  <strong>
                    <Counter target={2026} duration={2400} />
                  </strong>
                  <span className="about-fact-label">
                    Year Incorporated
                  </span>
                </div>

                <div className="about-fact">
                  <strong>
                    <Counter
                      target={4}
                      duration={2000}
                      digits={2}
                    />
                  </strong>
                  <span className="about-fact-label">
                    Business Portfolios
                  </span>
                </div>

                <div className="about-fact">
                  <strong>
                    <Counter
                      target={1}
                      duration={1800}
                      digits={2}
                    />
                  </strong>
                  <span className="about-fact-label">
                    Unified Group
                  </span>
                </div>
              </div>
            </div>

            <div className="about-overview-visual reveal reveal-right">
              <div className="about-overview-image"></div>

              <div className="about-overview-caption">
                <span>OUR GROUP IDENTITY</span>
                <h3>Diversified Strength, Unified Excellence.</h3>
              </div>
            </div>
          </div>
        </section>

        {/* VISION AND MISSION */}
        <section className="about-purpose section-padding">
          <div className="container">
            <div className="about-purpose-heading reveal reveal-up">
              <span className="about-section-label">
                OUR PURPOSE
              </span>

              <h2>
                Guided by a Clear
                <span> Direction.</span>
              </h2>

              <p>
                Our vision and mission define our direction
                and the value we seek to create for customers,
                partners and communities.
              </p>
            </div>

            <div className="about-purpose-grid">
              <div className="purpose-card vision-card reveal reveal-left">
                <div className="purpose-icon">
                  <Target size={27} />
                </div>

                <span>OUR VISION</span>

                <h3>
                  Your trusted partner in progress:
                  technology, energy, trade and housing,
                  to build lasting value for all.
                </h3>
              </div>

              <div className="purpose-card mission-card reveal reveal-right">
                <div className="purpose-icon">
                  <Lightbulb size={27} />
                </div>

                <span>OUR MISSION</span>

                <h3>
                  Empowering lives with smart technology,
                  reliable energy, and quality supplies.
                </h3>
              </div>
            </div>

            <div className="about-tagline reveal reveal-up">
              <span>OUR GROUP PROMISE</span>
              <h3>DIVERSIFIED STRENGTH, UNIFIED EXCELLENCE.</h3>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="about-values section-padding">
          <div className="container">
            <div className="about-values-heading reveal reveal-up">
              <span className="about-section-label">
                WHAT GUIDES US
              </span>

              <h2>
                Our Core <span>Values.</span>
              </h2>

              <p>
                The principles that shape our decisions,
                relationships and commitment to responsible
                business.
              </p>
            </div>

            <div className="about-values-grid">
              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <div
                    className="about-value-card reveal reveal-up"
                    key={value.title}
                    style={{ transitionDelay: `${index * 0.12}s` }}
                  >
                    <div className="about-value-icon">
                      <Icon size={25} />
                    </div>

                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BUSINESS DIVISIONS */}
        <section
          className="about-divisions section-padding"
          id="about-divisions"
        >
          <div className="container">
            <div className="about-divisions-heading reveal reveal-up">
              <span className="about-section-label">
                WHAT WE DO
              </span>

              <h2>
                Our Business <span>Divisions.</span>
              </h2>

              <p>
                Four complementary business portfolios
                working towards one vision: becoming your
                trusted partner in progress.
              </p>
            </div>

            <div className="about-divisions-grid">
              {divisions.map((division, index) => {
                const Icon = division.icon;

                return (
                  <Link
                    to={division.path}
                    className={`about-division-card ${division.color} reveal reveal-up`}
                    key={division.number}
                    style={{
                      transitionDelay: `${index * 0.12}s`
                    }}
                    aria-label={`Explore ${division.title}`}
                  >
                    <img
                      src={division.image}
                      alt={division.title}
                      className="about-division-background"
                    />

                    <div className="about-division-overlay"></div>

                    <div className="about-division-content">
                      <div className="division-card-top">
                        <div className="division-icon">
                          <Icon size={27} />
                        </div>
                      </div>

                      <h3>{division.title}</h3>

                      <p>{division.description}</p>

                      <div className="division-services">
                        <h4>Areas of Focus</h4>

                        <ul>
                          {division.services.map((service) => (
                            <li key={service}>
                              <CheckCircle2 size={15} />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="division-card-link">
                        Explore Division
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* STRATEGIC OBJECTIVES */}
        <section className="about-objectives section-padding">
          <div className="container about-objectives-grid">
            <div className="objectives-heading reveal reveal-left">
              <span className="about-section-label">
                OUR DIRECTION
              </span>

              <h2>
                Our Strategic
                <br />
                <span>Objectives.</span>
              </h2>

              <p>
                Our objectives guide how we develop our
                business portfolios, pursue opportunities,
                serve customers and establish partnerships.
              </p>

              <div className="objectives-highlight">
                <Globe2 size={25} />

                <div>
                  <strong>Our Market Focus</strong>
                  <span>
                    Tanzania and regional or international
                    markets where business activities are
                    legally permitted.
                  </span>
                </div>
              </div>
            </div>

            <div className="objectives-list">
              {objectives.map((objective, index) => (
                <div
                  className="objective-item reveal reveal-right"
                  key={index}
                  style={{ transitionDelay: `${index * 0.12}s` }}
                >
                  <span>0{index + 1}</span>
                  <p>{objective}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO WE SERVE */}
        <section className="about-clients section-padding">
          <div className="container">
            <div className="about-clients-heading reveal reveal-up">
              <span className="about-section-label">
                OUR CUSTOMERS & TARGET SECTORS
              </span>

              <h2>
                Who We <span>Serve.</span>
              </h2>

              <p>
                Our business portfolios are designed to
                serve different customer groups and sectors
                through relevant products and professional
                services.
              </p>
            </div>

            <div className="about-clients-grid">
              {clientGroups.map((client, index) => {
                const Icon = client.icon;

                return (
                  <div
                    className="about-client-card reveal reveal-up"
                    key={client.title}
                    style={{ transitionDelay: `${index * 0.12}s` }}
                  >
                    <div className="client-icon">
                      <Icon size={27} />
                    </div>

                    <h3>{client.title}</h3>
                    <p>{client.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY ELIOS */}
        <section className="about-difference section-padding">
          <div className="container">
            <div className="about-difference-heading reveal reveal-up">
              <span className="about-section-label">
                THE ELIOS APPROACH
              </span>

              <h2>
                More Than Individual
                <br />
                <span>Business Solutions.</span>
              </h2>

              <p>
                Our strength lies in combining technology
                capabilities with products, services and
                infrastructure, supported by digital systems
                that help track, manage and report operations.
                This creates an opportunity for clients to
                work with one accountable business partner.
              </p>
            </div>

            <div className="about-commitments-grid">
              {commitments.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    className="about-commitment-card reveal reveal-up"
                    key={item.title}
                    style={{ transitionDelay: `${index * 0.12}s` }}
                  >
                    <div className="commitment-icon">
                      <Icon size={25} />
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="about-partnership-note reveal reveal-up">
              <div>
                <span>GROWING THROUGH COLLABORATION</span>

                <h3>
                  Building partnerships.
                  Creating opportunities.
                  Delivering value.
                </h3>
              </div>

              <Link to="/contact">
                Partner With Us
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="about-leadership section-padding">
          <div className="container">

            <div className="about-leadership-heading reveal reveal-up">
              <span className="about-section-label">
                OUR LEADERSHIP
              </span>

              <h2>
                Driven by Experience.
                <br />
                <span>Focused on the Future.</span>
              </h2>

              <p>
                Our leadership brings together professional
                experience, strategic direction and responsible
                management to guide the growth of ELIOS GROUP LIMITED.
              </p>
            </div>

            <div className="about-leadership-grid">

              {/* ARNOLD */}
              <div className="leadership-profile reveal reveal-left">

                <div className="leadership-profile-image">
                  <img
                    src={arnoldImage}
                    alt="Arnold - Founder, Managing Director and Chairman"
                  />

                  <div className="leadership-profile-overlay">
                    <span>ELIOS GROUP LIMITED</span>
                    <h3>Leadership with Purpose.</h3>
                  </div>
                </div>

                <div className="leadership-profile-content">

                  <span className="leadership-position">
                    FOUNDER | MANAGING DIRECTOR | CHAIRMAN
                  </span>

                  <h3>Arnold</h3>

                  <p>
                    Arnold is a senior technology and management
                    professional with over 13 years of progressive
                    professional experience across international
                    corporates and development organisations in
                    Tanzania and other African countries.
                  </p>

                  <p>
                    He holds an MBA in Information Technology and
                    is a Certified Director of the Institute of
                    Directors Tanzania (IoDT).
                  </p>

                  <p>
                    His professional experience covers corporate
                    governance, board leadership, strategic direction,
                    technology leadership, financial management and
                    risk management.
                  </p>

                  <div className="leadership-expertise">
                    <span>AREAS OF EXPERIENCE</span>

                    <ul>
                      <li>
                        <CheckCircle2 size={16} />
                        Strategic Leadership
                      </li>
                      <li>
                        <CheckCircle2 size={16} />
                        Corporate Governance
                      </li>
                      <li>
                        <CheckCircle2 size={16} />
                        Technology Management
                      </li>
                      <li>
                        <CheckCircle2 size={16} />
                        Financial and Risk Management
                      </li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* PAULINA */}
              <div className="leadership-profile reveal reveal-right">

                <div className="leadership-profile-image">
                  <img
                    src={paulinaImage}
                    alt="Paulina - Real Estate Director and Secretary"
                  />

                  <div className="leadership-profile-overlay">
                    <span>ELIOS GROUP LIMITED</span>
                    <h3>Experience. Integrity. Responsibility.</h3>
                  </div>
                </div>

                <div className="leadership-profile-content">

                  <span className="leadership-position">
                    REAL ESTATE DIRECTOR | SECRETARY
                  </span>

                  <h3>Paulina</h3>

                  <p>
                    Paulina is a Senior Land Officer with over
                    10 years of professional experience in land
                    administration, land use planning and
                    land management.
                  </p>

                  <p>
                    Her professional background includes supporting
                    proper land administration, responsible land use
                    planning and the management of land-related
                    information and records.
                  </p>

                  <p>
                    She brings valuable experience in supporting
                    lawful, properly documented property transactions
                    and reliable land records, contributing to the
                    responsible development of ELIOS Real Estate
                    and Housing.
                  </p>

                  <div className="leadership-expertise">
                    <span>AREAS OF EXPERIENCE</span>

                    <ul>
                      <li>
                        <CheckCircle2 size={16} />
                        Land Administration
                      </li>
                      <li>
                        <CheckCircle2 size={16} />
                        Land Use Planning
                      </li>
                      <li>
                        <CheckCircle2 size={16} />
                        Land Management
                      </li>
                      <li>
                        <CheckCircle2 size={16} />
                        Property Documentation
                      </li>
                    </ul>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="about-cta">
          <div className="container about-cta-content reveal reveal-up">
            <span>LET'S BUILD SOMETHING RELIABLE</span>

            <h2>
              Looking for a Trusted
              <br />
              <span>Business Partner?</span>
            </h2>

            <p>
              Connect with ELIOS GROUP LIMITED to explore
              business opportunities, partnerships and
              integrated solutions across technology,
              energy, trade and real estate.
            </p>

            <Link to="/contact">
              Get in Touch
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default About;
