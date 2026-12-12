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

1. `references/Ghostly IDE Dashboard in Glacier Blue-1.png`
2. `references/HAVOC Website UX Blueprint Poster-3.png`
3. `references/HAVOC Ghostlit IDE Workspace-5.png`
4. `references/HAVOC Glacier Ghost Brand Moodboard-4.png`
5. `references/HAVOC Glacier Ghost Dashboard-2.png`

The PNG references are design concepts, not proof of implemented product functionality.

## Implementation status

W00 through W10 implementation and verification phases are in place. HAVOC distribution metadata remains pre-release until verified release, platform, installation, and license information is available.

## Cloudflare Pages

- Build command: `npm ci && npm run build`
- Output directory: `dist`
- Node.js: use the active LTS release
- No deployment is performed from this repository by the implementation workflow.

Static security headers are in `public/_headers`. The project does not create `robots.txt` or `sitemap.xml` because no verified production URL is available.
