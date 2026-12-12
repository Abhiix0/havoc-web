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

## V01 Ghost foundation

`src/components/motion/GhostJourney.tsx` defines the SVG character, its pose anchors, and the ScrollTrigger controller. Each anchor includes a static rendering for reduced motion. With motion enabled, only the shared layer is visible. ScrollTrigger measures the anchors in document coordinates and interpolates position, scale and rotation directly on the layer. React owns the section structure. Scroll updates avoid React renders. The media context disposes the trigger and size observer when motion is disabled or the component unmounts. [ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

`src/styles/global.css` defines shared editorial spacing, type families and contrast tokens. `src/App.tsx` adds the main landmark and skip link. The hero provides the first live anchor. To inspect it locally, switch reduced motion on and off and resize the viewport. Subsequent phases supply the remaining resting anchors and foreground occlusion.

## V02 opening and hero

`PixelBreach.tsx` draws the Glacier cells before the black wordmark, caps the canvas pixel ratio and computes repeatable cell motion. `Hero.tsx` uses real HTML to illustrate a missed boundary test. The example is labeled and requires no data fetch. The console sits in front of the shared Ghost. The product CTA anchors to release information and the repository action requires a verified product URL. `Navigation.tsx` closes the mobile menu on selection or Escape.

Reviewed Chromium screenshots from a 1440 × 900 desktop and a 390 × 844 mobile viewport. The first pass exposed mobile page overflow from the transformed character layer. The layer now lives inside a clipping stage. The hero console gained a covered-case row so the illustrative gap has context. To replay the Breach, open the page in an independent browser tab or clear the tab's session storage and reload.

## V03 problem manifesto

The Glacier section uses three statements and leaves the contradiction to the typography and skeptical pose. The second anchor gives the existing controller a reversible route. Its vertical arc is limited by viewport width and the outline stays the same as the hero. Scroll down through the section boundary and reverse direction halfway through to inspect how the position is derived from scroll rather than queued animation.

## V04 verification workspace

The five views share one boundary-test example. The passing execution, surviving comparison mutant and the expected boundary result refer to the same behavior. The tablist uses one keyboard entry point, arrow keys and Home/End. Panels are associated with their tabs and hidden when inactive. The detective uses the shared SVG with a separate lens group. To review, move through the tabs by arrow key and tab into the selected panel.

## V05 MCP evidence loop

The SVG uses one viewBox for the nodes, connectors and travelling signal. The black Ghost pose sits on an anchor aligned to its node. The signal runs once when the diagram comes into view. Arrowheads, labels and the accessible description communicate the loop in the resting diagram. The caption identifies the diagram as conceptual. Review it with motion enabled and again with reduced motion.

## V06 The Uncharted

The release section layers irregular SVG contours, oversized type, the scarf pose and an angular foreground. The terrain sits above the shared Ghost, placing the lower silhouette behind the ridge. Contour and headline motion follow entry where scroll-driven CSS is supported. The release CTA requires an available release with a configured URL. The pre-release composition shows availability as text. Compare the position of the Ghost and topographic lines at desktop and mobile widths.

## V07 signature

The footer sets the wordmark in SVG text so it can occupy the width while remaining an accessible graphic. The shared character approaches behind the foreground lettering. The scarf survives the pose change. A transparent native button activates a short duck on the shared SVG using Web Animations, and the reduced-motion view presents the static farewell. Tab to the Ghost control, press Enter and then use Back to top to verify the journey restores the opening pose.

## V08 responsive integration

The journey now settles briefly at its anchors, limits lateral travel at viewport edges and recalculates after font loading. A second browser review exposed a clipped footer wordmark and Ghost hands that sat too far above it. The SVG text now leaves room for italic overhang and the anchor sits closer to the capitals. The Workspace headline emphasis is smaller so it can fit on one line at typical desktop widths. Licensed WOFF2 assets supply actual Fraunces Black and italic, Inter and JetBrains Mono. The unused showcase and superseded TTFs were removed.

## V09 production review

Production references are still centralized in `src/config/product.ts`. The public experience labels the sample verification records and the conceptual MCP loop. The site leaves download and GitHub links out of the rendered actions when their source URLs are unavailable. Cloudflare Pages still serves `dist`. Playwright applies the existing Cloudflare headers to the local document and checks stylesheet, font, module and browser errors.

The static SVG artwork loads with the content. The ScrollTrigger controller downloads in a separate chunk after the opening. The Breach uses a CSS wordmark above the Canvas cells so the canvas only paints the pixel surface. In the footer, the foreground palms use the same transform as the body and overlap the lettering. The final motion review revealed that the original scale setter left the visible SVG at its intrinsic width. The controller now writes one complete transform and a browser test checks the rendered Ghost width at the MCP node and footer. Section anchors provide a static fallback if the motion chunk fails to load.

The first mobile Lighthouse pass identified contrast findings where the Glacier element's bounding box crossed readable content. The hero now bounds that shape and uses opaque backgrounds behind the header and headline. The Problem reveal uses clipping with opaque letters. A host-independent `robots.txt` also prevents the preview's HTML fallback from returning an invalid crawler policy.

### Technical checks

| Command | Result on Node v24.13.0 |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | 3 passed |
| `npm run build` | Passed. Gzip output was 75.83 kB for the initial JavaScript, 45.41 kB for the separate Ghost motion chunk and 5.76 kB for CSS. |
| `npm run test:e2e` | 26 passed across Chromium desktop and Pixel 7 emulation. No configured color-contrast, serious or critical axe findings in either profile. The suite checks all seven widths, landscape resize, reduced motion, scroll jumps, reverse travel, session gating, the footer interaction and the Cloudflare headers. |

Separate browser keyboard review covered the primary skip link, mobile menu Escape and selection, tab navigation to the evidence panel and Back to top focus. Browser verification used local Chromium with viewport emulation. Hardware mobile devices, Safari and Firefox were outside this run. Automated checks cover selected rules and behaviors.

### Performance

Lighthouse 13.8.0 ran against the local production preview at `http://127.0.0.1:4173/` in headless Playwright Chromium 160 on Windows. The final run used Lighthouse's mobile simulation with 150 ms RTT, 1,638.4 kbps throughput and 4× CPU slowdown. The raw result is `playwright-report/reconstruction/lighthouse-mobile-final.json`.

| Metric | Final | Target |
| --- | ---: | ---: |
| Performance | 83 | 90+ |
| Accessibility | 100 | 95+ |
| Best practices | 100 | 95+ |
| SEO | 100 | 95+ |
| Largest contentful paint | 0.766 s | ≤ 2.5 s |
| Cumulative layout shift | 0 | ≤ 0.1 |
| Total blocking time | 711 ms | — |

Main-thread blocking remains the performance gap in the simulated mobile run. The initial reconstruction audit scored 81, and the subsequent run before the opening refinements scored 80. The final run used normal headless Chrome rendering, while the previous runs also passed `--disable-gpu`. These lab results describe the local preview and do not establish field performance.

### Browser artifacts

Artifacts are in `playwright-report/reconstruction/`, which Git ignores. The desktop captures use 1440 × 900 and the mobile captures use 390 × 844.

| Capture | Files |
| --- | --- |
| Baseline from `fe8a4fe` | `v00-desktop.png`, `v00-mobile.png` |
| Hero and Uncharted refinement passes | `v02-hero-desktop.png`, `v02-hero-mobile.png`, `v03-hero-1440.png`, `v03-hero-390.png`, `v06-uncharted-1440.png`, `v06-uncharted-390.png` |
| Final full-page compositions | `final-desktop.png`, `final-mobile.png` |
| All six sections at both sizes | `final-desktop-{top,problem,workspace,mcp,download,footer}.png` and `final-mobile-{top,problem,workspace,mcp,download,footer}.png` |
| Motion captures | `opening-breach.png`, `opening-breach-breakup.png`, `mcp-loop.png`, `footer-motion-rest.png` |
| Intermediate Ghost journeys | `ghost-hero-to-problem.png`, `ghost-problem-to-workspace.png`, `ghost-workspace-to-mcp.png`, `ghost-mcp-to-uncharted.png`, `ghost-uncharted-to-footer.png` |
| Workspace snapshots | `workspace-analysis.png`, `workspace-execution.png`, `workspace-mutation.png`, `workspace-findings.png`, `workspace-evidence.png` |

## Owner review

1. Run `npm ci` and `npm run dev`. For the production build, run `npm run build` and `npm run preview`.
2. Open the address in a fresh tab. Inspect the opening wordmark, then reload the same tab to check the session gate.
3. Scroll down slowly and reverse halfway between sections. Check the skeptical brows, detective lens, small black MCP pose, scarf and footer wink. Jump between Product, MCP and Get HAVOC to check recovery.
4. Select each Workspace tab. Tab into the group, use Left and Right or Home and End, then Tab into the active panel.
5. Reload at the top and scroll to MCP. Follow the signal from the agent to HAVOC, to the repository and back with evidence.
6. Inspect the contour field, face, scarf and foreground ridge at Get HAVOC. Verify the release state is clear.
7. At the footer, Tab to Play Ghost farewell and press Enter. Activate Back to top and check that focus returns to the hero and the Breach stays settled.
8. Repeat with a mobile viewport in portrait and landscape, and with reduced motion enabled. Check that navigation closes after selection and the static mascot poses still read correctly.
9. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` and `npm run test:e2e`.

Owner visual acceptance is pending.
