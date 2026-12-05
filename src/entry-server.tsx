/* Build-time only: renders each route to static HTML (see scripts/prerender.mjs). */
import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { preloadAll } from "./routes";

export { getSeo, INDEXABLE_PATHS, SITE_URL, SITE_NAME } from "./seo/meta";
export { getSchema } from "./seo/schema";
export { servicesData } from "./data/services";
export { companyContact } from "./data/company";
export { seoDocs } from "./data/seo-pages/content";

export async function render(path: string): Promise<string> {
  await preloadAll();
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Number.POSITIVE_INFINITY }
  );
  let html = "";
  prelude.setEncoding("utf8");
  for await (const chunk of prelude) html += chunk;
  return html;
}
