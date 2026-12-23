import { useEffect } from "react";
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
  Cable,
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
  Target,
  Route,
  PackageCheck
} from "lucide-react";

import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import "./EliosTrade.css";

function EliosTrade() {
  useEffect(() => {
    const elements = document.querySelectorAll(`
      .trade-intro-grid > *,
      .trade-section-heading,
      .trade-category,
      .trade-approach-heading,
      .trade-process-card,
      .trade-benefits-inner > *,
      .trade-cta-inner > *,
      .trade-contact-inner > *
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

    elements.forEach((element) => {
      element.classList.add("trade-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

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
        { icon: BadgeCheck, title: "Safety Signage and Equipment", description: "Warning signs, safety notices, barriers and workplace safety accessories." }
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
        { icon: Handshake, title: "Framework and Managed Supply", description: "Supply arrangements designed around recurring organisational requirements." },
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

  return (
    <>
      <Navbar />

      <main className="trade-page">
        <section className="trade-hero">
          <div className="trade-hero-pattern" />
          <div className="trade-hero-orb trade-orb-one" />
          <div className="trade-hero-orb trade-orb-two" />

          <div className="trade-container trade-hero-content">
            <div className="trade-breadcrumb">
              <Link to="/">Home</Link><span>/</span><span>Our Portfolio</span><span>/</span><strong>Trade and Supplies</strong>
            </div>

            <span className="trade-eyebrow">ELIOS GROUP LIMITED</span>
            <h1>Supplying What<br /><span>Moves Business Forward.</span></h1>
            <p>
              Reliable sourcing, quality supplies and coordinated procurement
              solutions for offices, industries and development projects.
            </p>

            <div className="trade-hero-actions">
              <a href="#trade-services" className="trade-primary-btn">Explore Our Supplies <ArrowUpRight size={18} /></a>
              <Link to="/contact" className="trade-secondary-btn">Talk to Our Team <ArrowRight size={18} /></Link>
            </div>

            <div className="trade-hero-tags">
              <span>Procurement</span><span>Industrial Supplies</span><span>Logistics</span>
            </div>
          </div>

          <div className="trade-hero-visual" aria-hidden="true">
            <div className="trade-visual-ring ring-one" />
            <div className="trade-visual-ring ring-two" />
            <div className="trade-visual-icon"><PackageCheck size={82} strokeWidth={1.1} /></div>
            <div className="trade-floating-card floating-card-top"><Package size={19} /><span>Quality Supplies</span></div>
            <div className="trade-floating-card floating-card-bottom"><Truck size={19} /><span>Coordinated Delivery</span></div>
          </div>
          <div className="trade-rainbow-line" />
        </section>

        <section className="trade-intro section-padding">
          <div className="trade-container trade-intro-grid">
            <div className="trade-section-heading">
              <span className="trade-label">ABOUT THE DIVISION</span>
              <h2>Dependable supply solutions for <span>everyday operations.</span></h2>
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
              <a href="#trade-services" className="trade-text-link">Discover our capabilities <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="trade-services section-padding" id="trade-services">
          <div className="trade-container">
            <div className="trade-services-heading trade-section-heading">
              <div>
                <span className="trade-label">WHAT WE SUPPLY</span>
                <h2>Our Trade <span>and Supply Solutions</span></h2>
              </div>
              <p>From everyday office essentials to specialised industrial and project materials, we support a broad range of supply requirements.</p>
            </div>

            <div className="trade-category-list">
              {categories.map((category) => {
                const CategoryIcon = category.icon;
                return (
                  <article className="trade-category" key={category.number}>
                    <div className="trade-category-heading">
                      <span className="trade-category-number">{category.number}</span>
                      <div className="trade-category-icon"><CategoryIcon size={27} /></div>
                      <div className="trade-category-title">
                        <h3>{category.title}</h3>
                        <p>{category.description}</p>
                      </div>
                    </div>
                    <div className="trade-service-grid">
                      {category.services.map((service, index) => {
                        const ServiceIcon = service.icon;
                        return (
                          <div className="trade-service-card" key={`${category.number}-${index}`}>
                            <div className="trade-service-icon"><ServiceIcon size={21} /></div>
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

        <section className="trade-process section-padding">
          <div className="trade-container">
            <div className="trade-approach-heading">
              <span className="trade-label">HOW WE WORK</span>
              <h2>A clear process from request <span>to delivery.</span></h2>
              <p>We organise each supply request around your specifications, timelines and operational priorities.</p>
            </div>
            <div className="trade-process-grid">
              {process.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="trade-process-card" key={item.number}>
                    <div className="trade-process-top"><span>{item.number}</span><Icon size={25} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="trade-benefits section-padding">
          <div className="trade-container trade-benefits-inner">
            <div>
              <span className="trade-label">THE VALUE WE DELIVER</span>
              <h2>Supply partnerships built around <span>your requirements.</span></h2>
            </div>
            <div className="trade-benefits-list">
              <div><CheckCircle2 size={20} /> Sourcing aligned with your specifications</div>
              <div><CheckCircle2 size={20} /> Multiple product categories in one place</div>
              <div><CheckCircle2 size={20} /> Coordinated procurement and logistics</div>
              <div><CheckCircle2 size={20} /> Clear communication and follow-up support</div>
            </div>
          </div>
        </section>

        <section className="trade-cta">
          <div className="trade-container trade-cta-inner">
            <div>
              <span>LET'S SUPPORT YOUR NEXT REQUIREMENT</span>
              <h2>Looking for a reliable<br />supply partner?</h2>
              <p>Share your product specifications or procurement requirements with Elios Trade and Supplies.</p>
            </div>
            <Link to="/contact" className="trade-cta-btn">Request a Discussion <ArrowUpRight size={19} /></Link>
          </div>
        </section>

        <section className="trade-contact">
          <div className="trade-container trade-contact-inner">
            <div>
              <span className="trade-label">ELIOS TRADE AND SUPPLIES</span>
              <h3>Contact our supply team</h3>
              <p>Dar es Salaam, Ubungo, Tanzania</p>
            </div>
            <div className="trade-contact-details">
              <a href="mailto:supply@eliosgroups.com">supply@eliosgroups.com</a>
              <span>+255 687987943</span>
              <span>P.O. Box XXXX, Dar es Salaam</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default EliosTrade;
