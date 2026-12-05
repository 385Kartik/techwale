import React, { Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { RouteMeta } from "@/components/RouteMeta";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { FloatingScrollbar } from "@/components/FloatingScrollbar";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import {
  AboutPage,
  AdminLeadsPage,
  ContactPage,
  CustomSoftwarePage,
  IntegrationsPage,
  LegalPage,
  PricingPage,
  ServiceDetailPage,
  SeoDocPage,
  ServicesPage,
  ToolsPage,
} from "@/routes";
import { SEO_DOC_PATHS } from "@/seo/meta";

// Scroll to top on route navigation (links with a #section keep their own position)
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
};

/** Router-agnostic app: the browser wraps it in BrowserRouter, the prerender step in StaticRouter. */
export const App: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <RouteMeta />
      <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-orange-500 selection:text-white font-sans antialiased">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/chatbox" element={<ServiceDetailPage serviceId="chatbox" />} />
              {/* WaveConnect is now ChatBox */}
              <Route path="/waveconnect" element={<Navigate to="/services/chatbox" replace />} />
              <Route path="/services/waveconnect" element={<Navigate to="/services/chatbox" replace />} />
              <Route path="/compare" element={<Navigate to="/pricing" replace />} />
              {/* TeamWA is now ChatSy */}
              <Route path="/teamwa" element={<Navigate to="/services/chatsy" replace />} />
              <Route path="/services/teamwa" element={<Navigate to="/services/chatsy" replace />} />
              <Route path="/services/:id" element={<ServiceDetailPage />} />
              <Route path="/chatsy" element={<ServiceDetailPage serviceId="chatsy" />} />
              <Route path="/vendorflow" element={<ServiceDetailPage serviceId="vendorflow" />} />
              <Route path="/crm-erp" element={<ServiceDetailPage serviceId="crm-erp" />} />
              <Route path="/storefront" element={<ServiceDetailPage serviceId="storefront" />} />
              <Route path="/ai-customer-bot" element={<ServiceDetailPage serviceId="ai-customer-bot" />} />
              <Route path="/browser-extension" element={<ServiceDetailPage serviceId="browser-extension" />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/custom-software" element={<CustomSoftwarePage />} />
              <Route path="/integrations" element={<IntegrationsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminLeadsPage />} />
              <Route path="/legal/:slug" element={<LegalPage />} />
              {[...SEO_DOC_PATHS].map((p) => (
                <Route key={p} path={p} element={<SeoDocPage />} />
              ))}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppFloatingButton />
        <FloatingScrollbar />
        <LeadCapturePopup />
      </div>
    </>
  );
};

export default App;
