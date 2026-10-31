import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve, join } from "node:path";
import { portfolioContent, site } from "../src/content/portfolio.js";

const directory = resolve(process.argv[2] || "dist");
const html = await readFile(join(directory, "index.html"), "utf8");
assert.ok(!html.includes("<!--app-html-->"), "Static render must replace the app marker.");
assert.ok(!html.includes("<!--seo-head-->"), "Metadata must be generated.");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(ids.length, new Set(ids).size, "Static document IDs must be unique.");
for (const match of html.matchAll(/\bhref="#([^"]+)"/g)) {
  assert.ok(ids.includes(match[1]), "Missing internal link target: " + match[1]);
}
for (const item of portfolioContent.navigation) assert.ok(ids.includes(item.sectionId));
for (const project of portfolioContent.projects.items) {
  assert.ok(html.includes(project.title.replaceAll("&", "&amp;")));
  assert.ok(html.includes(project.links.github));
}
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.equal((html.match(/<details\b/g) || []).length, 3);
assert.ok(html.includes('rel="noopener noreferrer"'));
assert.ok(html.includes("Software Engineer | Freelance AI Engineer"));
const data = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(data, "Structured data must be present.");
assert.equal(JSON.parse(data[1])["@graph"].filter((item) => item["@type"] === "Person").length, 1);
for (const match of html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)) {
  await access(resolve(directory, match[1]));
}
await access(join(directory, site.image));
for (const name of ["robots.txt", "sitemap.xml", "llms.txt"]) await access(join(directory, name));
assert.ok(!/opacity:\s*0(?:;|")/.test(html), "Essential static content must not start invisible.");
console.log("Verified prerendered content, metadata, structured data, local assets, and internal links.");
