import { LANGUAGES } from './index'
import { parse } from './parse'

// The projects. Every project is a folder in ./projects/ (see projects/README.md
// for how to add one):
//
//   projects/<name>/project.md   what is the same in every language (category,
//                                order, links, tools, picture files, ...)
//   projects/<name>/en.md        the English texts: title, summary, case study
//   projects/<name>/de.md        the German ones
//   projects/<name>/*.webp ...   the pictures (and a 3D model) of that project
//
// Folders whose name starts with `_` (the template) are ignored. The page finds
// projects by itself: no code has to change when one is added.

const texts = import.meta.glob(['./projects/*/*.md', '!./projects/_*/*.md'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Pictures and models of every project, as URLs.
const assets = import.meta.glob(['./projects/*/*', '!./projects/*/*.md', '!./projects/_*/*'], {
  query: '?url',
  import: 'default',
  eager: true,
})

// The tools used again and again (icon + homepage, defined once), see tools/tools.md.
const toolsRaw = import.meta.glob('./tools/tools.md', { query: '?raw', import: 'default', eager: true })
const toolIcons = import.meta.glob('./tools/*.svg', { query: '?url', import: 'default', eager: true })
const toolRegistry = Object.fromEntries(
  Object.entries(parse(Object.values(toolsRaw)[0] ?? '').data).map(([name, entry]) => [name.toLowerCase(), entry ?? {}]),
)

const slugs = [...new Set(Object.keys(texts).map((path) => path.split('/')[2]))]

const asList = (value) => (Array.isArray(value) ? value : value == null ? [] : [value])

// The case study: the text below the YAML block, split at `## Heading` lines into
// sections (the text before the first heading is the introduction).
function sectionsOf(body) {
  const intro = []
  const sections = []
  let current = null
  const lines = []
  const flush = () => {
    const paragraphs = lines
      .join('\n')
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.replace(/\s*\n\s*/g, ' ').trim())
      .filter(Boolean)
    if (current) current.paragraphs = paragraphs
    else intro.push(...paragraphs)
    lines.length = 0
  }
  body.split(/\r?\n/).forEach((line) => {
    const heading = line.match(/^##\s+(.+?)\s*$/)
    if (heading) {
      flush()
      current = { title: heading[1], paragraphs: [] }
      sections.push(current)
    } else {
      lines.push(line)
    }
  })
  flush()
  return { intro, sections }
}

function warn(slug, message) {
  if (import.meta.env.DEV) console.warn(`[projects/${slug}] ${message}`)
}

function build(language) {
  return slugs
    .map((slug) => {
      const file = (name) => assets[`./projects/${slug}/${name}`]
      const shared = parse(texts[`./projects/${slug}/project.md`] ?? '').data
      const raw = texts[`./projects/${slug}/${language}.md`]
      if (!texts[`./projects/${slug}/project.md`]) warn(slug, 'project.md is missing.')
      if (raw === undefined) warn(slug, `${language}.md is missing.`)
      const { data: lang, body } = parse(raw ?? '')
      const { intro, sections } = sectionsOf(body)

      const picture = (name) => {
        if (!name) return undefined
        if (!file(name)) warn(slug, `the file "${name}" is not in the folder.`)
        return file(name)
      }
      const gallery = asList(shared.gallery).map((item, index) => {
        const entry = typeof item === 'string' ? { file: item } : item
        return {
          src: picture(entry.file),
          // A video plays by itself, silent and in a loop; `poster` stands in while it loads.
          video: /\.(mp4|webm)$/i.test(entry.file ?? ''),
          poster: picture(entry.poster),
          size: entry.size ?? 'small',
          alt: asList(lang.gallery)[index] ?? '',
        }
      })
      if (lang.gallery && asList(lang.gallery).length !== gallery.length) {
        warn(slug, `${language}.md has ${asList(lang.gallery).length} gallery texts for ${gallery.length} pictures.`)
      }
      // A tool is a name, or `name` + `icon` + `url` + `mono`. What is missing comes from
      // the shared list (tools/tools.md); an icon file is looked for in the project's
      // folder first, then in the tools folder.
      const tools = asList(shared.tools).map((item) => {
        const entry = typeof item === 'string' ? { name: item } : (item ?? {})
        const name = String(entry.name ?? '')
        const merged = { ...toolRegistry[name.toLowerCase()], ...entry }
        const icon = merged.icon ? (file(merged.icon) ?? toolIcons[`./tools/${merged.icon}`]) : undefined
        if (merged.icon && !icon) warn(slug, `the icon "${merged.icon}" of the tool "${name}" is in neither folder.`)
        return { name, icon, url: merged.url ?? '', mono: merged.mono === true }
      })
      if (!lang.title) warn(slug, `${language}.md has no title.`)
      if (!lang.summary) warn(slug, `${language}.md has no summary.`)
      if (!shared.cover) warn(slug, 'project.md has no cover picture.')

      return {
        slug,
        category: shared.category ?? '',
        // More categories the project belongs to (for the filter).
        tags: asList(shared.tags).map(String),
        order: Number(shared.order ?? 999),
        featured: shared.featured === true,
        year: shared.year ?? '',
        tools,
        // How much of the work each field took (axis -> 0..4), see projects/README.md.
        radar: shared.radar && typeof shared.radar === 'object' ? shared.radar : null,
        links: asList(shared.links).map((link) => ({
          type: link.type,
          url: link.url,
          label: lang.links?.[link.type] ?? link.type,
        })),
        soon: shared.soon === true,
        // The fill of the project's card, when its picture has a plain background of its own
        // (instead of a transparent one): the card takes that color, per theme.
        card: {
          background: shared.card?.background ? String(shared.card.background) : '',
          backgroundLight: shared.card?.backgroundLight ? String(shared.card.backgroundLight) : '',
          // How the cover fills its part of the card: whole (`contain`) or cropped to fill it (`cover`).
          coverFit: shared.card?.coverFit === 'cover' ? 'cover' : 'contain',
          // Which part of the picture stays in view when it is cropped (`center`, `bottom`, `left top`, ...).
          coverPosition: /^[a-z0-9% ]+$/i.test(String(shared.card?.coverPosition ?? '')) ? String(shared.card.coverPosition) : 'center',
        },
        cover: picture(shared.cover),
        coverLight: picture(shared.coverLight),
        coverAlt: lang.coverAlt ?? '',
        gallery,
        // A short looping video that shows the project (the preview on the stage).
        video: picture(shared.video),
        videoSmall: picture(shared.videoSmall), // the same loop for phones
        model: picture(shared.model),
        // `explode: auto` in project.md: take the model apart body by body (without it only
        // models whose parts are named and grouped can be taken apart).
        explodeAuto: shared.explode === 'auto',
        // How the 3D model is first seen: `elevation` (degrees above the horizon, or `auto`)
        // and `azimuth` (degrees around the model; 0 = from the front).
        modelView: {
          elevation: typeof shared.modelView?.elevation === 'number' ? shared.modelView.elevation : 'auto',
          azimuth: Number(shared.modelView?.azimuth ?? 0),
        },
        title: lang.title ?? slug,
        summary: lang.summary ?? '',
        intro,
        sections,
      }
    })
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))
}

const byLanguage = Object.fromEntries(LANGUAGES.map((language) => [language, build(language)]))

// All projects in one language, sorted by `order`.
export const getProjects = (language) => byLanguage[language] ?? []
