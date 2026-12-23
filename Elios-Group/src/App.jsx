
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

import EliosTechnologies from "./Pages/divisions/EliosTechnologies";
import EliosTrade from "./Pages/divisions/EliosTrade";
import EliosEnergies from "./Pages/divisions/EliosEnergies";
import EliosRealEstate from "./Pages/divisions/EliosRealEstate";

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
