import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { getProjects } from '../../content/projects'
import { useLanguage } from '../../context/LanguageContext'
import externalIcon from '../../assets/icons/external-link.svg'
import { Lightbox } from './Lightbox'
import { LoopVideo } from './LoopVideo'
import styles from './ProjectContent.module.css'

// The radar chart brings the dither chart code (and d3) with it, so it is only fetched
// when a project that has a `radar` is opened.
const ProjectRadar = lazy(() => import('./ProjectRadar'))

// The picture in a tile comes a little closer under the pointer.
const zoom = (scale) => (event) => {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  gsap.to(event.currentTarget.firstElementChild, { scale, duration: 0.4, ease: 'power2.out' })
}

// The right half of a project's window: everything the project folder holds, in one
// column that scrolls: category and year, title, the short summary and the
// introduction, the tools, the pictures in a bento grid, the case study as numbered
// sections and, at the very end, the links. All of it comes from the project's
// Markdown files (see src/content/projects/README.md); parts that are missing are
// left out.
export function ProjectContent({ project }) {
  const { t, language } = useLanguage()
  // The average of every project's radar values, per field.
  const average = useMemo(() => {
    const withRadar = getProjects(language).filter((other) => other.radar)
    const result = {}
    Object.keys(t.projects.radar?.axes ?? {}).forEach((key) => {
      const sum = withRadar.reduce((total, other) => total + (Number(other.radar[key]) || 0), 0)
      result[key] = withRadar.length ? sum / withRadar.length : 0
    })
    return result
  }, [language, t])
  const category = t.projects.categories?.[project.category] ?? project.category
  const gallery = project.gallery.filter((picture) => picture.src)
  // The picture shown large, or null.
  const [shown, setShown] = useState(null)
  const tiles = useRef([])

  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <p className={styles.meta}>
          {category && <span className={styles.pill}>{category}</span>}
          {project.year && <span className={styles.pill}>{project.year}</span>}
        </p>
        <h2 id="project-dialog-title" className={styles.title}>
          {project.title}
        </h2>
        {project.summary && <p className={styles.summary}>{project.summary}</p>}
        {project.intro.map((paragraph) => (
          <p key={paragraph} className={styles.text}>
            {paragraph}
          </p>
        ))}
      </header>

      {/* Tools and radar chart: side by side when the column is wide enough, else stacked. */}
      {(project.tools.length > 0 || project.radar) && (
        <div className={styles.profile}>
      {project.tools.length > 0 && (
        <div className={styles.tools}>
          <h3 className={styles.label}>{t.projects.tools}</h3>
          <ul className={styles.chips}>
            {project.tools.map((tool) => {
              const content = (
                <>
                  {tool.icon && (
                    <span
                      className={`${styles.toolIcon} ${tool.mono ? styles.toolIconMono : ''}`}
                      style={{ '--icon': `url("${tool.icon}")` }}
                      aria-hidden="true"
                    />
                  )}
                  {tool.name}
                </>
              )
              return (
                <li key={tool.name}>
                  {tool.url ? (
                    <a className={`${styles.chip} ${styles.chipLink}`} href={tool.url} target="_blank" rel="noopener noreferrer">
                      {content}
                    </a>
                  ) : (
                    <span className={styles.chip}>{content}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {project.radar && (
        <Suspense fallback={null}>
          <ProjectRadar project={project} average={average} />
        </Suspense>
      )}
        </div>
      )}

      {gallery.length > 0 && (
        <section aria-label={t.projects.gallery} className={styles.galleryBox}>
          <ul className={styles.gallery}>
            {gallery.map((picture, index) => (
              <li key={picture.src} className={`${styles.tile} ${styles[picture.size] ?? styles.small}`}>
                <button
                  ref={(node) => {
                    tiles.current[index] = node
                  }}
                  type="button"
                  className={styles.zoom}
                  aria-label={t.projects.enlarge.replace('{title}', picture.alt)}
                  onClick={() => setShown(index)}
                  onPointerEnter={zoom(1.04)}
                  onPointerLeave={zoom(1)}
                >
                  {picture.video ? (
                    <LoopVideo src={picture.src} poster={picture.poster} />
                  ) : (
                    <img src={picture.src} alt="" loading="lazy" draggable={false} />
                  )}
                </button>
              </li>
            ))}
          </ul>
          {shown !== null && (
            <Lightbox items={gallery} index={shown} tiles={tiles} onIndex={setShown} onClose={() => setShown(null)} />
          )}
        </section>
      )}

      {project.sections.map((section, index) => (
        <section key={section.title} className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            {section.title}
          </h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      {project.links.length > 0 && (
        <ul className={styles.links}>
          {project.links.map((link) => (
            <li key={link.url}>
              <a className={styles.link} href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className={styles.icon} style={{ '--icon': `url("${externalIcon}")` }} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
