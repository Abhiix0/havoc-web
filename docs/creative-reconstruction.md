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
