import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import FooterScreen from "./components/footer";
import SmoothLoader from "./components/SmoothLoader";
import AppRoutes from "./routes/AppRoutes";
import CustomCursor from "./components/CustomCursor";
import "./i18n";

gsap.registerPlugin(ScrollTrigger);

function LenisGsapSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
  }, []);

  return null;
}

function AppContent() {
  return (
    <>
      <LenisGsapSync />
      <CustomCursor />
      <ScrollToTop />
      <SmoothLoader />
      <Navbar />
      <div className="container">
        <AppRoutes />
      </div>
      <FooterScreen />
    </>
  );
}

function App() {
  if (typeof window === "undefined") {
    return (
      <>
        <Navbar />
        <div className="container">
          <AppRoutes />
        </div>
        <FooterScreen />
      </>
    );
  }

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <AppContent />
    </ReactLenis>
  );
}

export default App;
