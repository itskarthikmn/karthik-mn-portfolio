// Guards against claims the Master Professional Profile marks "Do not use",
// and checks that every link is well-formed. Run with `npm test`.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import * as data from "./profile";

const text = JSON.stringify(data);

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return sourceFiles(p);
    return /\.(tsx?|html|css)$/.test(f) && !f.endsWith(".test.ts") ? [p] : [];
  });
}
const allSource = [...sourceFiles("src"), "index.html"].map((f) => readFileSync(f, "utf8")).join("\n");

describe("content accuracy", () => {
  it.each([
    ["Spring Boot", /spring\s*boot/i],
    ["voice authentication", /voice auth/i],
    ["MVVM claim for Anthar-Jala Watch", /\bMVVM\b/],
    ["Computer Science as the degree", /computer science/i],
    ["Guinness record holder", /record holder/i],
    ["hackathon winner", /navotthana[^"]*winner|winner[^"]*navotthana/i],
    ["published paper", /\bpublished\b(?! by)/i],
    ["Junior Software Engineer title", /junior software engineer/i],
    ["business development", /business development/i],
    ["24-hour build for Star Pitch", /built in 24|24-hour build/i],
    ["real-time API claims", /real-time API/i],
  ])("does not claim %s", (_label, pattern) => {
    expect(allSource).not.toMatch(pattern);
  });

  it("uses the approved title, degree and research status", () => {
    expect(data.profile.role).toBe("Junior Software Developer");
    expect(text).toContain("Information Science & Engineering");
    expect(data.research.status).toBe("Accepted – Awaiting Publication");
  });

  it("keeps the only percentages to the verified school marks", () => {
    const pct = text.match(/\d+(\.\d+)?%/g) ?? [];
    expect(pct.sort()).toEqual(["93.83%", "95.2%"]);
  });

  it("does not include private identifiers", () => {
    // register numbers, date of birth, parents' names
    expect(allSource).not.toMatch(/20200477676|834271|23-01-2005|NARAYAN|SHOBHA/i);
  });

  it("prints the correct LinkedIn address, never the other engineer's", () => {
    expect(data.profile.linkedin).toBe("https://www.linkedin.com/in/karthik-mn-98645327a");
    expect(allSource).not.toMatch(/linkedin\.com\/in\/karthik-mn(?!-98645327a)/);
  });
});

describe("security gates", () => {
  it("hides links for repositories with unresolved exposures", () => {
    const byId = Object.fromEntries(data.projects.map((p) => [p.id, p]));
    if (!data.PUBLISH_GATES.bandhavyaCode) expect(byId["bandhavya-trophy"].codeUrl).toBeUndefined();
    if (!data.PUBLISH_GATES.freshFruitsLive) expect(byId["fresh-fruits"].liveUrl).toBeUndefined();
    if (!data.PUBLISH_GATES.antharJalaCode) expect(byId["anthar-jala-watch"].codeUrl).toBeUndefined();
    if (!data.PUBLISH_GATES.jarvisCode) expect(byId["personal-ai-jarvis"].codeUrl).toBeUndefined();
  });

  it("contains no secrets", () => {
    expect(allSource).not.toMatch(/AIza[0-9A-Za-z_-]{20,}|rzp_(live|test)_|sk_live_|-----BEGIN/);
  });
});

describe("links", () => {
  const urls = [...text.matchAll(/https?:\/\/[^"\\\s]+/g)].map((m) => m[0]);
  it("are all https", () => {
    expect(urls.length).toBeGreaterThan(5);
    for (const u of urls) expect(u).toMatch(/^https:\/\//);
  });
  it("do not point at the retired Fresh Fruits address", () => {
    expect(text).not.toContain("fresh-fruits-phi-five");
  });
});
