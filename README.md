# Kavinda Supun — Software & AI Engineering

Personal portfolio for Kavinda Supun Dissanayake, a Software Engineer at Idasara Digital (Pvt) Ltd and independent Freelance AI Engineer in Sri Lanka.

Canonical website: https://kavindasupun-dev.vercel.app/

## Local development

Run commands from `frontend/`:

```sh
npm install
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

To verify a build without changing an existing `dist/`, use an empty absolute temporary output directory. The build refuses to overwrite a nonempty custom output directory:

```sh
npm run build -- --outDir <absolute-temporary-directory>
node scripts/verify-build.mjs <absolute-temporary-directory>
```

The build compiles the Vite client and a temporary server render, then writes the rendered React page into the generated HTML. React hydrates this markup in production. The temporary server renderer is removed after use; deployment remains ordinary static hosting.

## Architecture

- React 19, Vite 7, Tailwind CSS 4, Framer Motion, and Lucide icons.
- `frontend/src/content/portfolio.js`: professional identity, services, employment, education, contact information, and canonical settings.
- `frontend/src/content/publicProjects.js`: explicit allowlist containing the three approved public case studies.
- `frontend/src/content/seo.js`: metadata, Person/WebSite/Service structured data, robots.txt, sitemap.xml, and supplementary llms.txt.
- `frontend/src/components/`: reusable service cards, company timeline, product highlight, public project cards, and page sections.
- `frontend/src/projects/wildcat.jsx`: existing wildlife architecture document, loaded on request.
- `frontend/scripts/build.mjs`: client build and static rendering.
- `frontend/scripts/verify-build.mjs`: generated-content, navigation, structured-data, and local-asset checks.

There is no portfolio backend or contact submission service. Enquiries use the existing email address. Services and freelance experience are independent of the full-time company role.

## Public work

1. AI Website Research Agent — public personal project.
2. AI Study Notes RAG Assistant — learning-focused public application.
3. Location-Based Human–Leopard Conflict Alert System — collaborative contribution.

Public repository links and factual descriptions are maintained in the allowlist. Do not import unpublished work into frontend source or attempt to protect it using a visual badge or hidden component.

## Company product attribution

Idasara Academy is highlighted as a product contributed to through employment at Idasara Digital (Pvt) Ltd. It is separate from personal projects and freelance services. Public product link: https://academy.idasara.org/

## Content and privacy

Keep employer dates, project status, collaboration credit, public links, and educational details accurate. Do not add unverified results, testimonials, client identities, or confidential implementation details. Review both source and generated assets before publication.

Only approved public information belongs in metadata, structured data, alternate text, discovery files, and browser bundles. Perform confidential-name scans locally; do not commit sensitive terms as a public denylist.

## Accessibility and themes

The site includes a skip link, visible keyboard focus, native project disclosures, mobile navigation with Escape handling, and a modal with focus trapping and restoration. Light/dark preferences persist locally; a small initial theme script runs before paint. Essential content remains available without JavaScript in the production build.

## Discoverability

Build-time HTML exposes identity, services, projects, experience, and contact information without requiring a crawler to execute JavaScript. Metadata and discovery files derive from the same public content. The canonical URL remains unchanged. `llms.txt` is supplementary documentation and does not promise indexing or ranking.

The social preview is `frontend/public/social-preview.png` (1200 × 630). Review it when professional positioning changes.

## Deployment

The output remains `frontend/dist`, compatible with existing static Vercel hosting. No new server or account is required. Do not publish until content and the generated build have been reviewed.
