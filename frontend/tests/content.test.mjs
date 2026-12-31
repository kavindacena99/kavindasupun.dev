import test from "node:test";
import assert from "node:assert/strict";
import {
  portfolioContent,
  site,
  contactHref,
} from "../src/content/portfolio.js";
import {
  publicProjects,
  PUBLIC_PROJECT_IDS,
} from "../src/content/publicProjects.js";
import { discoveryFiles, structuredData, seoHead } from "../src/content/seo.js";

test("only approved public repositories appear as source links", () => {
  assert.deepEqual(PUBLIC_PROJECT_IDS, [
    "website-research-agent",
    "study-notes-assistant",
    "wildlife-alert-system",
    "university-course-management",
  ]);
  assert.equal(publicProjects.length, 4);
  assert.ok(Object.isFrozen(publicProjects));
  assert.deepEqual(
    publicProjects.map((project) => project.links.github),
    [
      "https://github.com/kavindacena99/Scraping-Agent",
      "https://github.com/kavindacena99/RAG_projects",
      "https://github.com/edirisingha20/wild_cat_watch",
      "https://github.com/kavindacena99/University-Course-Management-System",
    ],
  );
  assert.equal(
    publicProjects[2].contributionLabel,
    "Collaborative contribution",
  );
});

test("employment progression retains exact dates with only one current position", () => {
  const roles = portfolioContent.experience.company.positions;
  assert.deepEqual(
    roles.map((role) => [role.title, role.start, role.end, role.type]),
    [
      ["Software Engineer", "2026-10", null, "Full-time"],
      ["Associate Software Engineer", "2025-11", "2026-10", "Full-time"],
      ["Software Engineer Intern", "2025-10", "2025-11", "Internship"],
    ],
  );
  assert.equal(roles.filter((role) => role.current).length, 1);
  assert.equal(portfolioContent.experience.freelance.start, undefined);
});

test("services link to approved projects and email subjects round-trip correctly", () => {
  assert.equal(portfolioContent.services.items.length, 8);
  for (const service of portfolioContent.services.items) {
    if (service.relatedProject)
      assert.ok(PUBLIC_PROJECT_IDS.includes(service.relatedProject));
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
  assert.equal(services.length, 8);
  services.forEach((service) =>
    assert.equal(service.provider["@id"], person["@id"]),
  );
  for (const item of graph) assert.equal(item.aggregateRating, undefined);
});

test("discovery assets consistently use the existing canonical domain and public sources", () => {
  const files = discoveryFiles();
  assert.equal(
    site.url,
    new URL(
      process.env.PORTFOLIO_ORIGIN || "https://kavindasupun-dev.vercel.app/",
    ).href,
  );
  assert.ok(files["robots.txt"].includes("Allow: /"));
  assert.ok(files["robots.txt"].includes(site.url + "sitemap.xml"));
  assert.ok(files["sitemap.xml"].includes("<loc>" + site.url + "</loc>"));
  assert.ok(!files["sitemap.xml"].includes("#"));
  for (const project of publicProjects)
    assert.ok(files["llms.txt"].includes(project.links.github));
  assert.ok(seoHead().includes(new URL(site.image, site.url).href));
  assert.ok(
    portfolioContent.profile.about.paragraphs.some((paragraph) =>
      paragraph.includes(
        "currently pursuing an MSc in Computer Science at the University of Kelaniya",
      ),
    ),
  );
  assert.ok(
    portfolioContent.education.items.some(
      (item) =>
        item.degree === "MSc in Computer Science" &&
        item.institution === "University of Kelaniya" &&
        item.status === "Currently pursuing",
    ),
  );
  assert.ok(files["llms.txt"].includes("MSc in Computer Science"));
});

test("route metadata and enquiry options are distinct and stable", async () => {
  const { routes, serviceById, draftHref } =
    await import("../src/content/portfolio.js");
  assert.deepEqual(Object.keys(routes), [
    "/",
    "/services/",
    "/work/",
    "/about/",
    "/contact/",
  ]);
  const services = portfolioContent.services.items;
  assert.deepEqual(
    services.map((x) => x.id),
    [
      "web-development",
      "mobile-development",
      "business-software",
      "existing-product",
      "agentic-ai",
      "automation",
      "machine-learning",
      "maintenance",
    ],
  );
  for (const service of services)
    assert.equal(serviceById(service.id), service);
  for (const id of [null, "", "constructor", "<script>", "../"])
    assert.equal(serviceById(id), undefined);
  for (const value of [
    "",
    "a & b?bcc=x#test + %\nසිංහල 🐾",
    "x".repeat(12000),
  ]) {
    const href = new URL(draftHref(value));
    assert.equal(href.searchParams.get("body"), value);
    assert.deepEqual([...href.searchParams.keys()], ["subject", "body"]);
  }
  assert.equal(
    portfolioContent.experience.company.positions[0].productContribution.includes(
      portfolioContent.academy.name,
    ),
    true,
  );
  for (const path of Object.keys(routes))
    assert(seoHead(path).includes(new URL(path, site.url).href));
});
