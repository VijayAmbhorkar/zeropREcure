import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import CustomCursor from "./components/common/CustomCursor";
import Footer from "./components/common/Footer";
import LivePreloader from "./components/common/LivePreloader";
import Navbar from "./components/common/Navbar";
import ScrollToTop from "./components/common/ScrollToTop";
import Home from "./pages/Home";

const WasteGuide = lazy(() => import("./pages/WasteGuide"));
const WhereWasteGoes = lazy(() => import("./pages/WhereWasteGoes"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));

export default function App() {
  const [appReady, setAppReady] = useState(false);

  // Sync HTML boot preloader with React readiness so no flash or blank screen occurs
  useEffect(() => {
    document.documentElement.classList.toggle("app-booted", appReady);
  }, [appReady]);

  useEffect(() => {
    let isMounted = true;

    const markReady = () => {
      if (isMounted && navigator.onLine) {
        setAppReady(true);
      }
    };

    const handleOffline = () => {
      if (isMounted) setAppReady(false);
    };

    const handleOnline = () => {
      if (isMounted && document.readyState === "complete") {
        setAppReady(true);
      }
    };

    const waitForApp = async () => {
      if (!navigator.onLine) {
        if (isMounted) setAppReady(false);
        return;
      }

      const loadPromise =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise((resolve) =>
              window.addEventListener("load", resolve, { once: true }),
            );

      const fontsPromise =
        document.fonts && document.fonts.ready
          ? document.fonts.ready
          : Promise.resolve();

      await Promise.all([loadPromise, fontsPromise]);
      markReady();
    };

    waitForApp();

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      isMounted = false;
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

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
        <Suspense fallback={<LivePreloader compact />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/waste-guide" element={<WasteGuide />} />
            <Route path="/where-waste-goes" element={<WhereWasteGoes />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <LivePreloader appReady={appReady} />
    </BrowserRouter>
  );
}
