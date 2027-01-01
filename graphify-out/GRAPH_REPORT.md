# Graph Report - portfolio-website  (2027-01-01)

## Corpus Check
- 120 files · ~70,406 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 35 file(s) not represented in the graph (top: .css 23, (none) 8, .glb 2)

## Summary
- 776 nodes · 1491 edges · 71 communities (49 shown, 22 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e63e8f46`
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
- Hero.jsx
- main.jsx
- package.json
- dependencies
- chart-context.tsx
- scripts
- polar-root.tsx
- projects.js
- dither-paint.ts
- js-yaml
- polar-context.tsx
- FolderCover.jsx
- ogl
- toma-to/de.md
- example-6/de.md
- example-6/en.md
- toma-to/en.md
- package.json
- explodeModel.js
- example-7/de.md
- example-7/en.md
- ProjectRadar.jsx
- react
- TwinPerimeter.jsx
- usercursor.tsx
- ThemeContext.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 49 edges
2. `useLanguage()` - 38 edges
3. `createDitheredObject()` - 27 edges
4. `usePrefersReducedMotion()` - 25 edges
5. `ProjectStage()` - 17 edges
6. `OrbitPortrait()` - 16 edges
7. `Hero()` - 15 edges
8. `gsap` - 14 edges
9. `Footer()` - 14 edges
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

## Communities (71 total, 22 thin omitted)

### Community 0 - "ProjectStage.jsx"
Cohesion: 0.24
Nodes (15): UserCursor(), Caption(), curtain(), down(), Hit(), Media(), ModelStage, Picture() (+7 more)

### Community 1 - "ProjectStack.jsx"
Cohesion: 0.19
Nodes (16): BAYER, DITHER_CELL, ditherTile(), coverBlend(), ENTRANCE, EXIT, ProjectStack(), sameList() (+8 more)

### Community 2 - "useLanguage"
Cohesion: 0.06
Nodes (35): App(), AppShell(), About(), clamp01(), clamp01(), CopyRow(), Footer(), icon() (+27 more)

### Community 3 - "steps"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 4 - "Docs & Deployment"
Cohesion: 0.22
Nodes (11): Deploy to GitHub Pages Workflow, index.html App Shell, 404 Not Found Page, CSS Modules, Design Tokens File (src/styles/tokens.css), GitHub Pages Deployment, GSAP (animation library), Lenis (smooth scroll library) (+3 more)

### Community 5 - "OrbitPortrait.jsx"
Cohesion: 0.07
Nodes (46): gsap, clamp01(), FlyingHeading(), alphaMask(), axis, BAYER, BOB_PERIODS, clamp01() (+38 more)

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
Cohesion: 0.08
Nodes (21): Lightbox(), LoopVideo(), markTone(), ProjectContent(), ProjectRadar, zoom(), DitheredObject, MODEL_LOOK (+13 more)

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

### Community 33 - "Hero.jsx"
Cohesion: 0.10
Nodes (29): FooterHeadline(), canvasPadStyle, handStyle(), Hero(), HUMAN_HAND, ROBOT_HAND, STROKE_DRAWING, StrokeName() (+21 more)

### Community 42 - "main.jsx"
Cohesion: 0.14
Nodes (10): @fontsource/barlow-condensed@^5.3.0, @fontsource/silkscreen@^5.3.0, @fontsource-variable/exo-2@^5.3.0, @fontsource/work-sans@^5.3.0, react-dom@^19.2.8, @fontsource/barlow-condensed, @fontsource/silkscreen, @fontsource-variable/exo-2 (+2 more)

### Community 43 - "package.json"
Cohesion: 0.17
Nodes (11): devDependencies, oxlint@^1.81.0, @types/react@^19.2.18, @types/react-dom@^19.2.7, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, oxlint, @types/react (+3 more)

### Community 44 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, clsx@^2.1.1, d3-scale@^4.0.3, framer-motion@^14.9.0, gsap@^3.15.0, @heroicons/react@^2.2.0, lenis@^1.3.26, react@^19.2.8 (+7 more)

### Community 45 - "chart-context.tsx"
Cohesion: 0.16
Nodes (18): ChartContext, ChartContextValue, ROOT_OF, Row, SeriesKind, SeriesSpec, StrokeVariant, useChartController() (+10 more)

### Community 46 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 47 - "polar-root.tsx"
Cohesion: 0.16
Nodes (15): ChartConfig, Margins, CommonChartContext, BloomInput, PolarChartContext, DEFAULT_POLAR_MARGINS, layerOf(), PolarRoot() (+7 more)

### Community 48 - "projects.js"
Cohesion: 0.16
Nodes (17): buildLanguage(), dictionary, files, LANGUAGES, site, parse(), asList(), assets (+9 more)

### Community 49 - "dither-paint.ts"
Cohesion: 0.13
Nodes (22): backingSize(), BAYER, BloomBlend, BloomConfig, bloomLayerStyle(), BloomLevel, BloomStyle, BORDER_ALPHA (+14 more)

### Community 51 - "polar-context.tsx"
Cohesion: 0.19
Nodes (16): ChartType, useRevision(), axisAtAngle(), PolarChartContextValue, ROOT_OF, Row, usePolarChart(), usePolarController() (+8 more)

### Community 52 - "FolderCover.jsx"
Cohesion: 0.18
Nodes (13): FolderCover(), ModelStage, Picture(), FOLDER_COVER, FOLDER_MODEL, PROJECT_HEADING, PROJECT_VIEW, STAGE_MEDIA (+5 more)

### Community 54 - "toma-to/de.md"
Cohesion: 0.29
Nodes (6): Aufgabe, Bedienkonzept, Ergebnis, Gelernt, Herausforderungen, Vorgehen

### Community 55 - "example-6/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 57 - "example-6/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 58 - "toma-to/en.md"
Cohesion: 0.29
Nodes (6): Approach, Brief, Challenges, Interaction, Learnt, Result

### Community 59 - "package.json"
Cohesion: 0.18
Nodes (10): @base-ui/react@^1.9.0, d3-shape@^3.2.1, motion@^13.4.0, name, private, type, version, @base-ui/react (+2 more)

### Community 60 - "explodeModel.js"
Cohesion: 0.26
Nodes (13): three@^0.187.0, three, assembly(), byBodies(), byParts(), ease(), explodeModel(), isWires() (+5 more)

### Community 61 - "example-7/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 62 - "example-7/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 65 - "ProjectRadar.jsx"
Cohesion: 0.31
Nodes (7): AreaVariant, usePolarPart(), RadarChart(), Radar(), RadarProps, Tooltip(), ProjectRadar()

### Community 67 - "react"
Cohesion: 0.26
Nodes (7): react, ease(), fitDistance(), ModelStage(), ThemeToggle(), useTheme(), usePrefersReducedMotion()

### Community 68 - "TwinPerimeter.jsx"
Cohesion: 0.36
Nodes (7): CELLS, glow(), modulo(), opacityAt(), PERIMETER, smoothstep(), TwinPerimeter()

### Community 69 - "usercursor.tsx"
Cohesion: 0.32
Nodes (7): ClassNames, COMPONENT_DEFAULTS, CursorLayer(), __OriginkitBase_UserCursor(), __originkitPresetProps, Props, useIsStaticRenderer()

### Community 70 - "ThemeContext.jsx"
Cohesion: 0.60
Nodes (4): getStoredTheme(), getSystemTheme(), ThemeContext, ThemeProvider()

## Knowledge Gaps
- **5 isolated node(s):** `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)`, `GSAP (animation library)`, `Lenis (smooth scroll library)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 300 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ProjectStage.jsx`, `ProjectStack.jsx`, `useLanguage`, `OrbitPortrait.jsx`, `dither-reveal.tsx`, `DitheredObject.tsx`, `palette.ts`, `pixel-led-display.tsx`, `react`, `Hero.jsx`, `main.jsx`, `dependencies`, `chart-context.tsx`, `polar-root.tsx`, `dither-paint.ts`, `polar-context.tsx`, `FolderCover.jsx`, `package.json`, `ProjectRadar.jsx`, `TwinPerimeter.jsx`, `usercursor.tsx`, `ThemeContext.jsx`?**
  _High betweenness centrality (0.363) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createDitheredObject()` (e.g. with `resetView()` and `resize()`) actually correct?**
  _`createDitheredObject()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.06490384615384616 - nodes in this community are weakly interconnected._
- **Why does `createDitheredObject()` connect `DitheredObject.tsx` to `explodeModel.js`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06653225806451613 - nodes in this community are weakly interconnected._
- **Why does `useLanguage()` connect `useLanguage` to `ProjectStage.jsx`, `ProjectRadar.jsx`, `Hero.jsx`, `ProjectStack.jsx`, `react`, `OrbitPortrait.jsx`, `react`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._