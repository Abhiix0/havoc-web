# PROJECT PHANTOM

## C00 baseline

HEAD was 1d14869 on main. The owner supplied references/sections.png as an untracked brand and narrative reference. The six scenes and pre-release metadata remain the content contract. The baseline uses React 19, Vite 8, GSAP 3.15.1 and a lazy-loaded SVG character controller. Backgrounds are assigned section by section. The Ghost reads measured anchor rectangles and does most of the cross-scene visual work. Cloudflare Pages serves the Vite dist directory.

Fresh production-preview screenshots and Chromium DevTools traces are in playwright-report/phantom/baseline. The two R17 journey recordings copied into that directory represent the same Git revision. Browser MCP and Context7 were absent from the active catalog, so local Playwright and CDP supply the browser evidence.

R17 Lighthouse medians were Performance 84, TBT 636 ms, LCP .765 s and CLS .00030. Run 2 assigned about 1,693 ms to Style & Layout and 423 ms to script evaluation. Its largest task was 623 ms. The previous 4× CDP cold trace found two long full-document layouts covering 517 objects on the first pass. The events were outside recorded JavaScript functions. This identifies initial document layout as the dominant area of work in those captures. It does not establish which DOM or CSS feature caused the stall. The R17 sizing grid includes inactive Workspace panels in layout, making their cost a candidate for the prototype comparison.

The design studies suggest different lessons for this project. Igloo's case study shows continuity through one material world. Lusion and Active Theory inform large spatial objects and environmental pacing. Obys and Studio Freight inform the use of type and deliberate scale. The project will use its own slate, Glacier and fractured strata rather than their assets or compositions.

Sources: [Igloo Inc.](https://www.igloo.inc/), [Lusion](https://lusion.co/), [Active Theory](https://activetheory.net/), [Obys](https://obys.agency/), [Studio Freight](https://www.studiofreight.com/).
