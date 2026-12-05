/** Full search pages: catalog entry joined with its copy. Imported by SeoDocPage and the prerender step only. */
import { catalog } from "./catalog";
import { solutions } from "./solutions";
import { industries } from "./industries";
import { guides } from "./guides";
import type { SeoDoc } from "./types";

const copy = new Map<string, object>([...solutions, ...industries, ...guides].map((c) => [c.path, c]));

export const seoDocs: SeoDoc[] = catalog.map((meta) => {
  const body = copy.get(meta.path);
  if (!body) throw new Error(`Search page ${meta.path} is in catalog.ts but has no copy`);
  return { ...body, ...meta } as SeoDoc;
});

for (const path of copy.keys()) {
  if (!catalog.some((m) => m.path === path)) throw new Error(`Search page ${path} has copy but no catalog.ts entry`);
}
for (const d of seoDocs) {
  for (const r of d.related) {
    if (r.startsWith("/") && r !== "/pricing" && !copy.has(r)) throw new Error(`${d.path} links to unknown search page ${r}`);
  }
}

const byPath = new Map(seoDocs.map((d) => [d.path, d]));
export const getDoc = (path: string): SeoDoc | undefined => byPath.get(path);
