import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { FloatingScrollbar } from "@/components/FloatingScrollbar";
import { HomePage } from "@/pages/HomePage";
import { WorkPage } from "@/pages/WorkPage";
import { ServicesPage } from "@/pages/ServicesPage";
import { PricingPage } from "@/pages/PricingPage";
import { IntegrationsPage } from "@/pages/IntegrationsPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { LegalPage } from "@/pages/LegalPage";
import { WaveConnectPage } from "@/pages/WaveConnectPage";
import { ServiceDetailPage } from "@/pages/ServiceDetailPage";

// Scroll to top on route navigation
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-orange-500 selection:text-white font-sans antialiased">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/waveconnect" element={<WaveConnectPage />} />
            <Route path="/services/waveconnect" element={<WaveConnectPage />} />
            <Route path="/services/:id" element={<ServiceDetailPage />} />
            <Route path="/teamwa" element={<ServiceDetailPage serviceId="teamwa" />} />
            <Route path="/vendorflow" element={<ServiceDetailPage serviceId="vendorflow" />} />
            <Route path="/crm-erp" element={<ServiceDetailPage serviceId="crm-erp" />} />
            <Route path="/storefront" element={<ServiceDetailPage serviceId="storefront" />} />
            <Route path="/ai-customer-bot" element={<ServiceDetailPage serviceId="ai-customer-bot" />} />
            <Route path="/browser-extension" element={<ServiceDetailPage serviceId="browser-extension" />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/integrations" element={<IntegrationsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal/:slug" element={<LegalPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloatingButton />
        <FloatingScrollbar />
      </div>
    </Router>
  );
};

export default App;
