import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { PhishingPage } from "./pages/PhishingPage";
import { DigitalArrestPage } from "./pages/DigitalArrestPage";
import { MaliciousAppsPage } from "./pages/MaliciousAppsPage";
import { CyberToolsPage } from "./pages/CyberToolsPage";
import { QuizPage } from "./pages/QuizPage";
import { SafetyTipsPage } from "./pages/SafetyTipsPage";
import { ReportPage } from "./pages/ReportPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#040711] cyber-grid-bg text-slate-100">
        <Navbar />
        <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/phishing" element={<PhishingPage />} />
            <Route path="/digital-arrest" element={<DigitalArrestPage />} />
            <Route path="/malicious-apps" element={<MaliciousAppsPage />} />
            <Route path="/cyber-tools" element={<CyberToolsPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/safety-tips" element={<SafetyTipsPage />} />
            <Route path="/report" element={<ReportPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
