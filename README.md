# Kavinda Supun — Software & AI Engineering

Personal portfolio for Kavinda Supun Dissanayake, a Software Engineer at Idasara Digital (Pvt) Ltd and independent AI Engineer in Sri Lanka.

Canonical website: https://kavindasupun-dev.vercel.app/

## Local development

Run commands from `frontend/`:

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
node scripts/verify-build.mjs
npm run preview
```

To verify a build without changing an existing `dist/`, use an empty absolute temporary output directory. The build refuses to overwrite a nonempty custom output directory:

```sh
npm run build -- --outDir <absolute-temporary-directory>
node scripts/verify-build.mjs <absolute-temporary-directory>
```

The build compiles the Vite client and a temporary server render, then writes the rendered React page into the generated HTML. React hydrates this markup in production. The temporary server renderer is removed after use; deployment remains ordinary static hosting.

## Routes and editing

Use Node 22.12+ and npm. Open the local URL printed by Vite and visit /, /services/, /work/, /about/ and /contact/ directly. For a custom build use npm run preview -- --outDir <absolute-temporary-directory>. The static host serves a directory index at each route.

Edit routes and service groups in frontend/src/content/portfolio.js. Keep IDs stable for fragments and contact links. Register a corresponding page in src/App.jsx and update route tests. For an approved case study, verify public source and contribution first, then update the explicit IDs and records in publicProjects.js, including the diagram steps and decision. Update the fixed source assertions and review the built HTML and client assets before release.

The contact page validates a service query locally. Visitors review and send their own email drafts. Long messages can exceed email app limits, so the page also offers copy and manual selection. Test with fictional details and inspect the link without sending.

## Architecture

- React 19, Vite 7, Tailwind CSS 4, Framer Motion, and Lucide icons.
- `frontend/src/content/portfolio.js`: professional identity, services, employment, education, contact information, and canonical settings.
- `frontend/src/content/publicProjects.js`: explicit allowlist of approved public case studies. Service examples use public-facing summaries without private source links.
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

The site includes a skip link, visible keyboard focus, native project disclosures, mobile navigation with Escape handling, and a modal with focus trapping and restoration. System, light and dark preferences persist locally; a small initial theme script runs before paint. Essential content remains available without JavaScript in the production build.

Check the skip link and focus outlines, mobile menu Escape, theme changes, responsive layouts at 320px and 200% zoom, and the architecture viewer with Tab, Shift+Tab and Escape. Reload each page with scripts disabled and check navigation and email links.

## Discoverability

Build-time HTML exposes identity, services, projects, experience, and contact information without requiring a crawler to execute JavaScript. Metadata and discovery files derive from the same public content. The canonical URL remains unchanged. `llms.txt` is supplementary documentation and does not promise indexing or ranking.

The social preview is `frontend/public/social-preview.png` (1200 × 630). Review it when professional positioning changes.

## Canonical domain and discovery checks

The default build uses the current Vercel origin. For a local rehearsal in PowerShell, run these commands in a fresh terminal under `frontend/`. Use an empty output folder.

```powershell
$env:PORTFOLIO_ORIGIN = "https://kavindasupun.dev/"
npm run build -- --outDir node_modules/domain-preview
node scripts/verify-build.mjs node_modules/domain-preview
Remove-Item Env:PORTFOLIO_ORIGIN
```

When the domain serves the portfolio over HTTPS, set the same environment variable in the build environment. Check all five routes and the social image, redirect the previous host to the corresponding paths, and submit the new sitemap in Search Console. Inspect the rendered page, canonical URL and crawl status for each route. The build generates robots.txt, sitemap.xml and llms.txt from the same origin.

## Deployment

The output remains `frontend/dist`, compatible with existing static Vercel hosting. No new server or account is required. Do not publish until content and the generated build have been reviewed.
