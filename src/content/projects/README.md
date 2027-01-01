# Projects

Every project is one folder here. The page finds it by itself: **a new project is
a copied folder, nothing else.** (Folders starting with `_` are ignored.)

```
projects/
  _template/        copy this to start a new project
  my-project/
    project.md      what is the same in every language
    en.md           English texts
    de.md           German texts
    cover.webp      the pictures (and an optional 3D model) of the project
    ...
```

## Add a project

1. Copy `_template/` and rename the copy (the folder name is only for you).
2. Put the pictures into the folder.
3. Fill in `project.md`, `en.md` and `de.md`. Keep English and German in step.
4. Save. The page reloads, and the project is there.

Delete a project by deleting its folder. The `example-…` folders are placeholders.

## project.md (same for every language)

| key | what it is |
| --- | --- |
| `category` | the project's main category (`hardware`, `research`, `assistive`, `interaction`, or any key from `categories` in `en/projects.md`); also the small label on the card |
| `tags` | optional: more categories the project belongs to, e.g. `[interaction, assistive]`; with `category` they are what the dropdown above the cards filters by |
| `order` | a number, smaller comes first |
| `featured` | `true`: part of the dropdown entry "Featured", which is what is shown at first. The other entries of the dropdown are "All projects" and one per category. |
| `year` | shown on the card |
| `cover` | file name of the picture on the card: it takes the lower 60% of the card, and the lower 30% of the card fade from the card's color to transparent over it (the title and summary are above it) |
| `coverLight` | optional: a different picture for light mode (`cover` is then used for dark mode). One picture is enough: it is used in both themes, unchanged (see `card.background` below). |
| `card` | optional: `coverFit` (`cover` crops the picture so that it fills its part of the card, otherwise it is shown whole), `coverPosition` (which part stays in view when it is cropped: `center` by default, or `bottom`, `top`, `left`, ...), `background` (a color such as `"#ffffff"`): the plain background color of the `cover` picture, if it has one instead of a transparent one. In the theme that suits that background (a light picture in the light theme, a dark one in the dark theme) the picture is blended into the card so that no rectangle shows. In the other theme the picture is shown exactly as it is, unchanged: a light picture then keeps its light background on the dark card. `backgroundLight` is the background color of `coverLight`, if there is one. Pictures with a transparent background need nothing and look right in both themes. |
| `soon` | `true`: "Coming soon" badge, the card cannot be opened |
| `links` | list of `type` + `url` (e.g. `github`, `paper`); the label is in `en.md` / `de.md` |
| `tools` | list of tools and technologies. Each is a name (`- KiCad`) or, to add a logo and a link, `name` + `icon` (an SVG file in the project folder or in `src/content/tools/`) + `url` (the tool's homepage: the chip becomes a link) + `mono: true` (draw the icon in the text color; for one-color logos). What is missing is taken from the shared list `src/content/tools/tools.md`, where tools used in several projects are defined once. |
| `radar` | optional: the profile of the work as a radar chart. One value per field, from `0` (not involved) to `4` (main focus): `research` (studies, evaluation), `interaction` (concept, UX, how it is used), `design` (the look: graphics, form, visual language), `software` (code, firmware, apps), `electronics` (circuits, sensors, PCBs), `mechanics` (CAD, enclosure, fabrication). The fields and their names are in `en/projects.md` and `de/projects.md` (`radar:`). Use the same scale in every project: the grey shape behind is the average of all projects that have a `radar`. |
| `gallery` | list of `file` + `size` (`small`, `wide`, `tall`, `large`) for the picture grid in the project's window. A click shows the file whole and large. `file` may be a video (`.mp4`, `.webm`): it plays by itself, silent and in a loop; add `poster:` (a picture) for the time it loads. `small` and `large` tiles are about 16:10. Keep files small: WebP up to 1920 px wide; video as H.264 without sound, up to 1600 x 900, and without the phone's location data (`ffmpeg -an -map_metadata -1`). HDR videos from a phone have to be converted to normal color first. |
| `video` | optional: file name of a short silent loop that shows the project (render, filmed, or a screen recording with zooms). MP4 (H.264), 16:10, e.g. 1280 x 800, 6 to 10 s, ideally under 3 MB. It is the preview on the page; without one the cover picture is shown. Keep a cover in any case. |
| `videoSmall` | optional: the same loop for phones, 960 x 600, about half the size: `ffmpeg -i video.mp4 -vf scale=960:600 -c:v libx264 -preset veryslow -crf 26 -pix_fmt yuv420p -movflags +faststart -an -map_metadata -1 video-small.mp4`. Make it anew whenever the video changes. |
| `model` | optional: file name of a 3D model (shown in the project's window) |
| `explode` | optional: `auto` takes a model without named parts apart body by body |
| `modelView` | optional: how the model is first seen: `elevation` (degrees above the horizon, default `auto`: a flat object such as a keyboard is seen from higher up, a tall one from nearly level) and `azimuth` (degrees around the model, 0 = from the front). The model is always scaled to fill the container, whatever its size. |

On the page the projects are shown one at a time, driven by scrolling (`PROJECT_VIEW = 'stage'` in `src/components/Projects/projectsConfig.js`): in a framed window the project's video (`video:`, else its cover picture) is drawn up over the previous project's like a curtain, its title and category stand below. A label follows the pointer over the window; a click opens the project. With `STAGE_MEDIA = 'model'` the window shows the 3D model in motion instead of the video. The dropdown next to the heading decides which projects are passed through: the featured ones (by `order`) at first, or all of them, or one category.

**Taking a model apart.** The project window has a button for it when the GLB has named parts: every object at the top level of the file is one part and stays together, with everything inside it. Group in the program that exports the model (in Blender: join objects, or parent them to an empty per part, e.g. `case`, `pcb`, `switches`, `keycaps`, then export as glTF with the hierarchy). The parts are stacked apart by their height. Where heights mislead (a board with tall parts on it), give every part a custom property `layer` (0 = bottom) and export the custom properties too. Objects whose name starts with `wires_` (rigid cables between parts) are not parts: they show while the model is together and are hidden as soon as it comes apart or puts itself together. Meshopt-compressed GLB files are read (`assets/blender/export-web.py` writes such a file for the keyboard). A model with named parts puts itself together when the project window opens, layer by layer from the bottom (the bottom layer stays put and the others come down onto it; a part without `_WAVE` waits until everything underneath is on its way, so nothing passes through anything); parts with a vertex attribute `_WAVE` (0 to 1) land piece by piece, as a wave (timing in `explodeModel.js`). A model without named parts shows the button only with `explode: auto`, which splits it into its separate bodies (labels and two-part pieces then come apart too).

The earlier view, a pile of folder cards, is still there (`PROJECT_VIEW = 'folder'`); the rest of this paragraph is about it. A picture with a transparent background shows its whole object, however much empty space the file has around it; `coverFit`, `coverPosition` and the fade apply to pictures with a background of their own (`FOLDER_COVER` can switch this off in `src/components/Projects/projectsConfig.js`). A project with a 3D model (`model:`) shows that model on its card instead of the picture, in motion: it assembles itself from its parts when it comes into view, comes apart while the pointer is over it and turns a little after the pointer (`FOLDER_MODEL` in the same file switches this off; `modelView` sets the viewing angle there too). Nothing has to be prepared in the model: every separate body becomes a part, parts move by their height. The picture stays as long as the model is loading, so keep a cover. All cards lie on top of each other, the front one has the page's background color and only the (darker) tabs of the others show. The dropdown next to the heading decides which projects are in the pile: the featured ones (by `order`) at first, or all of them, or one category. Cards that drop out sink away, new ones slide in. Each card shows the title and summary, centered, above its cover picture (the cover takes the lower 60% of the card); the tabs along the top are one per project, in this order, all in one row.

## en.md / de.md (one per language)

The YAML block holds the short texts: `title`, `summary` (the line on the card),
`coverAlt` (describes the cover for screen readers), `links` (label per link
type) and `gallery` (one description per gallery picture, in the same order).

Below it is the case study. Text before the first `## ` heading is the
introduction; every `## Heading` starts a numbered section. The template has five:
**Problem** (the brief and the limits), **Approach** (why this strategy, what you
taught yourself), **Setbacks** (what did not go well and how it was overcome),
**Result** (something measurable) and **Learnt** (what it changed for you); the
questions are in comments (`<!-- -->`) that are not shown. Rename, remove or add
sections as you like, but leave a blank line after each heading. There is no section
for the tools: they are the chips under the title (`tools` in `project.md`). The
links come at the very end.

While developing, the browser console warns when something is missing (a file, a
title, a language).
