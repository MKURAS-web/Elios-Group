import { useEffect } from "react";
import {
  ArrowUpRight, ArrowRight, Sun, PanelsTopLeft, Droplets, Lightbulb,
  Fuel, Gauge, BatteryCharging, Zap, Power, Leaf, ShieldCheck,
  CheckCircle2, ClipboardCheck, Search, Settings, Truck, Headset,
  Home, Factory, Waves, ThermometerSun, Building2, PlugZap
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./EliosEnergies.css";

function EliosEnergies() {
  useEffect(() => {
    const elements = document.querySelectorAll(`
      .energy-intro-grid > *, .energy-section-heading,
      .energy-category, .energy-process-card,
      .energy-benefits-inner > *, .energy-cta-inner > *,
      .energy-contact-inner > *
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
        <section className="energy-hero">
          <div className="energy-hero-pattern" />
          <div className="energy-orb energy-orb-one" />
          <div className="energy-orb energy-orb-two" />
          <div className="energy-container energy-hero-content">
            <div className="energy-breadcrumb">
              <Link to="/">Home</Link><span>/</span><span>Our Portfolio</span><span>/</span><strong>Elios Energies</strong>
            </div>
            <span className="energy-eyebrow">ENERGY ELIOS GROUP LIMITED</span>
            <h1>Powering Progress.<br /><span>Enabling Possibilities.</span></h1>
            <p>
              Practical energy solutions spanning solar power, petroleum products
              and dependable backup systems for homes and businesses.
            </p>
            <div className="energy-hero-actions">
              <a href="#energy-services" className="energy-primary-btn">Explore Energy Solutions <ArrowUpRight size={18} /></a>
              <Link to="/contact" className="energy-secondary-btn">Talk to Our Team <ArrowRight size={18} /></Link>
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
              <a href="#energy-services" className="energy-text-link">Discover our capabilities <ArrowRight size={17} /></a>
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
            <div><span className="energy-label">LET'S POWER WHAT'S NEXT</span><h2>Looking for an energy solution?</h2><p>Share your requirements with the Elios Energies team.</p></div>
            <Link to="/contact" className="energy-primary-btn">Contact Elios <ArrowUpRight size={18} /></Link>
          </div>
        </section>

        <section className="energy-contact section-padding">
          <div className="energy-container energy-contact-inner">
            <div><span className="energy-label">ELIOS ENERGIES</span><h2>Let's discuss your <span>energy needs.</span></h2><p>Get in touch with our team to discuss solar, petroleum, lubricant or backup power requirements.</p></div>
            <a href="mailto:energy@eliosgroups.com" className="energy-email-link">energy@eliosgroups.com <ArrowUpRight size={18} /></a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default EliosEnergies;
