import { portfolioContent, site } from "./portfolio.js";

const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export function structuredData() {
  const personId = site.url + "#person";
  const catalogId = site.url + "#service-catalog";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person", "@id": personId,
        name: portfolioContent.profile.name, alternateName: portfolioContent.profile.shortName,
        url: site.url, jobTitle: portfolioContent.profile.positioning,
        description: "Software Engineer at Idasara Digital (Pvt) Ltd and independent Freelance AI Engineer based in Sri Lanka.",
        email: "mailto:" + portfolioContent.contact.email,
        homeLocation: { "@type": "Country", name: "Sri Lanka" },
        worksFor: { "@type": "Organization", name: portfolioContent.experience.company.name },
        alumniOf: { "@type": "EducationalOrganization", name: portfolioContent.education.items[0].institution },
        sameAs: portfolioContent.contact.socialLinks.map((link) => link.href),
        knowsAbout: portfolioContent.skillGroups.groups.flatMap((group) => group.items),
        hasOfferCatalog: { "@id": catalogId },
      },
      {
        "@type": "WebSite", "@id": site.url + "#website", url: site.url,
        name: "Kavinda Supun — Software & AI Engineering", inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "OfferCatalog", "@id": catalogId, name: "Independent engineering services",
        itemListElement: portfolioContent.services.items.map((service) => ({
          "@type": "Offer", itemOffered: { "@id": site.url + "#" + service.id },
        })),
      },
      ...portfolioContent.services.items.map((service) => ({
        "@type": "Service", "@id": site.url + "#" + service.id,
        name: service.title, serviceType: service.title, description: service.description,
        provider: { "@id": personId }, areaServed: "Sri Lanka and remote collaboration",
        url: site.url + "#" + service.id,
      })),
    ],
  };
}

export function seoHead() {
  const image = new URL(site.image, site.url).href;
  const tags = [
    "<title>" + escapeHtml(site.title) + "</title>",
    '<meta name="description" content="' + escapeHtml(site.description) + '" />',
    '<link rel="canonical" href="' + site.url + '" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Kavinda Supun" />',
    '<meta property="og:title" content="' + escapeHtml(site.title) + '" />',
    '<meta property="og:description" content="' + escapeHtml(site.description) + '" />',
    '<meta property="og:url" content="' + site.url + '" />',
    '<meta property="og:locale" content="en_LK" />',
    '<meta property="og:image" content="' + image + '" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:alt" content="Kavinda Supun — Software Engineer and Freelance AI Engineer in Sri Lanka" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + escapeHtml(site.title) + '" />',
    '<meta name="twitter:description" content="' + escapeHtml(site.description) + '" />',
    '<meta name="twitter:image" content="' + image + '" />',
    '<meta name="twitter:image:alt" content="Kavinda Supun — Software Engineer and Freelance AI Engineer in Sri Lanka" />',
    '<script type="application/ld+json">' + JSON.stringify(structuredData()).replaceAll("<", "\\u003c") + "</script>",
  ];
  return tags.join("\n    ");
}

export function discoveryFiles() {
  const services = portfolioContent.services.items.map((service) => "- [" + service.title + "](" + site.url + "#" + service.id + "): " + service.description).join("\n");
  const projects = portfolioContent.projects.items.map((project) => "- [" + project.title + "](" + project.links.github + "): " + project.summary + " " + project.contributionLabel + ".").join("\n");
  return {
    "robots.txt": "User-agent: *\nAllow: /\n\nSitemap: " + site.url + "sitemap.xml\n",
    "sitemap.xml": '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + site.url + "</loc></url></urlset>\n",
    "llms.txt": "# Kavinda Supun\n\n> Software Engineer and independent Freelance AI Engineer in Sri Lanka.\n\nKavinda Supun Dissanayake works at Idasara Digital (Pvt) Ltd and separately offers freelance software and AI engineering services.\n\n## Portfolio\n\n- [Professional experience](" + site.url + "#experience): Employment progression and separate freelance practice.\n- [About](" + site.url + "#about): Development journey since 2016, a completed BSc, and ongoing MSc in Computer Science at the University of Kelaniya.\n\n## Independent services\n\n" + services + "\n\n## Public projects\n\n" + projects + "\n\n## Company product contribution\n\n- [" + portfolioContent.academy.name + "](" + portfolioContent.academy.url + "): " + portfolioContent.academy.description + " " + portfolioContent.academy.attribution + "\n\n## Contact and writing\n\n- [Email](mailto:" + portfolioContent.contact.email + "): Software development and AI project enquiries.\n" + portfolioContent.contact.socialLinks.map((link) => "- [" + link.label + "](" + link.href + ")").join("\n") + "\n",
  };
}
