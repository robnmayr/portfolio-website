---
# The Projects section (English). The German version is ../de/projects.md.
# The projects themselves are not here: every project is a folder in
# ../projects/ (see the README there).

# The line under the heading.
intro: Selected work on hardware, prototypes and research.

# The filter (a dropdown next to the heading): its label for screen readers, the two
# standard entries (the featured projects, all projects) and the heading over the
# categories. Which categories are offered: the ones in `categories` below that at least
# one project has (as its `category` or in its `tags`).
filter:
  label: Filter projects
  featured: Featured
  all: All projects
  categories: Categories
  # The heading of the section for each choice (it is the filter too).
  # One entry per category below; where one is missing, only its name is shown.
  titles:
    featured: Featured projects
    all: All projects
    hardware: Hardware projects
    research: Research projects
    assistive: Assistive tech projects
    interaction: Human-machine projects

# What screen readers announce for the front card, and for the tab of a card behind it
# ({title} becomes the project's title).
showProject: "Show project: {title}"
openLabel: "Open project: {title}"

# The button under the shown project.
details: Click for details

# The button in the project window that takes the 3D model apart and puts it together
# again.
explode: Explode
assemble: Assemble

# The close button of a project's window (screen reader label).
close: Close

# The dither switch under the 3D model: its label, and its buttons.
viewMode: View mode
ditherOn: Dither effect
ditherOff: Clean view
# The third button, on computers only: its text and what shows when pointing at it.
auto: Auto
ditherAuto: "Auto: dithered, fading out under the cursor"

# The button that turns the 3D model back to its first view.
resetView: Reset the view

# Shown in place of the 3D model when it cannot be loaded.
loadError: The 3D model could not be loaded.

# Small headings in a project's window.
tools: Tools & tech
gallery: Gallery
# The enlarged view of the pictures and videos: what screen readers say for a tile
# ({title} becomes its description), and the two arrows.
enlarge: "Enlarge: {title}"
previous: Previous
next: Next

# What screen readers announce while a project's 3D model loads.
loading: Loading the 3D model

# The radar chart in a project's window: heading, the
# names of its two shapes, and the fields (the keys are the ones used in `radar:` in
# project.md; the order here is the order around the chart).
radar:
  heading: Focus of the work
  project: This project
  average: Ø All projects
  axes:
    research: Research
    interaction: Interaction
    design: Design
    software: Software
    electronics: Electronics
    mechanics: Mechanics

# The badge on a card marked `soon: true`.
soon: Coming soon

# The categories: the label of each key (a project's `category`, and the entries of its
# `tags`). The `category` is also the small label on the project's card. The order here is
# the order in the dropdown.
categories:
  hardware: Hardware
  research: Research
  assistive: Assistive tech
  interaction: Human-machine
---
