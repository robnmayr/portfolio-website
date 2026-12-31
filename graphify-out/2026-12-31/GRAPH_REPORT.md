# Graph Report - portfolio-website  (2026-12-31)

## Corpus Check
- 114 files · ~66,761 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .css 23, (none) 8, .glb 1)

## Summary
- 742 nodes · 1420 edges · 62 communities (43 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d18ac55`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ProjectStage.jsx
- ProjectStack.jsx
- useLanguage
- steps
- Docs & Deployment
- OrbitPortrait.jsx
- dither-reveal.tsx
- DitheredObject.tsx
- palette.ts
- pixel-led-display.tsx
- portfolio-website
- CLAUDE.md
- Content
- react
- futura/de.md
- futura/en.md
- example-2/de.md
- example-2/en.md
- example-3/de.md
- example-3/en.md
- example-4/de.md
- example-4/en.md
- example-5/de.md
- example-5/en.md
- _template/de.md
- _template/en.md
- react
- main.jsx
- package.json
- dependencies
- chart-context.tsx
- scripts
- polar-root.tsx
- projects.js
- dither-paint.ts
- polar-context.tsx
- radar-canvas.tsx
- ScrollReveal.jsx
- example-6/de.md
- example-6/en.md
- package.json
- example-7/de.md
- example-7/en.md
- ProjectRadar.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 48 edges
2. `useLanguage()` - 37 edges
3. `createDitheredObject()` - 27 edges
4. `usePrefersReducedMotion()` - 25 edges
5. `OrbitPortrait()` - 16 edges
6. `gsap` - 14 edges
7. `Hero()` - 14 edges
8. `ProjectStage()` - 14 edges
9. `Footer()` - 13 edges
10. `ProjectStack()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Deploy to GitHub Pages Workflow` --shares_data_with--> `Vite`  [INFERRED]
  .github/workflows/deploy.yml → README.md
- `Deploy to GitHub Pages Workflow` --implements--> `GitHub Pages Deployment`  [EXTRACTED]
  .github/workflows/deploy.yml → README.md
- `Portfolio Website README` --references--> `Deploy to GitHub Pages Workflow`  [EXTRACTED]
  README.md → .github/workflows/deploy.yml
- `project.md (same for every language)` --references--> `icon()`  [INFERRED]
  src/content/projects/README.md → src/components/Footer/Footer.jsx
- `404 Not Found Page` --references--> `index.html App Shell`  [EXTRACTED]
  public/404.html → index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **GitHub Pages Deployment Pipeline** — github_workflows_deploy_deploy_workflow, readme_github_pages, readme_overview, public_404_not_found_page [INFERRED 0.75]

## Communities (62 total, 19 thin omitted)

### Community 0 - "ProjectStage.jsx"
Cohesion: 0.08
Nodes (35): ClassNames, COMPONENT_DEFAULTS, CursorLayer(), __OriginkitBase_UserCursor(), __originkitPresetProps, Props, useIsStaticRenderer(), UserCursor() (+27 more)

### Community 1 - "ProjectStack.jsx"
Cohesion: 0.19
Nodes (16): BAYER, DITHER_CELL, ditherTile(), coverBlend(), ENTRANCE, EXIT, ProjectStack(), sameList() (+8 more)

### Community 2 - "useLanguage"
Cohesion: 0.07
Nodes (40): App(), AppShell(), Header(), handleLogoClick(), canvasPadStyle, handStyle(), Hero(), HUMAN_HAND (+32 more)

### Community 3 - "steps"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 4 - "Docs & Deployment"
Cohesion: 0.22
Nodes (11): Deploy to GitHub Pages Workflow, index.html App Shell, 404 Not Found Page, CSS Modules, Design Tokens File (src/styles/tokens.css), GitHub Pages Deployment, GSAP (animation library), Lenis (smooth scroll library) (+3 more)

### Community 5 - "OrbitPortrait.jsx"
Cohesion: 0.08
Nodes (40): About(), clamp01(), clamp01(), FlyingHeading(), alphaMask(), axis, BAYER, BOB_PERIODS (+32 more)

### Community 6 - "dither-reveal.tsx"
Cohesion: 0.15
Nodes (12): clamp(), DEFAULTS, DITHER_INDEX, DitherMotion, DitherPointer, DitherReveal(), DitherRevealProps, imageURL() (+4 more)

### Community 7 - "DitheredObject.tsx"
Cohesion: 0.07
Nodes (56): AssetKind, buildShapes(), CAMERA_DIR, cameraDirection(), canvasDimensionLimits, createCanvasResizeObserver(), createDitheredObject(), adoptModel() (+48 more)

### Community 8 - "palette.ts"
Cohesion: 0.21
Nodes (9): CommonChart, TooltipItem, useCommonChart(), DitherColor, PALETTE, Rgb, Seed, TooltipVariant (+1 more)

### Community 9 - "pixel-led-display.tsx"
Cohesion: 0.12
Nodes (22): LedName(), pitchForViewport(), toRgb(), buildColumns(), Direction, DotShape, EXTRA, flickerNoise() (+14 more)

### Community 10 - "portfolio-website"
Cohesion: 0.40
Nodes (4): Build, Local development, portfolio-website, Stack

### Community 12 - "Content"
Cohesion: 0.50
Nodes (3): Common edits, Content, How a file is built

### Community 13 - "react"
Cohesion: 0.06
Nodes (39): three@^0.187.0, gsap, three, CELLS, glow(), modulo(), opacityAt(), PERIMETER (+31 more)

### Community 21 - "futura/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Herausforderungen, Vorgehen, Warum

### Community 22 - "futura/en.md"
Cohesion: 0.33
Nodes (5): Approach, Challenges, Learnt, Result, Why

### Community 23 - "example-2/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 24 - "example-2/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 25 - "example-3/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 26 - "example-3/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 27 - "example-4/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 28 - "example-4/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 29 - "example-5/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 30 - "example-5/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 31 - "_template/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 32 - "_template/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 33 - "react"
Cohesion: 0.11
Nodes (21): react, clamp01(), CopyButton(), Footer(), icon(), monthAndYear(), smooth(), useFooterReveal() (+13 more)

### Community 42 - "main.jsx"
Cohesion: 0.14
Nodes (10): @fontsource/barlow-condensed@^5.3.0, @fontsource/silkscreen@^5.3.0, @fontsource-variable/exo-2@^5.3.0, @fontsource/work-sans@^5.3.0, react-dom@^19.2.8, @fontsource/barlow-condensed, @fontsource/silkscreen, @fontsource-variable/exo-2 (+2 more)

### Community 43 - "package.json"
Cohesion: 0.17
Nodes (11): devDependencies, oxlint@^1.81.0, @types/react@^19.2.18, @types/react-dom@^19.2.7, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, oxlint, @types/react (+3 more)

### Community 44 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, clsx@^2.1.1, d3-shape@^3.2.1, gsap@^3.15.0, @heroicons/react@^2.2.0, motion@^13.4.0, ogl@^1.0.11, react@^19.2.8 (+7 more)

### Community 45 - "chart-context.tsx"
Cohesion: 0.14
Nodes (20): d3-scale@^4.0.3, d3-scale, ChartContext, ChartContextValue, ROOT_OF, Row, SeriesKind, SeriesSpec (+12 more)

### Community 46 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 47 - "polar-root.tsx"
Cohesion: 0.18
Nodes (15): ChartConfig, Margins, CommonChartContext, BloomInput, axisAtAngle(), PolarChartContext, DEFAULT_POLAR_MARGINS, layerOf() (+7 more)

### Community 48 - "projects.js"
Cohesion: 0.14
Nodes (19): js-yaml@^5.5.0, js-yaml, buildLanguage(), dictionary, files, LANGUAGES, site, parse() (+11 more)

### Community 49 - "dither-paint.ts"
Cohesion: 0.12
Nodes (14): BAYER, BloomBlend, BloomConfig, BloomLevel, BloomStyle, BORDER_ALPHA, CELL, clamp01() (+6 more)

### Community 50 - "polar-context.tsx"
Cohesion: 0.25
Nodes (9): ChartType, seedOfColor(), PolarChartContextValue, ROOT_OF, Row, usePolarController(), pieSlices(), radarAxes() (+1 more)

### Community 51 - "radar-canvas.tsx"
Cohesion: 0.24
Nodes (15): backingSize(), bloomLayerStyle(), easeInOutCubic(), prefersReducedMotion(), rgb(), usePolarChart(), distToPolygonEdge(), PieSlice (+7 more)

### Community 52 - "ScrollReveal.jsx"
Cohesion: 0.44
Nodes (8): clamp01(), clampToScroll(), easeBack(), easeOut(), glowAt(), paintPiece(), ScrollReveal(), smooth()

### Community 55 - "example-6/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 57 - "example-6/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 59 - "package.json"
Cohesion: 0.18
Nodes (10): @base-ui/react@^1.9.0, framer-motion@^14.9.0, lenis@^1.3.26, name, private, type, version, @base-ui/react (+2 more)

### Community 61 - "example-7/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 62 - "example-7/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 65 - "ProjectRadar.jsx"
Cohesion: 0.31
Nodes (7): AreaVariant, usePolarPart(), RadarChart(), Radar(), RadarProps, Tooltip(), ProjectRadar()

## Knowledge Gaps
- **5 isolated node(s):** `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)`, `GSAP (animation library)`, `Lenis (smooth scroll library)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 287 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ProjectStage.jsx`, `ProjectRadar.jsx`, `useLanguage`, `ProjectStack.jsx`, `OrbitPortrait.jsx`, `dither-reveal.tsx`, `DitheredObject.tsx`, `palette.ts`, `pixel-led-display.tsx`, `main.jsx`, `dependencies`, `chart-context.tsx`, `react`, `polar-root.tsx`, `polar-context.tsx`, `radar-canvas.tsx`, `ScrollReveal.jsx`, `package.json`?**
  _High betweenness centrality (0.374) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createDitheredObject()` (e.g. with `resetView()` and `resize()`) actually correct?**
  _`createDitheredObject()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ProjectStage.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08130081300813008 - nodes in this community are weakly interconnected._
- **Why does `createDitheredObject()` connect `DitheredObject.tsx` to `react`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.06564364876385337 - nodes in this community are weakly interconnected._
- **Why does `useLanguage()` connect `useLanguage` to `ProjectStage.jsx`, `ProjectRadar.jsx`, `react`, `ProjectStack.jsx`, `OrbitPortrait.jsx`, `react`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._