# HAVOC

HAVOC is an evidence-driven production readiness workspace for developers and AI coding agents. It investigates software, exposes failures, identifies verification gaps, and presents evidence that supports informed production-readiness decisions.

## Technology

- React
- TypeScript
- Vite
- Native CSS
- ESLint

## Local development

```bash
npm install
npm run dev
npm run build
npm run lint
npm run typecheck
npm run preview
npm test
npm run test:e2e
```

## Design reference priority

The V2 Vermilion refactor is documented in [Vermilion refactor](docs/vermilion-refactor.md). Earlier reconstruction notes (`creative-reconstruction.md`, `motion-refinement.md`, `phantom-reconstruction.md`, `visual-reconstruction-audit.md`) are retained for historical reference. The product illustrations on the site use clearly labeled example data.

## Implementation status

HAVOC distribution metadata is maintained in `src/config/product.ts`. The current configuration has no verified product repository or downloadable release.

## Cloudflare Pages

- Build command: `npm ci && npm run build`
- Output directory: `dist`
- Node.js: use the active LTS release
- No deployment is performed from this repository by the implementation workflow.

Static headers and crawler policy are in `public/_headers` and `public/robots.txt`. A sitemap requires a verified public URL.
