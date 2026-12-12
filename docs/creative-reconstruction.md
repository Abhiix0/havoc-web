# HAVOC creative reconstruction

## V00 baseline

Audited main at `fe8a4fe`. The owner supplied `references/sections.png` as an untracked storyboard. Its six panels govern the composition. The older UX Blueprint covers page rhythm, the Brand Moodboard covers silhouette and identity, and the three IDE concepts supply visual hierarchy and workspace detail. All are concept art.

Keep React, Vite, TypeScript, npm and Cloudflare Pages. GitHub Actions runs lint, type checking, Vitest, the production build and Playwright Chromium. Playwright and axe are installed locally. The active tool catalog exposed no dedicated browser MCP. Local Chromium works against Vite preview using the installed Playwright package. Fonts are local TTFs with license information in `public/fonts`.

The existing site uses independent Ghost variants and section-level motion. Its headline and navigation differ from the approved copy, and the workspace needs explorable verification views. The older distribution treatment is honest about release availability. `src/config/product.ts` identifies the website source repository separately. The core repository, release, version, supported platforms, installation, product documentation, screenshots and exact MCP capabilities remain unverified. Use explicitly illustrative workspace data and a conceptual MCP loop. Keep unavailable destinations honest.

Baseline on Windows and Node v24.13.0: `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test` (3 tests), and `npm.cmd run build` succeeded. Vite reported 72.38 kB gzip JavaScript and 4.73 kB gzip CSS. These are bundle sizes.

## Implementation sequence

- V01 establishes semantic tokens and one SVG silhouette with pose groups. Anchor measurements will use document coordinates so a scroll jump resolves directly to a pose. Keep per-frame transforms outside React and recalculate geometry after font and layout changes.
- V02 rebuilds the hero, its illustrative verification panel, and the session-gated Canvas opening. Review the resting hero at desktop and mobile widths.
- V03 introduces the Glacier manifesto and the first reversible route, using foreground workspace occlusion while the Ghost departs.
- V04 creates accessible workspace tabs and a one-time scan. Keep keyboard focus and selected state independent of page scroll.
- V05 uses a conceptual SVG evidence loop and the shared silhouette inside the MCP node. Provide the same causal sequence as accessible text.
- V06 layers contour terrain, typography and the scarf pose with clear release availability. Review the resting composition and CTA on both desktop and mobile.
- V07 integrates the farewell, wordmark occlusion and keyboard-operable Easter egg.
- V08 checks resize, jumps, reverse scrolling, reduced motion and responsive geometry across the requested widths.
- V09 measures the production preview, captures the requested states, checks accessibility and interaction, and records actual results and owner review steps.
