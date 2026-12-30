
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Introduction from "../components/Introduction";
import BusinessDivisions from "../components/BusinessDivisions";
import WhyChooseElios from "../components/WhyChooseElios";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import VideoSection from "../components/VideoSection";

import useScrollReveal from "../hooks/useScrollReveal";

import "./Home.css";

function Home() {
  // Initialize scroll reveal animations
  useScrollReveal();

  return (
    <div className="home-page">
      <Navbar />

      <main>
        <Hero />
        <Introduction />
        <VideoSection />
        <BusinessDivisions />
        <WhyChooseElios />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
