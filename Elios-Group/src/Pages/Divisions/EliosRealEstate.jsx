import { useEffect } from "react";
import {
  ArrowUpRight, ArrowRight, MapPinned, Trees, Building2, Factory,
  ClipboardCheck, Search, Handshake, Home, Store, Warehouse,
  Ruler, FileCheck2, Scale, TrendingUp, Landmark, Map, ShieldCheck,
  CheckCircle2, Compass, BriefcaseBusiness, Users
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./EliosRealEstate.css";

function EliosRealEstate() {
  useEffect(() => {
    const elements = document.querySelectorAll(`
      .estate-intro-grid > *, .estate-section-heading,
      .estate-service-card, .estate-process-card,
      .estate-values-inner > *, .estate-cta-inner > *,
      .estate-contact-inner > *
    `);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("estate-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    elements.forEach((element) => {
      element.classList.add("estate-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      number: "01",
      title: "Land Acquisition, Planning and Sale",
      description: "Land sourcing and transaction support, with attention to documentation, location and customer requirements.",
      icon: MapPinned,
      items: [
        { icon: FileCheck2, title: "Surveyed and Titled Plots", description: "Support in identifying plots with relevant survey and title documentation for review." },
        { icon: Map, title: "Serviced Plots", description: "Land opportunities with access to available or planned supporting infrastructure and services." },
        { icon: Search, title: "Land Sourcing", description: "Identification and sourcing of land opportunities according to location, size and intended use." },
        { icon: ShieldCheck, title: "Land Due Diligence", description: "Coordination of preliminary documentation checks and due diligence processes before decisions are made." }
      ]
    },
    {
      number: "02",
      title: "Property Development",
      description: "Property development interests across residential, commercial and industrial or logistics spaces.",
      icon: Building2,
      items: [
        { icon: Home, title: "Residential Development", description: "Residential property development opportunities designed around housing needs and location." },
        { icon: Store, title: "Commercial Development", description: "Commercial property opportunities for businesses, offices and service-oriented activities." },
        { icon: Warehouse, title: "Industrial and Logistics Property", description: "Property development opportunities for industrial, storage and logistics requirements." },
        { icon: Trees, title: "Master-Planned Communities", description: "Planning-oriented development concepts that consider land use, access and supporting facilities." },
        { icon: Handshake, title: "Development Partnerships", description: "Exploration of partnerships with landowners, investors and other development stakeholders." }
      ]
    },
    {
      number: "03",
      title: "Valuation, Research and Advisory",
      description: "Property information and advisory support to help inform real estate decisions and investment planning.",
      icon: Scale,
      items: [
        { icon: ClipboardCheck, title: "Property Valuation", description: "Property valuation coordination and related assessment services through appropriate professionals." },
        { icon: TrendingUp, title: "Market Research", description: "Research into property market conditions, location factors and relevant market opportunities." },
        { icon: Ruler, title: "Feasibility Assessment", description: "Assessment of project considerations, intended use and potential development requirements." },
        { icon: BriefcaseBusiness, title: "Investment Advisory", description: "Real estate investment guidance and advisory coordination based on client objectives." }
      ]
    }
  ];

  const process = [
    { number: "01", title: "Understand", description: "We listen to your property goals, preferred location, budget and intended use.", icon: Users },
    { number: "02", title: "Explore", description: "We identify relevant land or property opportunities for further consideration.", icon: Search },
    { number: "03", title: "Review", description: "We encourage appropriate documentation review and due diligence before commitments.", icon: FileCheck2 },
    { number: "04", title: "Connect", description: "We coordinate communication with relevant stakeholders and service partners.", icon: Handshake }
  ];

  return (
    <>
      <Navbar />
      <main className="estate-page">
        <section className="estate-hero">
          <div className="estate-hero-grid" />
          <div className="estate-glow estate-glow-one" />
          <div className="estate-glow estate-glow-two" />
          <div className="estate-container estate-hero-content">
            <div className="estate-breadcrumb">
              <Link to="/">Home</Link><span>/</span><span>Our Portfolio</span><span>/</span><strong>Elios Real Estate</strong>
            </div>
            <span className="estate-eyebrow">ELIOS GROUP LIMITED</span>
            <h1>Building Value.<br /><span>Creating Opportunities.</span></h1>
            <p>
              Real estate interests spanning land acquisition, property development,
              valuation, market research and investment advisory.
            </p>
            <div className="estate-hero-actions">
              <a href="#estate-services" className="estate-primary-btn">Explore Our Services <ArrowUpRight size={18} /></a>
              <Link to="/contact" className="estate-secondary-btn">Talk to Our Team <ArrowRight size={18} /></Link>
            </div>
            <div className="estate-hero-tags">
              <span>Land Opportunities</span><span>Property Development</span><span>Real Estate Advisory</span>
            </div>
          </div>
          <div className="estate-hero-visual" aria-hidden="true">
            <div className="estate-building-back building-back-one" />
            <div className="estate-building-back building-back-two" />
            <div className="estate-building-main">
              <div className="estate-building-roof" />
              <div className="estate-building-windows">
                {Array.from({ length: 12 }).map((_, index) => <span key={index} />)}
              </div>
              <div className="estate-building-door" />
            </div>
            <div className="estate-visual-ground" />
            <div className="estate-visual-ring ring-one" />
            <div className="estate-visual-ring ring-two" />
            <div className="estate-floating-card estate-card-location"><MapPinned size={18} /><span>Land & Property</span></div>
            <div className="estate-floating-card estate-card-growth"><TrendingUp size={18} /><span>Development Potential</span></div>
          </div>
          <div className="estate-rainbow-line" />
        </section>

        <section className="estate-intro section-padding">
          <div className="estate-container estate-intro-grid">
            <div className="estate-section-heading">
              <span className="estate-label">ABOUT THE DIVISION</span>
              <h2>Real estate opportunities shaped by <span>informed decisions.</span></h2>
            </div>
            <div className="estate-intro-text">
              <p>
                Elios Real Estate focuses on land acquisition and sale, property
                development, and valuation, research and advisory services.
              </p>
              <p>
                Our approach is grounded in understanding each client's objectives,
                considering relevant property information and encouraging proper
                review before important real estate decisions.
              </p>
              <a href="#estate-services" className="estate-text-link">Discover our capabilities <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="estate-services section-padding" id="estate-services">
          <div className="estate-container">
            <div className="estate-section-heading estate-services-heading">
              <span className="estate-label">WHAT WE DO</span>
              <h2>Our real estate <span>capabilities.</span></h2>
              <p>Explore our key areas of focus across land, property and real estate advisory.</p>
            </div>
            <div className="estate-service-grid">
              {services.map((service) => {
                const ServiceIcon = service.icon;
                return (
                  <article className="estate-service-card" key={service.number}>
                    <div className="estate-service-card-head">
                      <div className="estate-service-main-icon"><ServiceIcon size={28} /></div>
                      <span>{service.number}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p className="estate-service-description">{service.description}</p>
                    <div className="estate-service-items">
                      {service.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <div className="estate-service-item" key={item.title}>
                            <div className="estate-item-icon"><ItemIcon size={18} /></div>
                            <div><h4>{item.title}</h4><p>{item.description}</p></div>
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

        <section className="estate-process section-padding">
          <div className="estate-container">
            <div className="estate-section-heading estate-process-heading">
              <span className="estate-label">OUR APPROACH</span>
              <h2>From property goals to <span>informed next steps.</span></h2>
              <p>A considered process helps keep property discussions clear and organised.</p>
            </div>
            <div className="estate-process-grid">
              {process.map((step) => {
                const StepIcon = step.icon;
                return (
                  <article className="estate-process-card" key={step.number}>
                    <span className="estate-process-number">{step.number}</span>
                    <div className="estate-process-icon"><StepIcon size={24} /></div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="estate-values section-padding">
          <div className="estate-container estate-values-inner">
            <div>
              <span className="estate-label">THE ELIOS APPROACH</span>
              <h2>Property decisions deserve <span>clarity and care.</span></h2>
              <p>
                We value transparency, responsible engagement and clear communication
                when exploring land and property opportunities.
              </p>
            </div>
            <div className="estate-value-points">
              <div><ShieldCheck size={22} /><span>Attention to documentation and due diligence</span></div>
              <div><Compass size={22} /><span>Consideration of location and intended use</span></div>
              <div><Handshake size={22} /><span>Collaborative stakeholder engagement</span></div>
              <div><Landmark size={22} /><span>Long-term perspective on property value</span></div>
            </div>
          </div>
        </section>

        <section className="estate-cta">
          <div className="estate-container estate-cta-inner">
            <div>
              <span className="estate-label">LET'S EXPLORE THE POSSIBILITIES</span>
              <h2>Have a land or property requirement?</h2>
              <p>Tell us what you are looking for and start a conversation with Elios Real Estate.</p>
            </div>
            <Link to="/contact" className="estate-primary-btn">Contact Elios <ArrowUpRight size={18} /></Link>
          </div>
        </section>

        <section className="estate-contact section-padding">
          <div className="estate-container estate-contact-inner">
            <div>
              <span className="estate-label">ELIOS REAL ESTATE</span>
              <h2>Let's discuss your <span>property goals.</span></h2>
              <p>Connect with our team about land opportunities, development, valuation or real estate advisory.</p>
            </div>
            <a href="mailto:estate@eliosgroups.com" className="estate-email-link">estate@eliosgroups.com <ArrowUpRight size={18} /></a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default EliosRealEstate;
