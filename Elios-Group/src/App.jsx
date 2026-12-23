
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

import EliosTechnologies from "./Pages/Divisions/EliosTechnologies";
import EliosTrade from "./Pages/Divisions/EliosTrade";
import EliosEnergies from "./Pages/Divisions/EliosEnergies";
import EliosRealEstate from "./Pages/Divisions/EliosRealEstate";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/portfolio/technologies"
          element={<EliosTechnologies />}
        />

        <Route
          path="/portfolio/trade"
          element={<EliosTrade />}
        />

        <Route
          path="/portfolio/energies"
          element={<EliosEnergies />}
        />

        <Route
          path="/portfolio/real-estate"
          element={<EliosRealEstate />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
