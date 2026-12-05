/* Code-split pages that can also be loaded up front, so prerendered HTML hydrates without a flash. */
import { lazy, type ComponentType } from "react";
import { SEO_DOC_PATHS } from "@/seo/meta";

function page<P extends object>(load: () => Promise<ComponentType<P>>) {
  let Ready: ComponentType<P> | null = null;
  const Lazy = lazy(() => load().then((C) => ({ default: C }))) as unknown as ComponentType<P>;
  const Page = (props: P) => (Ready ? <Ready {...props} /> : <Lazy {...props} />);
  return Object.assign(Page, {
    preload: () =>
      load().then((C) => {
        Ready = C;
      }),
  });
}

export const ServicesPage = page(() => import("@/pages/ServicesPage").then((m) => m.ServicesPage));
export const PricingPage = page(() => import("@/pages/PricingPage").then((m) => m.PricingPage));
export const IntegrationsPage = page(() => import("@/pages/IntegrationsPage").then((m) => m.IntegrationsPage));
export const AboutPage = page(() => import("@/pages/AboutPage").then((m) => m.AboutPage));
export const ContactPage = page(() => import("@/pages/ContactPage").then((m) => m.ContactPage));
export const LegalPage = page(() => import("@/pages/LegalPage").then((m) => m.LegalPage));
export const ServiceDetailPage = page(() => import("@/pages/ServiceDetailPage").then((m) => m.ServiceDetailPage));
export const ToolsPage = page(() => import("@/pages/ToolsPage").then((m) => m.ToolsPage));
export const CustomSoftwarePage = page(() => import("@/pages/CustomSoftwarePage").then((m) => m.CustomSoftwarePage));
export const AdminLeadsPage = page(() => import("@/pages/AdminLeadsPage").then((m) => m.AdminLeadsPage));
export const SeoDocPage = page(() => import("@/pages/SeoDocPage").then((m) => m.SeoDocPage));

const all = [
  ServicesPage,
  PricingPage,
  IntegrationsPage,
  AboutPage,
  ContactPage,
  LegalPage,
  ServiceDetailPage,
  ToolsPage,
  CustomSoftwarePage,
  AdminLeadsPage,
  SeoDocPage,
];

export const preloadAll = () => Promise.all(all.map((p) => p.preload()));

const byPath: Record<string, { preload: () => Promise<void> }> = {
  "/services": ServicesPage,
  "/pricing": PricingPage,
  "/integrations": IntegrationsPage,
  "/about": AboutPage,
  "/contact": ContactPage,
  "/tools": ToolsPage,
  "/custom-software": CustomSoftwarePage,
  "/admin": AdminLeadsPage,
};

export const preloadRoute = (pathname: string): Promise<void> => {
  const path = pathname.replace(/(.)\/+$/, "$1");
  if (byPath[path]) return byPath[path].preload();
  if (path.startsWith("/legal/")) return LegalPage.preload();
  if (SEO_DOC_PATHS.has(path)) return SeoDocPage.preload();
  const isService = path.startsWith("/services/") || ["/chatbox", "/chatsy", "/vendorflow", "/crm-erp", "/storefront", "/ai-customer-bot", "/browser-extension"].includes(path);
  return isService ? ServiceDetailPage.preload() : Promise.resolve();
};
