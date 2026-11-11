import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { servicesData } from "@/data/services";
import { plainCopy } from "@/data/plainCopy";

const SITE = "TechWale";
const DEFAULT_DESC =
  "Shared WhatsApp team inboxes, sales oversight, vendor automation and GST-ready CRM. Flat monthly pricing with zero per-user fees.";

const pages: Record<string, { title: string; desc: string }> = {
  "/": { title: "TechWale — WhatsApp inbox, CRM & automation for growing businesses", desc: DEFAULT_DESC },
  "/services": { title: "Platforms", desc: "Seven ready-to-use WhatsApp and business platforms. Pick one or combine them, all with flat monthly pricing." },
  "/pricing": { title: "Pricing", desc: "Simple, flat pricing for every platform and turnkey bundle. No per-user fees." },
  "/work": { title: "Our work", desc: "Case studies from real production platforms built by TechWale." },
  "/integrations": { title: "Tech stack", desc: "The proven technology behind every TechWale platform." },
  "/about": { title: "About us", desc: "Founded in Mumbai by the engineers behind Numberwale.com." },
  "/contact": { title: "Contact", desc: "Talk to the engineers who will build your platform. We reply within one business day." },
};

const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/** Keeps the browser tab title and description in sync with the current route. */
export const RouteMeta: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    let title = "";
    let desc = DEFAULT_DESC;

    const slug = pathname.startsWith("/services/") ? pathname.split("/")[2] : pathname.replace("/", "");
    const service = servicesData.find((s) => s.id === slug);

    if (service) {
      title = `${service.shortName} — ${plainCopy[service.id]?.short ?? service.tagline}`;
      desc = plainCopy[service.id]?.sub ?? service.tagline;
    } else if (pathname.startsWith("/legal/")) {
      title = `${pathname.split("/")[2].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`;
    } else if (pages[pathname]) {
      title = pages[pathname].title;
      desc = pages[pathname].desc;
    } else {
      title = pages["/"].title;
    }

    const full = pathname === "/" || !title ? title || pages["/"].title : `${title} | ${SITE}`;
    document.title = full;
    setMeta("description", desc);
    setMeta("og:title", full, "property");
    setMeta("og:description", desc, "property");
  }, [pathname]);

  return null;
};
