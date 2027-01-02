import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import CustomCursor from "./components/common/CustomCursor";
import Footer from "./components/common/Footer";
import LivePreloader from "./components/common/LivePreloader";
import Navbar from "./components/common/Navbar";
import ScrollToTop from "./components/common/ScrollToTop";
import { ROUTES } from "./data/siteConfig";
import Home from "./pages/Home";

const PickUpYourWaste = lazy(() => import("./pages/PickUpYourWaste"));
const WhereWasteGoes = lazy(() => import("./pages/WhereWasteGoes"));
const About = lazy(() => import("./pages/About"));
const EventRegistration = lazy(() => import("./pages/EventRegistration"));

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
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.PICKUP_YOUR_WASTE} element={<PickUpYourWaste />} />
            <Route
              path={ROUTES.LEGACY_WASTE_GUIDE}
              element={<Navigate to={ROUTES.PICKUP_YOUR_WASTE} replace />}
            />
            <Route path={ROUTES.WHERE_WASTE_GOES} element={<WhereWasteGoes />} />
            <Route path={ROUTES.ABOUT} element={<About />} />
            <Route path={ROUTES.EVENT_REGISTRATION} element={<EventRegistration />} />
            <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <LivePreloader appReady={appReady} />
    </BrowserRouter>
  );
}
