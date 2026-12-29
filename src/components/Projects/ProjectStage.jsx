import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, lazy, Suspense } from 'react'
import UserCursor from '@/components/originkit/ui/usercursor'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { getLenisInstance } from '../../lib/lenisInstance'
import { STAGE_MEDIA, STAGE_SNAP } from './projectsConfig'
import { useSubject } from './useSubject'
import styles from './ProjectStage.module.css'

// The projects one at a time, driven by the scroll position: the section stays put (sticky)
// while you scroll through it. In a framed window each project's looping video (else its
// picture) dissolves in through the same ordered dither as the rest of the page and gives way
// to the next one; its title stands below. A label follows the pointer over the window and
// says that a click opens the details.
//
// Positions are counted in "steps" (one step of scrolling per project): 0 is where the
// section reaches the top of the screen, project i has the steps from i to i + 1.
const ModelStage = lazy(() => import('./ModelStage'))

// Where a project rests (dashes below the window, snapping).
const restAt = (index) => (index === 0 ? 0.15 : index + 0.55)
const SNAP_AFTER = 220 // ms without scrolling

// 0 before `from`, 1 after `to`, smooth between.
const ramp = (value, from, to) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

// What project `index` of `count` looks like at position `s`. (`explode` and `turn` move the
// 3D model, with STAGE_MEDIA = 'model'.)
function stateAt(s, index, count) {
  const first = index === 0
  const last = index === count - 1
  const arrive = first ? ramp(s, -0.65, -0.15) : ramp(s, index, index + 0.22)
  const leave = last ? 0 : ramp(s, index + 0.8, index + 1)
  const together = first ? ramp(s, -0.6, 0.05) : ramp(s, index + 0.02, index + 0.45)
  const apart = last ? 0 : ramp(s, index + 0.7, index + 1)
  return {
    presence: arrive * (1 - leave),
    arrive,
    leave,
    explode: Math.max(1 - together, apart),
    turn: Math.max(-1, Math.min(1, (s - index - 0.5) * 1.3)),
  }
}

// Tiles of the 4x4 Bayer pattern with 1 to 15 of their 16 cells filled, used as masks: what
// is under the filled cells shows.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const CELL = 3 // css px
function ditherMasks() {
  const scale = Math.max(1, Math.round(window.devicePixelRatio || 1))
  const size = CELL * scale
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size * 4
  const context = canvas.getContext('2d')
  return Array.from({ length: 17 }, (_, level) => {
    if (!context || level === 0 || level === 16) return 'none'
    context.clearRect(0, 0, canvas.width, canvas.height)
    BAYER.forEach((threshold, at) => {
      if (threshold < level) context.fillRect((at % 4) * size, Math.floor(at / 4) * size, size, size)
    })
    return `url(${canvas.toDataURL('image/png')})`
  })
}

// Shows `share` (0 to 1) of an element's cells.
function dissolve(node, masks, share) {
  if (!node) return
  const level = Math.round(share * 16)
  if (node.dataset.level === String(level)) return
  node.dataset.level = String(level)
  node.style.visibility = level === 0 ? 'hidden' : ''
  node.style.webkitMaskImage = node.style.maskImage = masks[level]
}

// The picture of a project; a transparent one is framed around what it shows, so that the
// object is as large as there is room for.
function Picture({ project, theme }) {
  const src = (theme === 'light' && project.coverLight) || project.cover
  const box = useSubject(src)
  if (!src || !box) return null
  if (box.w >= 0.999 && box.h >= 0.999) return <img className={styles.picture} src={src} alt={project.coverAlt} />
  return (
    <span className={styles.frame} style={{ '--ratio': (box.ratio * box.w) / box.h }}>
      <img
        src={src}
        alt={project.coverAlt}
        style={{ width: `${100 / box.w}%`, left: `${(-100 * box.x) / box.w}%`, top: `${(-100 * box.y) / box.h}%` }}
      />
    </span>
  )
}

// A silent loop. It only plays while it is the shown project and on screen; its file is not
// fetched before.
function Video({ project, active }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!active || !seen) {
      video.pause()
      return
    }
    video.muted = true // needed for Safari to let it start by itself
    video.play().catch(() => {})
  }, [active, seen])

  return <video ref={ref} className={styles.video} src={project.video} aria-label={project.coverAlt} muted loop playsInline preload="none" />
}

// What the window shows of one project.
function Media({ project, theme, motion, active, still }) {
  const [ready, setReady] = useState(false)
  if (STAGE_MEDIA === 'model' && project.model && !still) {
    return (
      <>
        {!ready && <Picture project={project} theme={theme} />}
        <Suspense fallback={null}>
          <ModelStage
            src={project.model}
            view={project.modelView}
            label={project.coverAlt}
            className={styles.model}
            motionRef={motion}
            margin={1.02}
            active
            onReady={() => setReady(true)}
          />
        </Suspense>
      </>
    )
  }
  // Without motion the picture stands in for the video.
  if (STAGE_MEDIA === 'video' && project.video && !still) return <Video project={project} active={active} />
  return <Picture project={project} theme={theme} />
}

// The area over a project's window: a click opens the details, and a label follows the
// pointer (the same one as on the portrait in the About section, without its arrow).
function Hit({ project, onOpen }) {
  const { t } = useLanguage()
  return (
    <button
      type="button"
      className={styles.hit}
      data-soon={project.soon || undefined}
      aria-label={project.soon ? `${project.title}: ${t.projects.soon}` : t.projects.openLabel.replace('{title}', project.title)}
      aria-disabled={project.soon || undefined}
      onClick={(event) => {
        if (!project.soon) onOpen(project, event.detail === 0)
      }}
    >
      <UserCursor
        color="#f6f6f6"
        textColor="#161616"
        arrow={<span />}
        labelOffsetUseDefault={false}
        labelOffsetX={18}
        labelOffsetY={16}
        label={<span className={styles.cursorLabel}>{project.soon ? t.projects.soon : t.projects.details}</span>}
        classNames={{ label: styles.cursorPill }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', cursor: 'inherit' }}
      />
    </button>
  )
}

function Caption({ project }) {
  const { t } = useLanguage()
  const category = t.projects.categories?.[project.category] ?? project.category
  return (
    <>
      {/* The category stands on the title's line, at its foot. */}
      <div className={styles.titleRow}>
        <h3 className={styles.title}>
          {project.title}
          {/* Touch screens have no pointer label; an arrow says that there is more. */}
          {!project.soon && (
            <span className={styles.more} aria-hidden="true">
              ↗
            </span>
          )}
        </h3>
        <p className={styles.category}>{project.soon ? t.projects.soon : category}</p>
      </div>
      {project.summary && <p className={styles.summary}>{project.summary}</p>}
    </>
  )
}

export function ProjectStage({ projects, filterKey, header, onOpen }) {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const reducedMotion = usePrefersReducedMotion()
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const headRef = useRef(null)
  const windowRef = useRef(null)
  const screens = useRef([])
  const captions = useRef([])
  const fills = useRef([])
  // What each project's model should do now (read by ModelStage).
  const motions = useRef(new Map())
  const [current, setCurrent] = useState(0)
  const count = projects.length
  const masks = useMemo(() => ditherMasks(), [])
  // After the filter has changed, the first project dissolves in by time.
  const fade = useRef(1)
  const fadeFrame = useRef(0)

  // How tall the heading is, for the size of the window (ProjectStage.module.css).
  useLayoutEffect(() => {
    const head = headRef.current
    const stage = stageRef.current
    if (!head || !stage) return undefined
    const measure = () => stage.style.setProperty('--title-height', `${head.offsetHeight}px`)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(head)
    return () => observer.disconnect()
  }, [reducedMotion])

  const motionFor = (slug) => {
    if (!motions.current.has(slug)) motions.current.set(slug, { current: { explode: 0, turn: 0, shown: false } })
    return motions.current.get(slug)
  }

  const position = useCallback(() => {
    const track = trackRef.current
    const step = (track.offsetHeight - stageRef.current.offsetHeight) / count
    return { s: -track.getBoundingClientRect().top / step, step }
  }, [count])

  const render = useCallback(() => {
    if (!trackRef.current || !count) return
    const { s } = position()
    let shown = 0
    projects.forEach((project, index) => {
      const screen = screens.current[index]
      const caption = captions.current[index]
      if (!screen || !caption) return
      const state = stateAt(s, index, count)
      const presence = state.presence * (index === 0 ? fade.current : 1)
      shown = Math.max(shown, presence)
      dissolve(screen, masks, presence)
      caption.style.visibility = presence > 0 ? '' : 'hidden'
      caption.style.opacity = presence
      caption.style.transform = `translate3d(0, ${(1 - state.arrive) * 24 - state.leave * 24}px, 0)`
      screen.style.transform = `scale(${1.04 - 0.04 * state.arrive + 0.02 * state.leave})`
      const motion = motionFor(project.slug).current
      motion.explode = index === 0 ? Math.max(state.explode, 1 - fade.current) : state.explode
      motion.turn = state.turn
      motion.shown = presence > 0
      motion.wake?.()
      const fill = fills.current[index]
      if (fill) fill.style.transform = `scaleX(${Math.min(1, Math.max(0, s - index))})`
    })
    // The window itself comes and goes with the first project.
    if (windowRef.current) windowRef.current.style.opacity = s < 0 ? shown : 1
    setCurrent(Math.max(0, Math.min(count - 1, Math.floor(s))))
  }, [projects, count, masks, position])

  const scrollToStep = useCallback((target) => {
    const { step } = position()
    const top = trackRef.current.getBoundingClientRect().top + window.scrollY + target * step
    const lenis = getLenisInstance()
    if (lenis) lenis.scrollTo(top)
    else window.scrollTo(0, top)
  }, [position])

  useLayoutEffect(() => {
    if (reducedMotion) return undefined
    let frame = 0
    let idle = 0
    let lastY = window.scrollY
    let down = true
    const update = () => {
      frame = 0
      render()
    }
    // Stopping halfway between two projects would leave half of each: go on to the next one
    // (or back).
    const snap = () => {
      const { s } = position()
      const index = Math.floor(s + 0.3) - 1
      if (index < 0 || index >= count - 1 || s < index + 0.76 || s > index + 1.3) return
      scrollToStep(down ? restAt(index + 1) : index + 0.65)
    }
    const onScroll = () => {
      if (window.scrollY !== lastY) down = window.scrollY > lastY
      lastY = window.scrollY
      if (!frame) frame = requestAnimationFrame(update)
      clearTimeout(idle)
      if (STAGE_SNAP) idle = setTimeout(snap, SNAP_AFTER)
    }
    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
      clearTimeout(idle)
    }
  }, [render, position, scrollToStep, reducedMotion, count, theme])

  // A changed filter: back to the first project of the new list, which dissolves in.
  const shownFilter = useRef(filterKey)
  useEffect(() => {
    if (shownFilter.current === filterKey || reducedMotion) return
    shownFilter.current = filterKey
    const { s, step } = position()
    const top = trackRef.current.getBoundingClientRect().top + window.scrollY + restAt(0) * step
    if (s > 0) {
      const lenis = getLenisInstance()
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true })
      else window.scrollTo(0, top)
    }
    const from = performance.now()
    const tick = (time) => {
      fade.current = Math.min(1, Math.max(0, (time - from) / 800))
      render()
      if (fade.current < 1) fadeFrame.current = requestAnimationFrame(tick)
    }
    cancelAnimationFrame(fadeFrame.current)
    tick(from)
  }, [filterKey, render, position, reducedMotion])
  useEffect(() => () => cancelAnimationFrame(fadeFrame.current), [])

  // A picture on a plain background of its own keeps that background, in both modes.
  const fill = (project) => (project.card.background ? { background: project.card.background } : undefined)

  if (reducedMotion) {
    // Without motion: one project below the other, nothing pinned, pictures for videos.
    return (
      <div className={`${styles.stage} ${styles.still}`}>
        <div className={styles.column}>
          {header}
          {projects.map((project) => (
            <article key={project.slug} className={styles.item}>
              <div className={styles.window}>
                <div className={styles.screen} style={fill(project)}>
                  <Media project={project} theme={theme} still />
                </div>
                <Hit project={project} onOpen={onOpen} />
              </div>
              <div className={styles.caption}>
                <Caption project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    )
  }

  const project = projects[current]

  return (
    <div ref={trackRef} className={styles.track} style={{ '--count': count }}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.column}>
          <div ref={headRef}>{header}</div>
          <div ref={windowRef} className={styles.window} data-model-surface>
            {projects.map((entry, index) => (
              <div
                key={entry.slug}
                ref={(node) => {
                  screens.current[index] = node
                }}
                className={styles.screen}
                style={fill(entry)}
                aria-hidden={index !== current}
              >
                <Media project={entry} theme={theme} motion={motionFor(entry.slug)} active={index === current} />
              </div>
            ))}
            {project && <Hit project={project} onOpen={onOpen} />}
          </div>
          <div className={styles.below}>
            <div className={styles.captions}>
              {projects.map((entry, index) => (
                <div
                  key={entry.slug}
                  ref={(node) => {
                    captions.current[index] = node
                  }}
                  className={styles.caption}
                  aria-hidden={index !== current}
                >
                  <Caption project={entry} />
                </div>
              ))}
            </div>
            <div className={styles.dashes}>
              {projects.map((entry, index) => (
                <button
                  key={entry.slug}
                  type="button"
                  className={styles.dash}
                  aria-current={index === current ? 'true' : undefined}
                  aria-label={t.projects.showProject.replace('{title}', entry.title)}
                  onClick={() => scrollToStep(restAt(index))}
                >
                  <span className={styles.line}>
                    <span
                      ref={(node) => {
                        fills.current[index] = node
                      }}
                      className={styles.fill}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
