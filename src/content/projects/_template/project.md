---
# What is the same in every language. See ../README.md for all keys.
category: hardware        # hardware | research | assistive | interaction (the main one; the label on the card)
# tags: [interaction]     # more categories the project belongs to (for the filter)
order: 10                 # smaller comes first
featured: false           # true = part of the "Featured" entry of the filter, which is what is shown first
year: 2025
cover: cover.svg          # the picture on the card (a file in this folder)
# coverLight: cover-light.webp   # optional: a different one for light mode (cover is then for dark mode); one picture is enough
# card:
#   coverFit: cover          # the picture fills its part of the card (cropped); without it it is shown whole
#   coverPosition: bottom    # which part stays in view when it is cropped (default: center)
#   # for a cover picture with a plain background of its own (not transparent):
#   background: "#ffffff"       # that background color: the picture is blended into the card in the theme that suits it, and shown unchanged in the other
#   # backgroundLight: "#eeeeee"  # only with a coverLight picture: its background color
# soon: true              # shows a "Coming soon" badge; the card cannot be opened
links:
  - type: github
    url: https://github.com/
radar:                    # how much of the work each field took, 0 (none) to 4 (main focus)
  research: 2
  interaction: 2
  design: 2
  software: 2
  electronics: 2
  mechanics: 2
tools:                    # a name, or written out with a logo and a link:
  - Tool one
  - Tool two
# - name: Tool three
#   icon: tool-three.svg    # an SVG in this folder (or in src/content/tools/)
#   url: https://example.com
#   mono: true              # draw the icon in the text color (for one-color logos)
gallery:
  - file: cover.svg
    size: wide            # small | wide | tall | large
# video: loop.mp4         # optional: a short silent loop (16:10), the preview on the page
# model: model.glb        # optional 3D model (its named top-level parts can be taken apart)
# explode: auto           # only for a model without named parts: take it apart body by body
# modelView:             # optional: how the model is first seen
#   elevation: 35         # degrees above the horizon; leave out for `auto`
#   azimuth: 0            # degrees around the model (0 = from the front)
---
