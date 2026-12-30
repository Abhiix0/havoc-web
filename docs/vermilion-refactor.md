# HAVOC V2 — The Vermilion Refactor

This document captures the approved V2 architecture for `havoc-web`. Previous documents (`creative-reconstruction.md`, `motion-refinement.md`, `phantom-reconstruction.md`, `visual-reconstruction-audit.md`) are retained as historical context only.

## Visual System

Primary palette tokens live in `src/styles/global.css`:

- `--havoc-void: #0C0E10` — main foundation, hero, workspace, installation, footer
- `--havoc-glacier: #8BD4E3` — primary accent, CTAs, hero geometry, active controls, HAVOC MCP node
- `--havoc-vermilion: #E4543C` — fracture accents, findings, evidence return signal, mascot marks
- `--havoc-ivory: #F2EBE3` — primary typography, Ghost mascot, MCP section canvas, technical linework

Fonts are locally hosted in `public/fonts/`: `Fraunces` (display & wordmark), `Inter` (body & controls), and `JetBrains Mono` (code & technical labels).

## Section Architecture

1. Persistent navigation (`Navigation.tsx`) — single-row header with verified-only external links and accessible mobile drawer (`Escape` closes and restores focus).
2. Hero — The Breach (`#top`, `Hero.tsx`) — asymmetric brand-led composition with stepped glacier geometry, vermilion fracture, and Ghost mascot emerging from the breach. No product mockups in the hero.
3. Verification Workspace (`#workspace` + `#problem`, `Workspace.tsx`) — merges the former Problem manifesto and Workspace into a straight-on illustrative investigation showcase (`value <= max` vs `value < max`) with five keyboard-accessible tabs (`Analysis`, `Execution`, `Mutation`, `Findings`, `Evidence`) and a 3-column capability row.
4. MCP — The Signal (`#mcp`, `Mcp.tsx`) — Warm Ivory contrast section with a flat workflow diagram (`AI coding agent → HAVOC MCP → Repository`, with verification `Evidence` returning from `HAVOC MCP` back to the `AI coding agent`).
5. Get HAVOC (`#download`, `GetHavoc.tsx`) — compact two-column installation panel driven by `src/config/product.ts` and `resolvePlatformAvailability`.
6. Footer (`#footer`, `Footer.tsx`) — compact footer with stepped vermilion divider, interactive winking Ghost peek button, and verified-only links.

## Motion Ownership

- Native browser scrolling (`Lenis` removed).
- Global `PhantomWorld`, `PhantomMotion`, `PixelBreach`, and cross-section `GhostAnchor` travel removed.
- Each section owns its own scoped `gsap.context()` / `IntersectionObserver` lifecycle and cleans up cleanly under React StrictMode.
- `usePrefersReducedMotion()` ensures reduced-motion users receive complete, immediately visible static layouts with pointer tracking and decorative transitions disabled.

## Release Metadata Maintenance

Edit `src/config/product.ts` when verified product resources are published:

- `productRepositoryUrl`
- `distribution.releaseUrl`, `releaseNotesUrl`, `documentationUrl`, `mcpSetupUrl`
- `distribution.releaseState`, `releaseVersion`, `license`, `installerAvailable`
- `distribution.supportedPlatforms`, `supportedArchitectures`, `releaseAssets`, `prerequisites`, `installationCommand`
