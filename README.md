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

`references/sections.png` is the approved six-section storyboard. The remaining PNGs are earlier brand and workspace concepts. The product illustrations on the site use example data.

## Implementation status

HAVOC distribution metadata is maintained in `src/config/product.ts`. The current configuration has no verified product repository or downloadable release.

## Visual reconstruction phases

See [Creative reconstruction](docs/creative-reconstruction.md) for the V00–V09 engineering notes, browser artifacts and owner review procedure.

See [Motion refinement](docs/motion-refinement.md) for the R10–R17 engineering notes, performance measurements and review artifacts.

## Cloudflare Pages

- Build command: `npm ci && npm run build`
- Output directory: `dist`
- Node.js: use the active LTS release
- No deployment is performed from this repository by the implementation workflow.

Static headers and crawler policy are in `public/_headers` and `public/robots.txt`. A sitemap requires a verified public URL.
