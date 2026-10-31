# Portfolio Frontend

React, Vite, Tailwind CSS, and Framer Motion frontend for the Kavinda Supun Dissanayake portfolio.

See the [repository README](../README.md) for architecture, content editing, accessibility, and deployment guidance.

## Commands

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

The build prerenders essential content and generates discovery files. For an isolated build, use
`npm run build -- --outDir <absolute-temporary-directory>`, followed by
`node scripts/verify-build.mjs <absolute-temporary-directory>`.
