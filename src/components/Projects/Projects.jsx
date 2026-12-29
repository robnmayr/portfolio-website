import { useMemo, useRef, useState } from 'react'
import { getProjects } from '../../content/projects'
import { useLanguage } from '../../context/LanguageContext'
import { ProjectDialog } from './ProjectDialog'
import { ProjectFilter } from './ProjectFilter'
import { ProjectStack } from './ProjectStack'
import { ProjectStage } from './ProjectStage'
import { ProjectTitle } from './ProjectTitle'
import { PROJECT_HEADING, PROJECT_VIEW } from './projectsConfig'
import styles from './Projects.module.css'

// The projects come from the folders in src/content/projects/ (see the README
// there). They are a pile of folder cards (ProjectStack); the dropdown next to the heading
// decides which of them are in it: the featured ones at first, all of them, or one
// category. The section is as tall as the screen; when it scrolls into view the cards of the
// stack move in from below, one after another, and out again when you scroll back up.
export function Projects() {
  const { t, language } = useLanguage()
  const [filter, setFilter] = useState('featured')
  // The project whose window is open (its folder name; the project itself is looked
  // up in the current language, so the window follows a language switch) and whether it
  // was opened with the keyboard.
  const [opened, setOpened] = useState(null)
  const trackRef = useRef(null)

  // The projects with the featured ones first (the cards keep this order, so the tabs do
  // too); `matches` says which belong to a filter.
  const { ordered, featuredCount } = useMemo(() => {
    const projects = getProjects(language)
    const featured = projects.filter((project) => project.featured)
    // Without any featured project the first three count as featured.
    const first = featured.length ? featured : projects.slice(0, 3)
    return { ordered: [...first, ...projects.filter((project) => !first.includes(project))], featuredCount: first.length }
  }, [language])

  const matches = (project, key) =>
    key === 'all' || project.category === key || project.tags.includes(key)
  const indicesFor = (key) =>
    key === 'featured'
      ? ordered.slice(0, featuredCount).map((_, index) => index)
      : ordered.flatMap((project, index) => (matches(project, key) ? [index] : []))

  const standard = [
    { value: 'featured', label: t.projects.filter.featured, count: featuredCount },
    { value: 'all', label: t.projects.filter.all, count: ordered.length },
  ]
  // The categories of the filter: those in projects.md that at least one project has.
  const categories = Object.entries(t.projects.categories ?? {})
    .map(([value, label]) => ({ value, label, count: indicesFor(value).length }))
    .filter((option) => option.count > 0)
  // A filter that no longer exists (after a content change) falls back to the featured ones.
  const current = [...standard, ...categories].some((option) => option.value === filter) ? filter : 'featured'
  const visible = indicesFor(current)
  const openProject = ordered.find((project) => project.slug === opened?.slug)

  const filterProps = { value: current, onChange: setFilter, standard, categories }
  // What the heading says for this choice (`filter.titles` in projects.md).
  const title = t.projects.filter.titles?.[current] ?? [...standard, ...categories].find((option) => option.value === current)?.label

  const header = PROJECT_HEADING === 'title' ? (
    <header className={styles.titleHeader}>
      <ProjectTitle title={title} {...filterProps} />
    </header>
  ) : (
    <header className={`${styles.header} ${PROJECT_VIEW === 'stage' ? styles.compact : ''}`}>
      <div>
        <h2 className={styles.heading}>{t.nav.projects}</h2>
        {t.projects.intro && <p className={styles.intro}>{t.projects.intro}</p>}
      </div>
      <ProjectFilter {...filterProps} />
    </header>
  )
  const onOpen = (project, byKeyboard) => setOpened({ slug: project.slug, byKeyboard })

  return (
    <section id="projects" className={styles.projects} aria-label={t.nav.projects}>
      {PROJECT_VIEW === 'folder' ? (
        // The first cards move in once this element has scrolled into view (ProjectStack).
        <div ref={trackRef} className={styles.track}>
          <div className={styles.stage}>
            {header}
            <ProjectStack projects={ordered} visible={visible} trackRef={trackRef} onOpen={onOpen} />
          </div>
        </div>
      ) : (
        <ProjectStage projects={visible.map((index) => ordered[index])} filterKey={current} header={header} onOpen={onOpen} />
      )}

      {openProject && (
        <ProjectDialog
          project={openProject}
          onClose={() => {
            // The window gives the focus back to the card. After a click the card should not
            // show a focus ring for that, so it is let go (after the keyboard it keeps it).
            if (!opened.byKeyboard) document.activeElement?.blur?.()
            setOpened(null)
          }}
        />
      )}
    </section>
  )
}
