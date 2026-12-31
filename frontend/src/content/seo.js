import { portfolioContent, routes, site } from "./portfolio.js";

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

export function structuredData(path = "/") {
  const page = routes[path];
  const url = new URL(path, site.url).href;
  const projects = portfolioContent.projects.items;
  const pageTypes = {
    "/about/": "ProfilePage",
    "/contact/": "ContactPage",
    "/services/": "CollectionPage",
    "/work/": "CollectionPage",
  };
  const personId = site.url + "#person";
  const catalogId = site.url + "#service-catalog";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageTypes[path] || "WebPage",
        "@id": url + "#page",
        url,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": site.url + "#website" },
        inLanguage: "en",
        mainEntity:
          path === "/work/"
            ? {
                "@type": "ItemList",
                itemListElement: projects.map((project, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  item: {
                    "@type": "SoftwareSourceCode",
                    name: project.title,
                    url: url + "#" + project.id,
                    description: project.problem,
                    codeRepository: project.links.github,
                    contributor: { "@id": personId },
                  },
                })),
              }
            : { "@id": path === "/services/" ? catalogId : personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: portfolioContent.profile.name,
        alternateName: portfolioContent.profile.shortName,
        url: site.url,
        jobTitle: portfolioContent.profile.positioning,
        description: portfolioContent.profile.intro,
        email: "mailto:" + portfolioContent.contact.email,
        homeLocation: { "@type": "Country", name: "Sri Lanka" },
        worksFor: {
          "@type": "Organization",
          name: portfolioContent.experience.company.name,
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: portfolioContent.education.items[0].institution,
        },
        sameAs: portfolioContent.contact.socialLinks.map((link) => link.href),
        knowsAbout: portfolioContent.skillGroups.groups.flatMap(
          (group) => group.items,
        ),
        hasOfferCatalog: { "@id": catalogId },
      },
      {
        "@type": "WebSite",
        "@id": site.url + "#website",
        url: site.url,
        name: portfolioContent.profile.shortName,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "OfferCatalog",
        "@id": catalogId,
        name: "Independent engineering services",
        itemListElement: portfolioContent.services.items.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@id": site.url + "services/#" + service.id },
        })),
      },
      ...portfolioContent.services.items.map((service) => ({
        "@type": "Service",
        "@id": site.url + "services/#" + service.id,
        name: service.title,
        serviceType: service.title,
        description: service.description,
        provider: { "@id": personId },
        areaServed: "Sri Lanka",
        url: site.url + "services/#" + service.id,
      })),
    ],
  };
}

export function seoHead(path = "/") {
  const page = routes[path];
  const canonical = new URL(path, site.url).href;
  const image = new URL(site.image, site.url).href;
  const tags = [
    "<title>" + escapeHtml(page.title) + "</title>",
    '<meta name="description" content="' +
      escapeHtml(page.description) +
      '" />',
    '<link rel="canonical" href="' + canonical + '" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Kavinda Supun" />',
    '<meta property="og:title" content="' + escapeHtml(page.title) + '" />',
    '<meta property="og:description" content="' +
      escapeHtml(page.description) +
      '" />',
    '<meta property="og:url" content="' + canonical + '" />',
    '<meta property="og:locale" content="en_LK" />',
    '<meta property="og:image" content="' + image + '" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:alt" content="Kavinda Supun — Software Engineer and AI Engineer in Sri Lanka" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + escapeHtml(page.title) + '" />',
    '<meta name="twitter:description" content="' +
      escapeHtml(page.description) +
      '" />',
    '<meta name="twitter:image" content="' + image + '" />',
    '<meta name="twitter:image:alt" content="Kavinda Supun — Software Engineer and AI Engineer in Sri Lanka" />',
    '<script type="application/ld+json">' +
      JSON.stringify(structuredData(path)).replaceAll("<", "\\u003c") +
      "</script>",
  ];
  return tags.join("\n    ");
}

export function discoveryFiles() {
  const pages = Object.entries(routes)
    .map(
      ([path, page]) =>
        `- [${page.title}](${new URL(path, site.url).href}): ${page.description}`,
    )
    .join("\n");
  const services = portfolioContent.services.items
    .map(
      (service) =>
        `- [${service.title}](${site.url}services/#${service.id}): ${service.description}`,
    )
    .join("\n");
  const projects = portfolioContent.projects.items
    .map(
      (project) =>
        `- [${project.title}](${site.url}work/#${project.id}): ${project.summary} ${project.contributionLabel}. [Source code](${project.links.github})`,
    )
    .join("\n");
  const examples = portfolioContent.services.items
    .filter((item) => item.example)
    .map(
      (item) =>
        `- [${item.example.title}](${site.url}work/#${item.id}): ${item.example.description}`,
    )
    .join("\n");
  const { profile, experience, academy, contact, education, upcoming } =
    portfolioContent;
  const qualifications = education.items
    .map((item) => `${item.degree} at ${item.institution} (${item.status})`)
    .join(", ");
  const socials = contact.socialLinks
    .map((link) => `- [${link.label}](${link.href})`)
    .join("\n");
  return {
    "robots.txt":
      "User-agent: *\nAllow: /\n\nSitemap: " + site.url + "sitemap.xml\n",
    "sitemap.xml":
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      Object.keys(routes)
        .map((path) => new URL(path, site.url).href)
        .join("</loc></url><url><loc>") +
      "</loc></url></urlset>\n",
    "llms.txt": `# ${profile.shortName}

> ${site.description}

${profile.name} works at ${experience.company.name} and separately offers freelance software and AI engineering services.

## Portfolio

${pages}
- [Professional experience](${site.url}about/#experience): Roles and responsibilities at ${experience.company.name}.
- [Education](${site.url}about/#education): ${qualifications}.

## Independent services

${services}

## Public projects

${projects}

## Business software experience

${examples}

## Coming soon

- [${upcoming.name}](${site.url}work/#coming-soon): Upcoming personal project.

## Company product contribution

- [${academy.name}](${academy.url}): ${academy.description} ${academy.attribution}

## Contact and writing

- [Email](mailto:${contact.email}): Software development and AI project enquiries.
${socials}
`,
  };
}
