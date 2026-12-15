# PROJECT PHANTOM

## C00 baseline

HEAD was 1d14869 on main. The owner supplied references/sections.png as an untracked brand and narrative reference. The six scenes and pre-release metadata remain the content contract. The baseline uses React 19, Vite 8, GSAP 3.15.1 and a lazy-loaded SVG character controller. Backgrounds are assigned section by section. The Ghost reads measured anchor rectangles and does most of the cross-scene visual work. Cloudflare Pages serves the Vite dist directory.

Fresh production-preview screenshots and Chromium DevTools traces are in playwright-report/phantom/baseline. The two R17 journey recordings copied into that directory represent the same Git revision. Browser MCP and Context7 were absent from the active catalog, so local Playwright and CDP supply the browser evidence.

R17 Lighthouse medians were Performance 84, TBT 636 ms, LCP .765 s and CLS .00030. Run 2 assigned about 1,693 ms to Style & Layout and 423 ms to script evaluation. Its largest task was 623 ms. The previous 4× CDP cold trace found two long full-document layouts covering 517 objects on the first pass. The events were outside recorded JavaScript functions. This identifies initial document layout as the dominant area of work in those captures. It does not establish which DOM or CSS feature caused the stall. The R17 sizing grid includes inactive Workspace panels in layout, making their cost a candidate for the prototype comparison.

The design studies suggest different lessons for this project. Igloo's case study shows continuity through one material world. Lusion and Active Theory inform large spatial objects and environmental pacing. Obys and Studio Freight inform the use of type and deliberate scale. The project will use its own slate, Glacier and fractured strata rather than their assets or compositions.

Sources: [Igloo Inc.](https://www.igloo.inc/), [Lusion](https://lusion.co/), [Active Theory](https://activetheory.net/), [Obys](https://obys.agency/), [Studio Freight](https://www.studiofreight.com/).

## C01 renderer selection

The lab implements the same approach to Glacier with GSAP and Lenis in three variants. SVG/CSS projects three independent groups. Three.js places the evidence plate and slabs along a perspective camera. The hybrid keeps HTML evidence and SVG Ghost over a demand-rendered React Three Fiber scene with the Drei perspective camera and a GLSL atmosphere. The variants live in the ignored lab directory, which is independent of the shipping app.

| Variant | Desktop JS (KiB) | Desktop p95 interval | 4x mobile JS (KiB) | 4x mobile p95 interval |
| --- | ---: | ---: | ---: | ---: |
| SVG/CSS | 50 | 50.0 ms | 50 | 16.8 ms |
| Three.js | 235 | 1,999.9 ms | 235 | 66.7 ms |
| Hybrid | 862 | 83.3 ms | 862 | 50.1 ms |

Cold-cache Playwright Chromium at 1440 x 900 and 390 x 844 sampled scripted movement over 1.85 s. The desktop Three.js result includes a shader or renderer stall in the short sample. SwiftShader is software rendering, so these are comparisons on this host, not GPU hardware forecasts. Detailed startup times and intervals are in prototype-comparison.json. The hybrid used the Drei package entry point, so its transfer cost overstates a selectively imported production build.

SVG/CSS is selected. It delivered the angular hierarchy and sharp accessible artifact while keeping real mobile frame pacing substantially better in the sample. The 3D experiments displayed occlusion and lighting potential, but the raster plate lost legibility and the hybrid offered insufficient visual gain on this geometry. Production will use one persistent SVG environment with depth planes, GSAP/ScrollTrigger, Lenis on desktop pointer input, and SVG characters. Three.js, R3F, Drei and GLSL remain prototype-only. CSS provides the reduced-motion surface composition.

Lenis 1.3.30, Three.js 0.187.0, R3F 9.8.2 and Drei 10.7.9 were verified as MIT via npm metadata before installation. R3F 9.8.2 accepts React 19.3 and Three.js >=0.156. Drei accepts React 19, Fiber 9 and Three.js >=0.159. The existing GSAP Standard License permits this commercial site and includes the plugins used by the motion system.

## C02 motion engine

PhantomWorld.tsx renders three persistent projected planes. PhantomMotion.tsx replaces GhostJourney and drives the scene timeline and character from one ScrollTrigger. The scene registry defines palette and camera states. Section geometry normalizes a position into a scene interval. MotionPathPlugin samples cached cubic routes between measured anchors, while MorphSVG compresses the body into the MCP mark. Lenis only intercepts desktop wheel input. Its GSAP ticker subscription ends when smooth motion settles. Touch, keyboard, hashes and reduced motion retain native behavior. The initial world and anchor SVGs render before the controller. C02 captures verify the world visibly extends beyond the old hero console.

## C03 Breach and Hero

The Canvas opener uses a cached portrait wordmark surface and shared irregular triangles. It samples only each fragment's bounding rectangle and caps raster size to 1,200 pixels on the long side. The HTML still appears before fragmentation. The hero uses a wide two-line editorial composition and a stacked boundary review with a detached evidence warning. SplitText masks the lines and reverts the wrappers after the entrance. Pointer depth is scoped to fine desktop pointers and cleaned up with the scene. The first rest capture exposed white display ink crossing the brightest facet, so the hero stage was shifted toward the right before moving to the next scene.

## C04 Illusion and Investigation

Problem is one oversized typographic surface. The right edge exposes angled strata and a single amber anomaly. The transition can enter an intact surface and uncover its cut along the shared scroll position. The Workspace spreads repository, inspection instrument and evidence artifact across an interconnected stage. Their layout recomposes into a narrow investigation sequence on mobile. The tab panels retain native buttons, roving focus and a stable frame. Hidden views are now outside layout, replacing the R17 all-panels sizing grid. The desktop arrival capture identified a brief overlap between the evidence ticket and the instrument, so the ticket now approaches from the outside edge.

## C05 Intelligence Loop

Four floating architectural terminals sit above a projected circuit plane. The signal follows the agent, MCP, repository and evidence return over four drawn paths. The one-shot sequence requires both a diagram intersection and the Ghost arrival marker. Its caption and full accessible description identify the flow as conceptual. An HTML terminal makes the mark's anchor responsive and lets mobile labels retain their own font size. Prototype desktop and mobile captures show the plate and its connectors independently of the character motion.

## C06 Uncharted

Uncharted layers translucent distant ranges, lit angular summit facets and a darker near ridge with contours. Four surfaces receive distinct travel amplitudes from the shared timeline, with less travel on compact screens. The near ridge overlaps the character's lower silhouette. The mobile capture showed a gap between the Ghost and the peak, so the portrait anchor was lowered. The release state remains unavailable and is given the visual weight of the focal action without inventing a download.

## C07 continuity

The scene timeline carries the Workspace receipt into the MCP pathways and compresses the landscape contours into the footer baseline. Adjacent materials meet through a shared color range. The footer backdrop keeps the persistent world's bright facets outside the wordmark, while the hands remain above the letters. Breakpoint refreshes revert previous inline motion values before rebuilding the timeline. The mobile footer capture verifies the landscape-to-wordmark composition.

## C08 responsive composition and access

A mobile screenshot caught italic descenders clipped during the SplitText reveal. The line mask now gives the Fraunces glyphs extra room and starts the line farther outside that mask. Short landscape viewports use a lower scene height and smaller evidence object. The 17-width DOM matrix checks text ranges and essential control bounds from 320 to 2560 pixels and includes breakpoint neighbors. The revised mobile frame preserves the full italic word during entry. An end-to-end regression exercises scene reversal and live reduced-motion fallback.

## C09 production verification

The cold trace still spends most of its main-thread time in full-document layout. The final build requests both critical Fraunces styles early and lets the browser select its ordinary text-rendering policy. The world controller writes its scene marker only when the scene changes. The second journey review showed the compact MCP-to-Uncharted route crossing the download title, so that route now travels farther right and expands later.

### Review index

All captures are local and ignored by Git. Paths are relative to the repository.

| Artifact | Path |
| --- | --- |
| R17 baseline screenshots, recordings and CDP traces | playwright-report/phantom/baseline/ |
| Three rendering prototypes | playwright-report/phantom/prototype-comparison.json and playwright-report/phantom/lab/ |
| First full motion pass and section captures | playwright-report/phantom/c07/ |
| Responsive matrix and 17 reduced-motion full-page captures | playwright-report/phantom/c08/ |
| Final section captures, Breach fragments and transition frames | playwright-report/phantom/final/ |
| Desktop and mobile journey recordings | playwright-report/phantom/video/desktop.webm and playwright-report/phantom/video/mobile.webm |
| Accessibility results | playwright-report/phantom/desktop-axe.json and playwright-report/phantom/mobile-axe.json |
| Frame pacing | playwright-report/phantom/frame-pacing.json |

### Owner review

Run npm ci and npm run dev. Open the displayed URL in a fresh tab for Breach. Scroll from Hero through the footer, reverse at each material boundary, then jump from the navigation to Product, MCP and Get HAVOC. Verify all five investigation views with pointer and arrow keys. Watch the evidence circuit complete once as Ghost arrives. In Uncharted, check the character landing and the unavailable release state. Activate the footer Ghost, then use Back to top. Repeat at 390 px portrait and 844 px landscape, and emulate reduced motion to inspect the static compositions and keyboard operation. For the production build, run npm run build and npm run preview. Owner visual acceptance is pending.

### Performance gate

Three mobile audits of the final production preview used Lighthouse 13.8.0, headless Chromium, simulated 4× CPU, a 412 × 823 viewport, 150 ms RTT and 1,638.4 Kbps throughput. The machine was also running parts of browser verification, so the runs include host contention. The raw reports are in playwright-report/phantom/lighthouse-final-mobile-1.json through lighthouse-final-mobile-3.json. Earlier exploratory reports straddled a rebuild and are excluded from the final series.

| Run | Performance | Accessibility | Best Practices | SEO | TBT (ms) | LCP (s) | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 70 | 100 | 100 | 100 | 3413 | 0.760 | 0 |
| 2 | 70 | 100 | 100 | 100 | 2721 | 0.761 | 0 |
| 3 | 67 | 100 | 100 | 100 | 5972 | 0.766 | 0.00091 |
| Median | 70 | 100 | 100 | 100 | 3413 | 0.761 | 0 |

The prior R17 reported median was 84 performance, 636 ms TBT, 0.765 s LCP and 0.00030 CLS. LCP and CLS meet their targets. Performance and TBT miss their targets. The CDP cold trace still shows full-document layout as a major cost. Scroll frame pacing is variable in this environment. The post-entrance sweep measured a desktop median of 66.7 ms and p95 of 116.7 ms, and a 4×-throttled mobile median of 16.7 ms and p95 of 33.4 ms. The raw sweep intervals are summarized in frame-pacing.json and frame-pacing-warm.json under playwright-report/phantom/.

### Test commands

npm run lint, npm run typecheck, npm test (3 passed), npm run build and npm run test:e2e (34 Chromium checks passed) ran on the production implementation. The optional Firefox and WebKit suite completed 32 of 34 checks on its first pass. The WebKit motion check passed individually on retry. The Firefox Breach check initially timed out when setting up a page, then exposed that the assertion could miss an already-completed opener after navigation. The regression now records actual Canvas fragmentation at document start and verifies its absence after the controller initializes on reload. Full axe reports contain 45 passing rules and zero violations on desktop and mobile. Browser emulation covers portrait, landscape and the recorded viewport matrix. Physical mobile devices were outside this run.
