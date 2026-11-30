import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeo, SITE_URL, type Seo } from "@/seo/meta";

const upsert = (selector: string, create: () => HTMLElement, attr: string, value: string) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const meta = (key: "name" | "property", name: string, content: string) =>
  upsert(
    `meta[${key}="${name}"]`,
    () => {
      const el = document.createElement("meta");
      el.setAttribute(key, name);
      return el;
    },
    "content",
    content
  );

/** Writes one page's SEO data into <head>. */
export const applyHead = (seo: Seo) => {
  const canonical = `${SITE_URL}${seo.path}`;

  document.title = seo.title;
  meta("name", "description", seo.description);
  meta("name", "robots", seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
  meta("property", "og:title", seo.title);
  meta("property", "og:description", seo.description);
  meta("property", "og:url", canonical);
  meta("property", "og:image", seo.image);
  meta("name", "twitter:title", seo.title);
  meta("name", "twitter:description", seo.description);
  meta("name", "twitter:image", seo.image);
  upsert(
    'link[rel="canonical"]',
    () => {
      const el = document.createElement("link");
      el.setAttribute("rel", "canonical");
      return el;
    },
    "href",
    canonical
  );

  // Structured data from the first page load must not follow the visitor to another page.
  const ld = document.getElementById("seo-jsonld");
  if (ld && ld.dataset.path !== seo.path) ld.remove();
};

/** Keeps head tags in step with client-side navigation. Prerendered HTML already carries them on first load. */
export const RouteMeta: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    applyHead(getSeo(pathname));
  }, [pathname]);

  return null;
};
