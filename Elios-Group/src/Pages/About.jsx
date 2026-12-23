import { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Handshake,
  Lightbulb,
  Target,
  Award,
  Scale,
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
        "We uphold honesty, transparency and ethical conduct in every business relationship."
    },
    {
      icon: Scale,
      title: "Compliance",
      description:
        "We are committed to applicable laws, regulations and responsible business practices."
    },
    {
      icon: Target,
      title: "Reliability",
      description:
        "We focus on dependable solutions, consistent service and delivering on our commitments."
    },
    {
      icon: Handshake,
      title: "Partnership",
      description:
        "We build meaningful relationships through collaboration, trust and mutual growth."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We embrace new ideas and practical technologies to create better solutions."
    },
    {
      icon: Award,
      title: "Safety & Responsibility",
      description:
        "We promote responsible operations, safety awareness and quality in our work."
    }
  ];

  // BUSINESS DIVISIONS
  const divisions = [
    {
      number: "01",
      icon: Code,
      title: "Elios Technologies",
      path: "/portfolio/technologies",
      description:
        "Delivering technology-driven solutions that help businesses and institutions operate efficiently, securely and intelligently.",
      image: technologiesImage,
      services: [
        "Software development and digital systems",
        "ICT consultancy and technical support",
        "Network infrastructure and cybersecurity",
        "Cloud, databases and enterprise systems",
        "Hardware, software and physical security solutions"
      ],
      color: "technology"
    },
    {
      number: "02",
      icon: Truck,
      title: "Elios Trade & General Supplies",
      path: "/portfolio/trade",
      description:
        "Supporting organisations through the sourcing and supply of essential products, equipment and institutional requirements.",
      image: tradeImage,
      services: [
        "General trading and procurement",
        "Wholesale, retail, import and export",
        "Office and industrial supplies",
        "Engineering and institutional supplies",
        "Health, safety and logistics support"
      ],
      color: "trade"
    },
    {
      number: "03",
      icon: Zap,
      title: "Elios Energies",
      path: "/portfolio/energies",
      description:
        "Providing energy-related products and solutions designed to support reliable power access and business continuity.",
      image: energiesImage,
      services: [
        "Petroleum and gas-related business",
        "Solar energy solutions",
        "Generators and power backup systems",
        "Inverters and UPS solutions",
        "Related energy products and services"
      ],
      color: "energy"
    },
    {
      number: "04",
      icon: Building2,
      title: "Elios Real Estate & Housing",
      path: "/portfolio/real-estate",
      description:
        "Focused on property-related opportunities, development and management for residential and commercial needs.",
      image: realEstateImage,
      services: [
        "Land and property acquisition",
        "Building and property development",
        "Property management",
        "Property sales and letting",
        "Residential and commercial real estate"
      ],
      color: "real-estate"
    }
  ];

  // STRATEGIC OBJECTIVES
  const objectives = [
    "Deliver reliable products and professional services that respond to customer and institutional needs.",
    "Build sustainable business relationships through partnerships, agencies, distributorships and joint ventures.",
    "Promote quality assurance, traceability and proper documentation across business activities.",
    "Apply responsible business practices, safety controls and compliance with applicable laws.",
    "Develop business opportunities in Tanzania and other markets where legally permitted."
  ];

  // CLIENT GROUPS
  const clientGroups = [
    {
      icon: BriefcaseBusiness,
      title: "Private Companies",
      description:
        "Businesses seeking dependable products, services, technology and operational solutions."
    },
    {
      icon: Building2,
      title: "Public Institutions",
      description:
        "Institutions requiring professional supplies, procurement and integrated business solutions."
    },
    {
      icon: Network,
      title: "Industries",
      description:
        "Industrial organisations with technology, energy, equipment and infrastructure needs."
    },
    {
      icon: Users,
      title: "Individuals",
      description:
        "Individuals seeking relevant products, property opportunities and selected services."
    }
  ];

  // COMMITMENTS
  const commitments = [
    {
      icon: CheckCircle2,
      title: "Integrated Solutions",
      description:
        "Bringing complementary business capabilities together under one group."
    },
    {
      icon: FileCheck,
      title: "Quality & Accountability",
      description:
        "Emphasising quality assurance, traceability and proper documentation."
    },
    {
      icon: Handshake,
      title: "Long-term Partnerships",
      description:
        "Building relationships based on trust, collaboration and shared value."
    },
    {
      icon: Lightbulb,
      title: "Technology-driven Approach",
      description:
        "Using practical technology and digital systems to support business operations."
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
              and how we bring together different
              business capabilities to deliver integrated
              solutions.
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
                ELIOS GROUP LIMITED is a Tanzanian
                private company limited by shares,
                incorporated in 2026. It is a diversified
                business group bringing together
                complementary capabilities across
                technology, trade and general supplies,
                energy, and real estate.
              </p>

              <p>
                Our business approach focuses on
                delivering reliable products, professional
                services and practical solutions that
                support businesses, public institutions,
                industries and individuals.
              </p>

              <p>
                By bringing different areas of business
                under one group, we aim to simplify
                customer needs, encourage collaboration
                and build lasting business relationships.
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
                    Business Divisions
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
                    Integrated Group
                  </span>
                </div>
              </div>
            </div>

            <div className="about-overview-visual reveal reveal-right">
              <div className="about-overview-image"></div>

              <div className="about-overview-caption">
                <span>OUR COMMITMENT</span>
                <h3>Reliable by Design.</h3>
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
                Our vision and mission define the direction
                of our business and the value we seek to deliver.
              </p>
            </div>

            <div className="about-purpose-grid">
              <div className="purpose-card vision-card reveal reveal-left">
                <div className="purpose-icon">
                  <Target size={27} />
                </div>

                <span>OUR VISION</span>

                <h3>
                  One trusted group for every business.
                </h3>
              </div>

              <div className="purpose-card mission-card reveal reveal-right">
                <div className="purpose-icon">
                  <Lightbulb size={27} />
                </div>

                <span>OUR MISSION</span>

                <h3>
                  We deliver reliable energy, smart
                  technology, quality supplies and
                  lasting solutions to power business
                  and life.
                </h3>
              </div>
            </div>

            <div className="about-tagline reveal reveal-up">
              <span>OUR PROMISE</span>
              <h3>RELIABLE BY DESIGN</h3>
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
                relationships and commitment to excellence.
              </p>
            </div>

            <div className="about-values-grid">
              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <div
                    className="about-value-card reveal reveal-up"
                    key={index}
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
                Four complementary business areas working
                towards one vision: becoming one trusted
                group for every business.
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
                We are guided by clear business objectives
                that shape how we pursue opportunities,
                serve customers and develop partnerships.
              </p>

              <div className="objectives-highlight">
                <Globe2 size={25} />

                <div>
                  <strong>Our Market Focus</strong>
                  <span>
                    Tanzania and, where legally permitted,
                    regional and international markets.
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
                OUR CUSTOMERS
              </span>

              <h2>
                Who We <span>Serve.</span>
              </h2>

              <p>
                Our business capabilities are intended
                to serve a broad range of customers
                across different sectors.
              </p>
            </div>

            <div className="about-clients-grid">
              {clientGroups.map((client, index) => {
                const Icon = client.icon;

                return (
                  <div
                    className="about-client-card reveal reveal-up"
                    key={index}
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
                Our strength lies in bringing complementary
                capabilities together and creating opportunities
                for more connected business solutions.
              </p>
            </div>

            <div className="about-commitments-grid">
              {commitments.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    className="about-commitment-card reveal reveal-up"
                    key={index}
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

              <a href="mailto:info@eliosgroups.com">
                Partner With Us
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="about-leadership section-padding">
          <div className="container">
            <div className="about-leadership-grid">
              <div className="leadership-visual reveal reveal-left">
                <div className="leadership-image"></div>

                <div className="leadership-image-caption">
                  <span>ELIOS GROUP LIMITED</span>
                  <p>Leadership with Purpose.</p>
                </div>
              </div>

              <div className="leadership-content reveal reveal-right">
                <span className="about-section-label">
                  OUR LEADERSHIP
                </span>

                <h2>
                  Driven by Experience.
                  <br />
                  <span>Focused on the Future.</span>
                </h2>

                <p>
                  ELIOS Group is led by its Founder,
                  Managing Director and Chairman,
                  Arnold, a technology and management
                  professional with over 13 years of
                  progressive professional experience
                  across international corporates and
                  development organisations in Tanzania
                  and across Africa.
                </p>

                <p>
                  His professional background includes
                  an MBA in Information Technology and
                  Certified Director qualification from
                  the Institute of Directors Tanzania
                  (IoDT).
                </p>

                <p>
                  This leadership experience provides
                  a foundation for strategic direction,
                  responsible governance and the
                  group's long-term ambitions.
                </p>

                <div className="leadership-role">
                  <span>ARNOLD</span>
                  <small>
                    FOUNDER | MANAGING DIRECTOR | CHAIRMAN
                  </small>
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
              integrated solutions.
            </p>

            <a href="mailto:info@eliosgroups.com">
              Get in Touch
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default About;
