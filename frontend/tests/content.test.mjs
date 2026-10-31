import test from "node:test";
import assert from "node:assert/strict";
import { portfolioContent, site, contactHref } from "../src/content/portfolio.js";
import { publicProjects, PUBLIC_PROJECT_IDS } from "../src/content/publicProjects.js";
import { discoveryFiles, structuredData, seoHead } from "../src/content/seo.js";

test("public project allowlist is explicit, fixed, and limited to three approved repositories", () => {
  assert.deepEqual(PUBLIC_PROJECT_IDS, ["website-research-agent", "study-notes-assistant", "wildlife-alert-system"]);
  assert.equal(publicProjects.length, 3);
  assert.ok(Object.isFrozen(publicProjects));
  assert.deepEqual(publicProjects.map((project) => project.links.github), [
    "https://github.com/kavindacena99/Scraping-Agent",
    "https://github.com/kavindacena99/RAG_projects",
    "https://github.com/edirisingha20/wild_cat_watch",
  ]);
  assert.equal(publicProjects[2].contributionLabel, "Collaborative contribution");
});

test("employment progression retains exact dates with only one current position", () => {
  const roles = portfolioContent.experience.company.positions;
  assert.deepEqual(roles.map((role) => [role.title, role.start, role.end, role.type]), [
    ["Software Engineer", "2026-10", null, "Full-time"],
    ["Associate Software Engineer", "2025-11", "2026-10", "Full-time"],
    ["Software Engineer Intern", "2025-10", "2025-11", "Internship"],
  ]);
  assert.equal(roles.filter((role) => role.current).length, 1);
  assert.equal(portfolioContent.experience.freelance.start, undefined);
});

test("services link to approved projects and email subjects round-trip correctly", () => {
  assert.equal(portfolioContent.services.items.length, 4);
  for (const service of portfolioContent.services.items) {
    if (service.relatedProject) assert.ok(PUBLIC_PROJECT_IDS.includes(service.relatedProject));
    const url = new URL(contactHref(service.title + " enquiry"));
    assert.equal(url.protocol, "mailto:");
    assert.equal(url.pathname, portfolioContent.contact.email);
    assert.equal(url.searchParams.get("subject"), service.title + " enquiry");
  }
});

test("social URLs are unique, secure, and include the supplied Medium profile", () => {
  const urls = portfolioContent.contact.socialLinks.map((link) => link.href);
  assert.equal(new Set(urls).size, urls.length);
  urls.forEach((url) => assert.equal(new URL(url).protocol, "https:"));
  assert.ok(urls.includes("https://medium.com/@kavindach4"));
  assert.ok(urls.includes("https://www.facebook.com/kavinda.dissanayake.583"));
  assert.ok(urls.includes("https://instagram.com/kavindasupun.dev"));
});

test("structured services are provided by the person, separately from their employer", () => {
  const graph = structuredData()["@graph"];
  const person = graph.find((item) => item["@type"] === "Person");
  assert.equal(person.worksFor.name, "Idasara Digital (Pvt) Ltd");
  assert.equal(person.hasOfferCatalog["@id"], site.url + "#service-catalog");
  const services = graph.filter((item) => item["@type"] === "Service");
  assert.equal(services.length, 4);
  services.forEach((service) => assert.equal(service.provider["@id"], person["@id"]));
  for (const item of graph) assert.equal(item.aggregateRating, undefined);
});

test("discovery assets consistently use the existing canonical domain and public sources", () => {
  const files = discoveryFiles();
  assert.equal(site.url, "https://kavindasupun-dev.vercel.app/");
  assert.ok(files["robots.txt"].includes("Allow: /"));
  assert.ok(files["robots.txt"].includes(site.url + "sitemap.xml"));
  assert.ok(files["sitemap.xml"].includes("<loc>" + site.url + "</loc>"));
  assert.ok(!files["sitemap.xml"].includes("#"));
  for (const project of publicProjects) assert.ok(files["llms.txt"].includes(project.links.github));
  assert.ok(seoHead().includes(new URL(site.image, site.url).href));
  assert.ok(portfolioContent.profile.about.paragraphs.some((paragraph) => paragraph.includes("currently pursuing an MSc in Computer Science at the University of Kelaniya")));
  assert.ok(portfolioContent.education.items.some((item) => item.degree === "MSc in Computer Science" && item.institution === "University of Kelaniya" && item.status === "Currently pursuing"));
  assert.ok(files["llms.txt"].includes("MSc in Computer Science"));
});
