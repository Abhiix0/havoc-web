# HAVOC motion refinement

## R10 baseline

Inspected the V09 build at 30a9420 on main. The tracked tree was clean and the owner storyboard was untracked. The six-section storyboard remains the composition authority. Earlier reconstruction captures and Lighthouse JSON remain under playwright-report/reconstruction. Product metadata remains pre-release, and the Cloudflare and CI configuration were inspected.

Fresh captures and Chromium DevTools Protocol traces are under playwright-report/refinement/baseline. The local production preview used Node 24.13.0 and headless Playwright Chromium. Capture sizes were 1440 × 900, 820 × 1180, 390 × 844 and 844 × 390. The cold trace spans navigation, Breach and hero entrance. Separate traces capture native scrolling, rapid reverse travel and Workspace interaction. Mobile traces used 4× CDP CPU throttling. No browser MCP or Context7 appeared in the active tool catalog. Local Playwright/CDP supplies captures and trace events.

| Trace | Tasks over 50 ms | Blocking time in capture | Layout |
| --- | ---: | ---: | ---: |
| Desktop cold, Breach and hero | 2 | 256 ms | 293 ms |
| Desktop native scroll | 0 | 0 ms | 3 ms |
| Desktop reverse | 0 | 0 ms | 3 ms |
| Desktop Workspace | 0 | 0 ms | 6 ms |
| 4× mobile cold, Breach and hero | 9 | 3,494 ms | 2,429 ms |
| 4× mobile native scroll | 0 | 0 ms | 2 ms |

These are trace-window aggregates, distinct from Lighthouse simulated TBT. The two longest mobile Layout slices were about 1,780 and 642 ms. Paint totaled 139 ms in the same trace. Startup layout is the first area to bisect. The trace does not isolate font shaping, view timelines or ScrollTrigger initialization as the cause of those slices. The native-scroll sample supports keeping native input. A simple endpoint-relative curve per transition is sufficient for the desired routes, so MotionPathPlugin offers little here.

The desktop render shows the Glacier interruption near the console, surplus empty panel space and terrain cutting across both Ghost hands. The mobile Workspace has small tabs and little repository context. Source inspection confirms that the animated Ghost changes its pose tag at one midpoint, with the same sine arc reused across all five transitions. Section CSS view timelines are guarded by feature queries. The previous 83 Lighthouse score and 711 ms TBT are historical values.

Use the capture script under playwright-report/refinement to reproduce the viewport and interaction samples while the production preview runs on port 4173. Open the trace JSON in Chrome Performance to inspect event timing and main-thread attribution. Keep the generated captures and traces outside Git.

The fresh R10 Lighthouse 13.8 mobile baseline returned Performance 82, Accessibility 100, Best Practices 100, SEO 100, LCP 0.767 s, CLS 0 and TBT 760 ms. Its raw report is baseline/lighthouse.json.

## R11 continuous Ghost routes

GhostJourney measures the same six anchor boxes and applies five endpoint-relative cubic curves from ghostRoutes.ts. The route controls describe departure, travel timing, the transformation window and arrival. SVG color, accessories, brows, hand visibility and the wink are sampled independently from scroll progress. Forward and reverse positions therefore resolve to the same fractional pose. Native scrolling remains the clock. A fixed smoothing delay would add lag during anchor navigation, so eased cubic travel and channel windows provide the continuity instead. The discrete pose tag remains available to existing selectors, but the visible channels are continuous. For manual review, stop partway from Hero to Problem, reverse, and inspect the brow and hand values in the live SVG.

## R12 cinematic entrance

Breach keeps the HTML wordmark during the still opening. When the raster grid starts, it caches the title glyphs and samples only the overlapping glyph rectangle for each tile. Letter fragments share the Glacier fragments' translation and scale. Each frame terminates on elapsed time, with the existing session and reduced-motion controls. The hero's Glacier plane and actions now join the headline and console entrance. Inspect the breakup frame around 650 ms, then watch the stagger settle into the console and actions.

Problem and Uncharted now use a one-shot arrival marker from the measured route. Their CSS effects have a visible resting fallback and avoid persistent view timelines. The contours and near ridge move independently. The Workspace scan and MCP signal retain their existing one-shot intersection scheduling and interactive controls.

## R13 editorial and verification composition

The hero's Glacier field is a standalone SVG plane with one continuous edge. The reading column has no rectangular backing. The console puts the original comparison beside the survived mutation. The Workspace adds a fixed example-repository context beside the selected verification view. MCP uses lighter connector strokes and a distinct evidence label. Uncharted raises the character and quiets contour ink so the terrain reads as a foreground rather than a face mask. Compare the hero edge and panel at desktop size, then open the Workspace evidence view at a narrow width.

## R14 responsive compositions

Tablet and short landscape use a shallower panel angle and independent headline and padding rules. Small portrait views retain the boundary review and comparison in a full-width console. The decorative duplicate file rail is omitted only at that size. Workspace tabs and MCP labels gain type size, and Uncharted uses a narrower, higher anchor above the portrait terrain. The viewport matrix checks text range rectangles in addition to document width. Review the 320 px portrait beside the 820 px tablet and 844 px landscape captures to see the composition changes.

## R15 tactile and keyboard feedback

All Workspace views now occupy the same grid area and contribute to its measured size. Hidden panels are invisible and inert, preserving one accessible tabpanel while keeping the frame steady. Native tabs and navigation retain focus behavior. The primary controls gain quiet hover and press feedback, with a directional arrow on the hero action and return link. In the browser, switch from Analysis through Evidence at 320 px and check that the frame stays put and Tab enters only the current panel.

## R16 startup and frame work

The Uncharted contours are now a static, lazy-decoded SVG. This takes contour generation and 29 path nodes out of the React startup render and leaves the foreground ridge as an inline layer. The Breach caps the raster's longest side at 1,440 pixels and redraws its still surface after resize. The Ghost controller skips render writes when the sampled route channels remain identical. Reduced-motion users retain the anchor poses without downloading the controller.

A GSAP core-only trial lowered the motion chunk to 38.73 kB gzip but failed on ScrollTrigger's checkPrefix dependency in Chromium. The supported GSAP entry point was restored. The production build measures 76.17 kB gzip initial JS, 46.14 kB gzip deferred motion JS and 6.70 kB gzip CSS. The package manifest and lockfile stayed at their existing versions. Compare the raw reports and trace windows in the refinement artifact directory.

Lighthouse 13.8 ran three serial mobile audits against the production preview with headless Chromium, Lighthouse simulated 150 ms RTT, 1,638.4 kbps throughput and 4× CPU slowdown.

| Run | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| R10 baseline | 82 | 100 | 100 | 100 | .767 s | 0 | 760 ms |
| R16 1 | 73 | 100 | 100 | 100 | .782 s | 0 | 1,699 ms |
| R16 2 | 84 | 100 | 100 | 100 | .765 s | .00443 | 631 ms |
| R16 3 | 84 | 100 | 100 | 100 | .757 s | .00030 | 636 ms |
| R16 median per metric | 84 | 100 | 100 | 100 | .765 s | .00030 | 636 ms |

LCP and CLS meet their targets. Startup main-thread blocking remains above 200 ms and the median Performance score remains below 90. The large variation in TBT is present in the raw reports. The accepted changes reduce contour startup work, redundant channel writes and wide-display raster area. The core-only bundle trial was rejected because it broke ScrollTrigger.
