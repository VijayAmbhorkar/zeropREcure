import { BrowserRouter, Route, Routes } from "react-router-dom";
import CustomCursor from "./components/common/CustomCursor";
import Footer from "./components/common/Footer";
import Navbar from "./components/common/Navbar";
import ScrollToTop from "./components/common/ScrollToTop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import WasteGuide from "./pages/WasteGuide";
import WhereWasteGoes from "./pages/WhereWasteGoes";

export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ScrollToTop />
      <CustomCursor />
      <Navbar />
      <main className="precure-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/waste-guide" element={<WasteGuide />} />
          <Route path="/where-waste-goes" element={<WhereWasteGoes />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
