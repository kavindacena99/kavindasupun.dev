# Kavinda Supun — Software & AI Engineering

Personal portfolio for Kavinda Supun Dissanayake, a Software Engineer at Idasara Digital (Pvt) Ltd and independent AI Engineer in Sri Lanka.

Canonical website: https://www.kavindasupun.dev/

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

The contact page uses the service ID in the query string to select a service. See [Project enquiries](#project-enquiries) for email flow, configuration and troubleshooting.

## Architecture

- React 19, Vite 7, Tailwind CSS 4, Framer Motion, and Lucide icons.
- `frontend/src/content/portfolio.js`: professional identity, services, employment, education, contact information, and canonical settings.
- `frontend/src/content/publicProjects.js`: explicit allowlist of approved public case studies. Service examples use public-facing summaries without private source links.
- `frontend/src/content/seo.js`: metadata, Person/WebSite/Service structured data, robots.txt, sitemap.xml, and supplementary llms.txt.
- `frontend/src/components/`: reusable service cards, company timeline, product highlight, public project cards, and page sections.
- `frontend/src/projects/wildcat.jsx`: existing wildlife architecture document, loaded on request.
- `frontend/scripts/build.mjs`: client build and static rendering.
- `frontend/scripts/verify-build.mjs`: generated-content, navigation, structured-data, and local-asset checks.

## Project enquiries

Visitors can [send a project brief](https://www.kavindasupun.dev/contact/) or email either public address. Both paths reach the same Gmail inbox. Direct submissions use a Cloudflare Worker. The portfolio itself runs on Vercel.

### Build and deployment

```mermaid
flowchart TD
    Repo[GitHub repository] -->|frontend changes| Build[Vercel production build]
    Public[Public Turnstile site key] --> Build
    Build -->|Vite and React prerender| Static[frontend/dist]
    Static --> Web["www.kavindasupun.dev"]
    Repo -->|contact-worker directory| CLI[Wrangler deploy]
    CLI --> Worker["contact.kavindasupun.dev"]
    Secrets[Worker secrets] --> Worker
    Binding[EMAIL binding] --> Worker
    Web -->|Visitor submits over HTTPS| Worker
```

Vite reads the public key at build time. Set it for the production build after the Worker is ready. Changing the key requires a fresh frontend deployment. Worker code and secrets are managed separately through Wrangler. A frontend deployment alone does not publish Worker changes.

### From the form to Gmail

```mermaid
sequenceDiagram
    participant V as Visitor
    participant P as Portfolio in browser
    participant T as Cloudflare Turnstile
    participant W as Contact Worker
    participant E as Cloudflare Email Service
    participant G as Gmail inbox
    V->>P: Choose a service and enter requirements
    P->>T: Request verification for action project
    T-->>P: Single-use token
    V->>P: Send project brief
    P->>W: POST brief, reply address and token
    W->>W: Check origin, input and size
    W->>T: Verify token with secret key
    T-->>W: Result, hostname and action
    alt Verification passes and email is accepted
        W->>E: Send Project enquiry to the verified inbox
        E-->>W: Accepted
        W-->>P: HTTP 202
        P-->>V: Confirm acceptance for delivery
        E->>G: Deliver message
        G->>V: Owner replies using Reply-To
    else Verification or sending fails
        W-->>P: Error response
        P-->>V: Keep brief available for retry or manual email
    end
```

The Worker sends from `hello@kavindasupun.dev` directly to the verified destination. It uses the visitor’s address for **Reply-To**. The visitor cannot choose the recipient. The site has no enquiry database. HTTP 202 confirms that the email service accepted the request. Check Gmail for actual receipt.

**Manual email** follows a separate path. Cloudflare Email Routing forwards mail addressed to `hello@kavindasupun.dev` to `kavindach4@gmail.com`. Mail addressed directly to Gmail goes straight to the same inbox. Visitors using the email draft must press Send in their own app. Replies sent from Gmail use the configured Gmail sender identity.

### Configuration

| Location | Setting | Purpose |
| --- | --- | --- |
| Cloudflare Email Routing | Verified destination and `hello@kavindasupun.dev` forwarding rule | Receive direct email in Gmail |
| Cloudflare Turnstile | Managed widget for `www.kavindasupun.dev` | Issue visitor verification tokens |
| Vercel project → Settings → Environment Variables → Production | `VITE_TURNSTILE_SITE_KEY` · Config | Public site key for the widget |
| Worker → Settings → Runtime variables and secrets → Production | `TURNSTILE_SECRET_KEY` · Secret | Verify tokens for the same widget |
| Worker → Settings → Runtime variables and secrets → Production | `DESTINATION_EMAIL` · Secret | Verified receiving inbox in Cloudflare |
| Worker → Settings → Bindings | `EMAIL` · Email Service | Send the brief from the Worker |
| Worker → Domains | `contact.kavindasupun.dev` | HTTPS endpoint created by the custom domain route in Wrangler |

Use only the public site key in Vercel. Keep the Turnstile secret and credentials out of Git, browser code and Vite variables. The Gmail address is also intentionally displayed on the portfolio as a contact option.

### Setup and updates

1. Verify the Gmail destination under Cloudflare Email Routing. Forward the public alias to that destination. Test forwarding from a different account.
2. Create a managed Turnstile widget for the production website hostname. Keep the site key and secret key together in a secure location.
3. From the repository root, run the following commands for the first Worker deployment. Wrangler prompts for each secret privately. Use the verified Gmail inbox for the first prompt and the widget secret for the second.

   ```sh
   cd contact-worker
   npx wrangler login
   npx wrangler deploy
   npx wrangler secret put DESTINATION_EMAIL
   npx wrangler secret put TURNSTILE_SECRET_KEY
   ```

4. Confirm the production domain, both secret names and the EMAIL binding in Cloudflare. For later Worker code changes run `npx wrangler deploy` from the same folder. Repeat the secret commands only when updating their values.
5. Set the public key in Vercel and build the updated frontend for production. The static site uses the email draft and copy flow when the key is missing. Localhost and Vercel preview origins are outside the production Worker’s allowed origin.

### Verification and troubleshooting

Run `node --test contact-worker/contact.test.mjs` from the repository root for a simulated challenge and email test. Run the frontend checks under Local development. To inspect a local build with Turnstile enabled, use the public site key in the build environment and mock the challenge and Worker responses in the browser.

For a live test, use a fictional project and a reply address you control. Select a service, complete the required fields and press **Send project brief** once. Check Gmail for **Project enquiry**, verify the brief and click Reply to inspect the recipient. Check the spam folder if the message is missing.

| Symptom | Check |
| --- | --- |
| Only the draft option appears | Confirm the production site key and rebuild the frontend with the latest code. |
| Verification stays unavailable | Check the widget hostname, browser content blockers and matching key pair. |
| Worker returns 403 | Check the website origin, Turnstile hostname and `project` action. |
| Worker returns 503 | Check both Worker secrets, the EMAIL binding and Turnstile availability. |
| Worker returns 502 or the request times out | Check Worker errors and the verified email destination. Check the inbox before retrying to avoid duplicate enquiries. |
| Request returns 202 but the email is missing | Check Email Service activity, destination address and spam filters. |

[Cloudflare Email Routing](https://developers.cloudflare.com/email-service/get-started/route-emails/) · [Email binding](https://developers.cloudflare.com/email-service/configuration/send-bindings/) · [Turnstile verification](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)

## Public work

1. AI Website Research Agent — public personal project.
2. AI Study Notes RAG Assistant — learning-focused public application.
3. Location-Based Human–Leopard Conflict Alert System — collaborative contribution.
4. University Course Management System — university group project.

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

The default build uses the www custom domain. For a local rehearsal in PowerShell, run these commands in a fresh terminal under `frontend/`. Use an empty output folder.

```powershell
$env:PORTFOLIO_ORIGIN = "https://www.kavindasupun.dev/"
npm run build -- --outDir node_modules/domain-preview
node scripts/verify-build.mjs node_modules/domain-preview
Remove-Item Env:PORTFOLIO_ORIGIN
```

When the domain serves the portfolio over HTTPS, set the same environment variable in the build environment. Check all five routes and the social image, redirect the previous host to the corresponding paths, and submit the new sitemap in Search Console. Inspect the rendered page, canonical URL and crawl status for each route. The build generates robots.txt, sitemap.xml and llms.txt from the same origin.

## Deployment

Vercel serves the static output in `frontend/dist`. Check the generated pages and assets before publication. The contact Worker has its own deployment process described above.
