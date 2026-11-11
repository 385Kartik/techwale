import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { RouteMeta } from "@/components/RouteMeta";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { FloatingScrollbar } from "@/components/FloatingScrollbar";
import { HomePage } from "@/pages/HomePage";
const WorkPage = lazy(() => import("@/pages/WorkPage").then((m) => ({ default: m.WorkPage })));
const ServicesPage = lazy(() => import("@/pages/ServicesPage").then((m) => ({ default: m.ServicesPage })));
const PricingPage = lazy(() => import("@/pages/PricingPage").then((m) => ({ default: m.PricingPage })));
const IntegrationsPage = lazy(() => import("@/pages/IntegrationsPage").then((m) => ({ default: m.IntegrationsPage })));
const AboutPage = lazy(() => import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import("@/pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import("@/pages/LegalPage").then((m) => ({ default: m.LegalPage })));
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetailPage").then((m) => ({ default: m.ServiceDetailPage })));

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
      <RouteMeta />
      <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-orange-500 selection:text-white font-sans antialiased">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/waveconnect" element={<ServiceDetailPage serviceId="waveconnect" />} />
            <Route path="/services/waveconnect" element={<ServiceDetailPage serviceId="waveconnect" />} />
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
          </Suspense>
        </main>
        <Footer />
        <WhatsAppFloatingButton />
        <FloatingScrollbar />
      </div>
    </Router>
  );
};

export default App;
