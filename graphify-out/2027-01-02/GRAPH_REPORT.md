# Graph Report - portfolio-website  (2027-01-02)

## Corpus Check
- 120 files · ~70,661 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 35 file(s) not represented in the graph (top: .css 23, (none) 8, .glb 2)

## Summary
- 778 nodes · 1496 edges · 66 communities (46 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a67f41f5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Footer.jsx
- useLanguage
- App.jsx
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
- radar-canvas.tsx
- polar-context.tsx
- ScrollReveal.jsx
- toma-to/de.md
- example-6/de.md
- example-6/en.md
- toma-to/en.md
- usePrefersReducedMotion
- example-7/de.md
- example-7/en.md
- ProjectRadar.jsx
- usercursor.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 49 edges
2. `useLanguage()` - 38 edges
3. `createDitheredObject()` - 29 edges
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

## Communities (66 total, 20 thin omitted)

### Community 0 - "Footer.jsx"
Cohesion: 0.12
Nodes (15): clsx@^2.1.1, clsx, clamp01(), CopyRow(), Footer(), icon(), monthAndYear(), smooth() (+7 more)

### Community 1 - "useLanguage"
Cohesion: 0.07
Nodes (50): UserCursor(), BAYER, DITHER_CELL, ditherTile(), FolderCover(), ModelStage, Picture(), ProjectFilter() (+42 more)

### Community 2 - "App.jsx"
Cohesion: 0.09
Nodes (20): App(), AppShell(), About(), clamp01(), Header(), handleLogoClick(), LanguageToggle(), SectionNav() (+12 more)

### Community 3 - "steps"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 4 - "Docs & Deployment"
Cohesion: 0.22
Nodes (11): Deploy to GitHub Pages Workflow, index.html App Shell, 404 Not Found Page, CSS Modules, Design Tokens File (src/styles/tokens.css), GitHub Pages Deployment, GSAP (animation library), Lenis (smooth scroll library) (+3 more)

### Community 5 - "OrbitPortrait.jsx"
Cohesion: 0.09
Nodes (37): clamp01(), FlyingHeading(), alphaMask(), axis, BAYER, BOB_PERIODS, clamp01(), ditherTexture() (+29 more)

### Community 6 - "dither-reveal.tsx"
Cohesion: 0.15
Nodes (12): clamp(), DEFAULTS, DITHER_INDEX, DitherMotion, DitherPointer, DitherReveal(), DitherRevealProps, imageURL() (+4 more)

### Community 7 - "DitheredObject.tsx"
Cohesion: 0.07
Nodes (58): AssetKind, buildShapes(), CAMERA_DIR, cameraDirection(), canvasDimensionLimits, createCanvasResizeObserver(), createDitheredObject(), adoptModel() (+50 more)

### Community 8 - "palette.ts"
Cohesion: 0.20
Nodes (11): CommonChart, TooltipItem, useCommonChart(), DitherColor, PALETTE, Rgb, rgb(), Seed (+3 more)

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
Nodes (23): Lightbox(), LoopVideo(), markTone(), ProjectContent(), ProjectRadar, zoom(), DitheredObject, MODEL_LOOK (+15 more)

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
Nodes (30): gsap, FooterHeadline(), canvasPadStyle, handStyle(), Hero(), HUMAN_HAND, ROBOT_HAND, STROKE_DRAWING (+22 more)

### Community 42 - "main.jsx"
Cohesion: 0.14
Nodes (10): @fontsource/barlow-condensed@^5.3.0, @fontsource/silkscreen@^5.3.0, @fontsource-variable/exo-2@^5.3.0, @fontsource/work-sans@^5.3.0, react-dom@^19.2.8, @fontsource/barlow-condensed, @fontsource/silkscreen, @fontsource-variable/exo-2 (+2 more)

### Community 43 - "package.json"
Cohesion: 0.15
Nodes (15): devDependencies, oxlint@^1.81.0, @types/react@^19.2.18, @types/react-dom@^19.2.7, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, name, private (+7 more)

### Community 44 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, @base-ui/react@^1.9.0, d3-shape@^3.2.1, gsap@^3.15.0, @heroicons/react@^2.2.0, lenis@^1.3.26, motion@^13.4.0, ogl@^1.0.11 (+9 more)

### Community 45 - "chart-context.tsx"
Cohesion: 0.15
Nodes (19): d3-scale@^4.0.3, d3-scale, ChartContext, ChartContextValue, ROOT_OF, Row, SeriesKind, SeriesSpec (+11 more)

### Community 46 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 47 - "polar-root.tsx"
Cohesion: 0.17
Nodes (16): react, ChartConfig, Margins, CommonChartContext, BloomInput, axisAtAngle(), PolarChartContext, DEFAULT_POLAR_MARGINS (+8 more)

### Community 48 - "projects.js"
Cohesion: 0.14
Nodes (19): js-yaml@^5.5.0, js-yaml, buildLanguage(), dictionary, files, LANGUAGES, site, parse() (+11 more)

### Community 49 - "dither-paint.ts"
Cohesion: 0.12
Nodes (14): BAYER, BloomBlend, BloomConfig, BloomLevel, BloomStyle, BORDER_ALPHA, CELL, clamp01() (+6 more)

### Community 50 - "radar-canvas.tsx"
Cohesion: 0.31
Nodes (12): backingSize(), bloomLayerStyle(), easeInOutCubic(), prefersReducedMotion(), usePolarChart(), distToPolygonEdge(), pointInPolygon(), polarX() (+4 more)

### Community 51 - "polar-context.tsx"
Cohesion: 0.21
Nodes (12): ChartType, useRevision(), seedOfColor(), PolarChartContextValue, ROOT_OF, Row, usePolarController(), PieSlice (+4 more)

### Community 52 - "ScrollReveal.jsx"
Cohesion: 0.44
Nodes (8): clamp01(), clampToScroll(), easeBack(), easeOut(), glowAt(), paintPiece(), ScrollReveal(), smooth()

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

### Community 60 - "usePrefersReducedMotion"
Cohesion: 0.13
Nodes (24): three@^0.187.0, three, CELLS, glow(), modulo(), opacityAt(), PERIMETER, smoothstep() (+16 more)

### Community 61 - "example-7/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 62 - "example-7/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 65 - "ProjectRadar.jsx"
Cohesion: 0.33
Nodes (6): AreaVariant, usePolarPart(), RadarChart(), Radar(), RadarProps, ProjectRadar()

### Community 69 - "usercursor.tsx"
Cohesion: 0.24
Nodes (9): framer-motion@^14.9.0, framer-motion, ClassNames, COMPONENT_DEFAULTS, CursorLayer(), __OriginkitBase_UserCursor(), __originkitPresetProps, Props (+1 more)

## Knowledge Gaps
- **5 isolated node(s):** `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)`, `GSAP (animation library)`, `Lenis (smooth scroll library)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 300 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `polar-root.tsx` to `Footer.jsx`, `useLanguage`, `App.jsx`, `OrbitPortrait.jsx`, `dither-reveal.tsx`, `DitheredObject.tsx`, `palette.ts`, `pixel-led-display.tsx`, `react`, `Hero.jsx`, `main.jsx`, `package.json`, `dependencies`, `chart-context.tsx`, `radar-canvas.tsx`, `polar-context.tsx`, `ScrollReveal.jsx`, `usePrefersReducedMotion`, `ProjectRadar.jsx`, `usercursor.tsx`?**
  _High betweenness centrality (0.364) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createDitheredObject()` (e.g. with `resetView()` and `resize()`) actually correct?**
  _`createDitheredObject()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Footer.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11956521739130435 - nodes in this community are weakly interconnected._
- **Why does `createDitheredObject()` connect `DitheredObject.tsx` to `usePrefersReducedMotion`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.0673903211216644 - nodes in this community are weakly interconnected._
- **Why does `useLanguage()` connect `useLanguage` to `Footer.jsx`, `Hero.jsx`, `App.jsx`, `ProjectRadar.jsx`, `OrbitPortrait.jsx`, `react`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._