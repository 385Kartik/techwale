/**
 * IndexNow: tells Bing (and the other IndexNow engines) the moment a page is added or changed.
 * Google does not use IndexNow; it reads the sitemap.
 *
 *   node scripts/indexnow.mjs fingerprint [distDir] > out.json
 *       Hash of each sitemap page's visible content (title, description, body text), ignoring
 *       scripts, styles and hashed asset links, so a JS-only rebuild does not count as a change.
 *   node scripts/indexnow.mjs changed before.json after.json [--wait]
 *       Submit the pages that are new or whose content differs. With --wait, first poll the live
 *       site until it serves the new version (the server deploys main about a minute after a merge).
 *   node scripts/indexnow.mjs all
 *       Submit every page in the live sitemap.
 *   node scripts/indexnow.mjs /guides/some-page https://techwale.in/other-page ...
 *       Submit the given pages.
 */
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const SITE = "https://techwale.in";
const HOST = "techwale.in";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const WAIT_MINUTES = 15;

/** The key is public by design: IndexNow verifies it by fetching public/<key>.txt from the site. */
async function readKey() {
  const files = await readdir(resolve(process.cwd(), "public"));
  const keyFile = files.find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  if (!keyFile) throw new Error("No IndexNow key file (public/<32 hex>.txt) found");
  return keyFile.slice(0, -4);
}

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const toPath = (url) => new URL(url, SITE).pathname.replace(/\/$/, "") || "/";

function fingerprint(html) {
  const pick = (re) => html.match(re)?.[1] ?? "";
  const title = pick(/<title>([\s\S]*?)<\/title>/);
  const description = pick(/<meta name="description" content="([^"]*)"/);
  const body = pick(/<body[^>]*>([\s\S]*)<\/body>/)
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/g, "")
    .replace(/<link [^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return createHash("sha256").update(`${title}\n${description}\n${body}`).digest("hex").slice(0, 16);
}

async function fingerprintDist(dir = "dist") {
  const dist = resolve(process.cwd(), dir);
  const out = {};
  for (const url of locs(await readFile(resolve(dist, "sitemap.xml"), "utf8"))) {
    const path = toPath(url);
    const file = path === "/" ? "index.html" : `${path.slice(1)}/index.html`;
    out[path] = fingerprint(await readFile(resolve(dist, file), "utf8"));
  }
  return out;
}

async function liveFingerprint(path) {
  const res = await fetch(`${SITE}${path}`, { headers: { "cache-control": "no-cache" } });
  return res.ok ? fingerprint(await res.text()) : null;
}

async function waitForDeploy(after, changed) {
  const sample = changed[0];
  const deadline = Date.now() + WAIT_MINUTES * 60_000;
  while (Date.now() < deadline) {
    if ((await liveFingerprint(sample)) === after[sample]) return;
    console.log(`waiting for ${sample} to go live...`);
    await new Promise((r) => setTimeout(r, 20_000));
  }
  throw new Error(`${sample} did not go live within ${WAIT_MINUTES} minutes; nothing submitted`);
}

async function submit(paths) {
  if (!paths.length) return console.log("No changed pages; nothing to submit.");
  const key = await readKey();
  const keyLocation = `${SITE}/${key}.txt`;
  const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : ""));
  if (live.trim() !== key) throw new Error(`Key file is not live at ${keyLocation}; deploy it first`);

  const urlList = [...new Set(paths.map(toPath))].map((p) => `${SITE}${p === "/" ? "/" : p}`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
  });
  // 200 = accepted, 202 = accepted while the key is being verified. Anything else is a failure.
  console.log(`IndexNow ${res.status} for ${urlList.length} URL(s):\n  ${urlList.join("\n  ")}`);
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow rejected the request (${res.status}): ${await res.text()}`);
  }
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === "fingerprint") {
  console.log(JSON.stringify(await fingerprintDist(args[0]), null, 2));
} else if (cmd === "changed") {
  const [beforeFile, afterFile] = args;
  const before = beforeFile && beforeFile !== "-" ? JSON.parse(await readFile(beforeFile, "utf8")) : {};
  const after = JSON.parse(await readFile(afterFile, "utf8"));
  const changed = Object.keys(after).filter((p) => before[p] !== after[p]);
  if (changed.length && args.includes("--wait")) await waitForDeploy(after, changed);
  await submit(changed);
} else if (cmd === "all") {
  await submit(locs(await fetch(`${SITE}/sitemap.xml`).then((r) => r.text())));
} else if (cmd) {
  await submit([cmd, ...args]);
} else {
  console.log("Usage: node scripts/indexnow.mjs fingerprint | changed <before> <after> [--wait] | all | <url>...");
  process.exitCode = 1;
}
