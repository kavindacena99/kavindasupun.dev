import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { join, resolve } from "node:path";
import {
  routes,
  site,
  portfolioContent as data,
  serviceById,
} from "../src/content/portfolio.js";
import { PUBLIC_PROJECT_IDS } from "../src/content/publicProjects.js";
import { structuredData, discoveryFiles } from "../src/content/seo.js";

const root = resolve(process.argv[2] || "dist");
const documents = new Map();
const titles = new Set();
for (const [path, page] of Object.entries(routes)) {
  const html = await readFile(join(root, path, "index.html"), "utf8");
  assert.doesNotMatch(
    html,
    /<!--(?:app-html|seo-head)-->|opacity:\s*0(?:;|")|undefined|Freelance AI Engineer/,
  );
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, path);
  documents.set(path, { html, ids });
  const canonical = new URL(path, site.url).href;
  const title = page.title.replaceAll("&", "&amp;");
  assert(!titles.has(title));
  titles.add(title);
  assert(html.includes("<title>" + title + "</title>"));
  assert(html.includes('rel="canonical" href="' + canonical + '"'));
  assert(html.includes('property="og:url" content="' + canonical + '"'));
  for (const name of ["og:title", "twitter:title"])
    assert(html.includes(name + '" content="' + title + '"'));
  for (const name of ["description", "og:description", "twitter:description"])
    assert(
      html.includes(
        name + '" content="' + page.description.replaceAll("&", "&amp;") + '"',
      ),
    );
  const graph = JSON.parse(
    html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
  );
  assert.deepEqual(graph, structuredData(path));
  const pageNode = graph["@graph"].find(
    (item) => item.url === canonical && item["@id"].endsWith("#page"),
  );
  assert.equal(pageNode.name, page.title);
  assert.equal(pageNode.description, page.description);
  assert.equal(
    graph["@graph"].filter((item) => item["@type"] === "Person").length,
    1,
  );
  assert(html.includes("mailto:" + data.contact.email));
  assert(html.includes("mailto:" + data.contact.alternateEmail));
}
for (const id of [
  "services",
  "projects",
  "experience",
  "skills",
  "about",
  "contact",
])
  assert(documents.get("/").ids.includes(id));
for (const [path, { html }] of documents) {
  for (const [, link] of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
    const url = new URL(link, new URL(path, site.url));
    if (url.origin !== new URL(site.url).origin) continue;
    if (url.pathname.endsWith("/")) {
      const target = documents.get(url.pathname);
      assert(target, link);
      if (url.hash) assert(target.ids.includes(url.hash.slice(1)), link);
      if (url.search)
        assert(serviceById(url.searchParams.get("service")), link);
    } else await access(join(root, url.pathname));
  }
}
const work = documents.get("/work/").html;
const discovery = discoveryFiles();
for (const path of documents.keys()) {
  const url = new URL(path, site.url).href;
  assert(discovery["sitemap.xml"].includes("<loc>" + url + "</loc>"));
  assert(discovery["llms.txt"].includes("(" + url + ")"));
}
for (const [, target] of discovery["llms.txt"].matchAll(
  /\]\((https:\/\/[^)]+)\)/g,
)) {
  const url = new URL(target);
  if (url.origin !== new URL(site.url).origin) continue;
  const page = documents.get(url.pathname);
  assert(page, target);
  if (url.hash) assert(page.ids.includes(url.hash.slice(1)), target);
}
assert(work.includes(data.upcoming.name));
assert(documents.get("/").html.includes(data.upcoming.name));
const listed = structuredData("/work/")["@graph"].find(
  (item) => item.url === site.url + "work/",
).mainEntity.itemListElement;
assert.deepEqual(
  listed.map((entry) => entry.item.codeRepository),
  data.projects.items.map((p) => p.links.github),
);
assert.deepEqual(
  Array.from(
    work.matchAll(/<article data-case="true" id="([^"]+)"/g),
    (m) => m[1],
  ),
  PUBLIC_PROJECT_IDS,
);
for (const project of data.projects.items) {
  assert(work.includes(project.title.replaceAll("&", "&amp;")));
  assert(work.includes(project.links.github));
  assert(work.includes(project.decision.replaceAll("&", "&amp;")));
  assert(work.includes(project.contribution.replaceAll("&", "&amp;")));
  assert(work.includes(project.problem.replaceAll("&", "&amp;")));
}
assert(work.includes('rel="noopener noreferrer"'));
for (const item of data.services.items) {
  assert(documents.get("/services/").ids.includes(item.id));
  assert(
    documents
      .get("/services/")
      .html.includes('href="/contact/?service=' + item.id + '"'),
  );
  if (item.relatedProject) {
    const article = work
      .split('id="' + item.relatedProject + '"')[1]
      .split("</article>")[0];
    assert(article.includes('href="/contact/?service=' + item.id + '"'));
  }
}
assert(documents.get("/about/").html.includes(data.academy.url));
const cv = documents
  .get("/about/")
  .html.match(/href="(\/[^"]+\.pdf)" download/);
assert(cv, "Missing downloadable CV");
assert.equal(
  (await readFile(join(root, cv[1]))).toString("ascii", 0, 5),
  "%PDF-",
);
await access(join(root, site.image));
for (const [name, expected] of Object.entries(discoveryFiles()))
  assert.equal(await readFile(join(root, name), "utf8"), expected);
console.log(
  "Verified static pages, assets, links, case studies, discovery and metadata.",
);
