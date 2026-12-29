
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

// Business Divisions
import EliosTechnologies from "./Pages/Divisions/EliosTechnologies";
import EliosTrade from "./Pages/Divisions/EliosTrade";
import EliosEnergies from "./Pages/Divisions/EliosEnergies";
import EliosRealEstate from "./Pages/Divisions/EliosRealEstate";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC WEBSITE */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* BUSINESS DIVISIONS */}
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

        {/* UNKNOWN ROUTES */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
