import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Inspection from "./pages/Inspection";
import Diagnostic from "./pages/Diagnostic";
import Upgrades from "./pages/Upgrades";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="site-shell">
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inspection" element={<Inspection />} />
          <Route path="/diagnostic" element={<Diagnostic />} />
          <Route path="/upgrades" element={<Upgrades />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
