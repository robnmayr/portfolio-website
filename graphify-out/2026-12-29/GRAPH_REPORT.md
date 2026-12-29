# Graph Report - portfolio-website  (2026-12-29)

## Corpus Check
- 112 files · ~64,827 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .css 23, (none) 8, .glb 1)

## Summary
- 727 nodes · 1377 edges · 63 communities (42 shown, 21 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `898927cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ProjectStage.jsx
- Projects.jsx
- useLanguage
- steps
- Docs & Deployment
- OrbitPortrait.jsx
- dither-reveal.tsx
- DitheredObject.tsx
- ProjectStack.jsx
- pixel-led-display.tsx
- portfolio-website
- CLAUDE.md
- Content
- react
- example-1/de.md
- example-1/en.md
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
- Projects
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
- js-yaml
- motion
- example-6/de.md
- example-6/en.md
- package.json
- example-7/de.md
- example-7/en.md
- ProjectRadar.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 46 edges
2. `useLanguage()` - 37 edges
3. `createDitheredObject()` - 27 edges
4. `usePrefersReducedMotion()` - 23 edges
5. `OrbitPortrait()` - 16 edges
6. `gsap` - 14 edges
7. `Hero()` - 14 edges
8. `ProjectStage()` - 14 edges
9. `ProjectStack()` - 13 edges
10. `ProjectDialog()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Deploy to GitHub Pages Workflow` --shares_data_with--> `Vite`  [INFERRED]
  .github/workflows/deploy.yml → README.md
- `Deploy to GitHub Pages Workflow` --implements--> `GitHub Pages Deployment`  [EXTRACTED]
  .github/workflows/deploy.yml → README.md
- `Portfolio Website README` --references--> `Deploy to GitHub Pages Workflow`  [EXTRACTED]
  README.md → .github/workflows/deploy.yml
- `404 Not Found Page` --references--> `index.html App Shell`  [EXTRACTED]
  public/404.html → index.html
- `AppShell()` --calls--> `Projects()`  [EXTRACTED]
  src/App.jsx → src/components/Projects/Projects.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **GitHub Pages Deployment Pipeline** — github_workflows_deploy_deploy_workflow, readme_github_pages, readme_overview, public_404_not_found_page [INFERRED 0.75]

## Communities (63 total, 21 thin omitted)

### Community 0 - "ProjectStage.jsx"
Cohesion: 0.12
Nodes (25): ClassNames, COMPONENT_DEFAULTS, CursorLayer(), __OriginkitBase_UserCursor(), __originkitPresetProps, Props, useIsStaticRenderer(), UserCursor() (+17 more)

### Community 1 - "Projects.jsx"
Cohesion: 0.13
Nodes (19): ProjectFilter(), Projects(), FOLDER_COVER, FOLDER_MODEL, PROJECT_HEADING, PROJECT_VIEW, STAGE_MEDIA, STAGE_SNAP (+11 more)

### Community 2 - "useLanguage"
Cohesion: 0.06
Nodes (48): App(), AppShell(), About(), Footer(), Header(), handleLogoClick(), canvasPadStyle, handStyle() (+40 more)

### Community 3 - "steps"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 4 - "Docs & Deployment"
Cohesion: 0.22
Nodes (11): Deploy to GitHub Pages Workflow, index.html App Shell, 404 Not Found Page, CSS Modules, Design Tokens File (src/styles/tokens.css), GitHub Pages Deployment, GSAP (animation library), Lenis (smooth scroll library) (+3 more)

### Community 5 - "OrbitPortrait.jsx"
Cohesion: 0.08
Nodes (38): clamp01(), clamp01(), FlyingHeading(), alphaMask(), axis, BAYER, BOB_PERIODS, clamp01() (+30 more)

### Community 6 - "dither-reveal.tsx"
Cohesion: 0.15
Nodes (12): clamp(), DEFAULTS, DITHER_INDEX, DitherMotion, DitherPointer, DitherReveal(), DitherRevealProps, imageURL() (+4 more)

### Community 7 - "DitheredObject.tsx"
Cohesion: 0.07
Nodes (56): AssetKind, buildShapes(), CAMERA_DIR, cameraDirection(), canvasDimensionLimits, createCanvasResizeObserver(), createDitheredObject(), adoptModel() (+48 more)

### Community 8 - "ProjectStack.jsx"
Cohesion: 0.14
Nodes (20): BAYER, DITHER_CELL, ditherTile(), FolderCover(), ModelStage, Picture(), coverBlend(), ENTRANCE (+12 more)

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
Nodes (40): gsap@^3.15.0, gsap, react, three, CELLS, glow(), modulo(), opacityAt() (+32 more)

### Community 21 - "example-1/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 22 - "example-1/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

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

### Community 33 - "Projects"
Cohesion: 0.40
Nodes (4): Add a project, en.md / de.md (one per language), project.md (same for every language), Projects

### Community 42 - "main.jsx"
Cohesion: 0.14
Nodes (10): @fontsource/barlow-condensed@^5.3.0, @fontsource/silkscreen@^5.3.0, @fontsource-variable/exo-2@^5.3.0, @fontsource/work-sans@^5.3.0, react-dom@^19.2.8, @fontsource/barlow-condensed, @fontsource/silkscreen, @fontsource-variable/exo-2 (+2 more)

### Community 43 - "package.json"
Cohesion: 0.17
Nodes (11): devDependencies, oxlint@^1.81.0, @types/react@^19.2.18, @types/react-dom@^19.2.7, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, oxlint, @types/react (+3 more)

### Community 44 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, clsx@^2.1.1, d3-scale@^4.0.3, @heroicons/react@^2.2.0, lenis@^1.3.26, ogl@^1.0.11, react@^19.2.8, tailwind-merge@^3.7.0 (+7 more)

### Community 45 - "chart-context.tsx"
Cohesion: 0.16
Nodes (18): ChartContext, ChartContextValue, ROOT_OF, Row, SeriesKind, SeriesSpec, StrokeVariant, useChartController() (+10 more)

### Community 46 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 47 - "polar-root.tsx"
Cohesion: 0.16
Nodes (16): ChartConfig, Margins, CommonChartContext, TooltipItem, BloomInput, axisAtAngle(), PolarChartContext, DEFAULT_POLAR_MARGINS (+8 more)

### Community 48 - "projects.js"
Cohesion: 0.21
Nodes (12): LANGUAGES, asList(), assets, build(), byLanguage, sectionsOf(), slugs, texts (+4 more)

### Community 49 - "dither-paint.ts"
Cohesion: 0.10
Nodes (21): useCommonChart(), BloomBlend, BloomConfig, BloomLevel, BloomStyle, BORDER_ALPHA, CELL, clamp01() (+13 more)

### Community 50 - "polar-context.tsx"
Cohesion: 0.23
Nodes (10): ChartType, useRevision(), CommonChart, PolarChartContextValue, ROOT_OF, Row, usePolarController(), pieSlices() (+2 more)

### Community 51 - "radar-canvas.tsx"
Cohesion: 0.22
Nodes (16): backingSize(), BAYER, bloomLayerStyle(), easeInOutCubic(), OFF_TIER, prefersReducedMotion(), usePolarChart(), distToPolygonEdge() (+8 more)

### Community 55 - "example-6/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 57 - "example-6/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 59 - "package.json"
Cohesion: 0.18
Nodes (10): @base-ui/react@^1.9.0, d3-shape@^3.2.1, framer-motion@^14.9.0, name, private, type, version, @base-ui/react (+2 more)

### Community 61 - "example-7/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 62 - "example-7/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 65 - "ProjectRadar.jsx"
Cohesion: 0.33
Nodes (6): AreaVariant, usePolarPart(), RadarChart(), Radar(), RadarProps, ProjectRadar()

## Knowledge Gaps
- **5 isolated node(s):** `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)`, `GSAP (animation library)`, `Lenis (smooth scroll library)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 287 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ProjectStage.jsx`, `ProjectRadar.jsx`, `useLanguage`, `Projects.jsx`, `OrbitPortrait.jsx`, `dither-reveal.tsx`, `DitheredObject.tsx`, `ProjectStack.jsx`, `pixel-led-display.tsx`, `main.jsx`, `dependencies`, `chart-context.tsx`, `polar-root.tsx`, `dither-paint.ts`, `polar-context.tsx`, `radar-canvas.tsx`, `package.json`?**
  _High betweenness centrality (0.363) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createDitheredObject()` (e.g. with `resetView()` and `resize()`) actually correct?**
  _`createDitheredObject()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ProjectStage.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11576354679802955 - nodes in this community are weakly interconnected._
- **Why does `createDitheredObject()` connect `DitheredObject.tsx` to `react`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `Projects.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1349206349206349 - nodes in this community are weakly interconnected._
- **Why does `useLanguage()` connect `useLanguage` to `ProjectStage.jsx`, `ProjectRadar.jsx`, `Projects.jsx`, `OrbitPortrait.jsx`, `ProjectStack.jsx`, `react`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._