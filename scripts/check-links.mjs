// Checks that every external link on the site responds. Usage: npm run check-links
// Reads URLs from src/data/profile.ts and index.html (JSON-LD sameAs).
import { readFileSync } from "node:fs";

const src = readFileSync("src/data/profile.ts", "utf8") + readFileSync("index.html", "utf8");
const GITHUB = "https://github.com/itskarthikmn";
const urls = new Set(
  [...src.matchAll(/https:\/\/[^"'`\s)<]+/g)]
    .map((m) => m[0])
    .filter((u) => !u.includes("__SITE_URL__") && !u.includes("schema.org") && !u.includes("openapi.vercel"))
    .map((u) => u.replace(/[,;]$/, "")),
);
// Template-literal repo links: `${GITHUB}/Repo`
for (const m of src.matchAll(/\$\{GITHUB\}\/([A-Za-z0-9._-]+)/g)) urls.add(`${GITHUB}/${m[1]}`);
urls.add("https://freshfruitshop.vercel.app"); // gated link, still verified

let failed = 0;
for (const url of [...urls].sort()) {
  let status;
  try {
    const res = await fetch(url, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0 link-check" } });
    status = res.status;
  } catch (e) {
    status = String(e.cause?.code ?? e.message);
  }
  // LinkedIn answers bots with 999; treat as reachable but flag it.
  const ok = status === 200 || status === 999;
  if (!ok) failed++;
  console.log(`${ok ? "OK  " : "FAIL"} ${status}\t${url}${status === 999 ? "  (LinkedIn blocks bots; check by hand)" : ""}`);
}
process.exit(failed ? 1 : 0);
