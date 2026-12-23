
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

import EliosTechnologies from "./pages/divisions/EliosTechnologies";
import EliosTrade from "./pages/divisions/EliosTrade";
import EliosEnergies from "./pages/divisions/EliosEnergies";
import EliosRealEstate from "./pages/divisions/EliosRealEstate";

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
