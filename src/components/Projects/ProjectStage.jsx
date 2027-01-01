import { useCallback, useEffect, useLayoutEffect, useRef, useState, lazy, Suspense } from 'react'
import UserCursor from '@/components/originkit/ui/usercursor'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { getLenisInstance } from '../../lib/lenisInstance'
import { TwinPerimeter } from '../dotmatrix/TwinPerimeter'
import { STAGE_MEDIA, STAGE_SNAP } from './projectsConfig'
import { useSubject } from './useSubject'
import styles from './ProjectStage.module.css'

// The projects one at a time, driven by the scroll position: the section stays put (sticky)
// while you scroll through it. The framed window opens from below, growing a little; in it
// each project's looping video (else its picture) is drawn up over the one before like a
// curtain, and its title stands below. A label follows the pointer over the window and says
// that a click opens the details.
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
function stateAt(s, index, count, stepped) {
  const first = index === 0
  const last = index === count - 1
  let arrive = first ? ramp(s, -0.3, 0.05) : ramp(s, index, index + 0.22)
  let leave = last ? 0 : ramp(s, index + 0.8, index + 1)
  // The texts change together with the curtain.
  if (stepped) {
    arrive = curtain(s, index, true)
    leave = last ? 0 : curtain(s, index + 1, true)
  }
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

// How far the curtain over project `index` has risen at position `s`: 0 = not there yet,
// 1 = it covers the window. The first one opens the window itself.
// On a touch screen (`stepped`) it only knows these two: scrolling there runs ahead of the
// scripts, so a curtain tied to it would stutter. It starts when its place is passed and
// rises by itself (the transitions of .stepped in ProjectStage.module.css).
const curtain = (s, index, stepped) => {
  if (stepped) return s >= (index === 0 ? -0.3 : index) ? 1 : 0
  return index === 0 ? ramp(s, -0.45, 0.05) : ramp(s, index - 0.2, index + 0.2)
}

// `share` (0 to 1) of an element, from its lower edge up.
const reveal = (share) => (share >= 1 ? '' : `inset(${((1 - share) * 100).toFixed(2)}% 0 0 0 round 1.5rem)`)

// Moved down by `share` of its height. Screens and reels only ever move like this, which the
// browser can do without painting anything anew.
const down = (share) => `translate3d(0, ${(share * 100).toFixed(2)}%, 0)`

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

// A silent loop. It only plays while it is in the window and on screen. Its file is fetched
// when its project is the next one and the window is about a screen away, so that it is
// usually there by the time it is seen; until then the loading sign of the 3D model turns.
function Video({ project, theme, active, near }) {
  const { t } = useLanguage()
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const [close, setClose] = useState(false)
  const [ready, setReady] = useState(false)
  // The video cannot be loaded or may not start by itself (low power mode): the picture.
  const [failed, setFailed] = useState(false)
  // Phones get the smaller file, if the project has one.
  const [src] = useState(() => (window.matchMedia('(max-width: 700px)').matches && project.videoSmall) || project.video)

  useEffect(() => {
    if (failed) return undefined
    const video = ref.current
    const inView = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting))
    inView.observe(video)
    // The window, not the video: a screen that waits below it counts as out of sight.
    const nearby = new IntersectionObserver(([entry]) => setClose(entry.isIntersecting), { rootMargin: '150% 0px' })
    nearby.observe(video.closest('[data-model-surface]') ?? video)
    return () => {
      inView.disconnect()
      nearby.disconnect()
    }
  }, [failed])

  const fetching = near && (close || seen)

  useEffect(() => {
    const video = ref.current
    // Safari does not take `preload` alone as a reason to fetch.
    if (video && fetching && video.readyState === 0 && video.networkState !== video.NETWORK_LOADING) video.load()
  }, [fetching])

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (!active || !seen) {
      video.pause()
      return
    }
    video.muted = true // needed for Safari to let it start by itself
    video.play().catch((error) => {
      if (error.name === 'NotAllowedError') setFailed(true)
    })
  }, [active, seen])

  if (failed) return <Picture project={project} theme={theme} />

  return (
    <>
      <video
        ref={ref}
        className={styles.video}
        src={src}
        aria-label={project.coverAlt}
        muted
        loop
        playsInline
        preload={fetching ? 'auto' : 'none'}
        onLoadedData={() => setReady(true)}
        onPlaying={() => setReady(true)}
        onError={() => setFailed(true)}
      />
      {fetching && !ready && (
        <span className={styles.loader}>
          <TwinPerimeter size={48} dotSize={9.2} ariaLabel={t.projects.loading} />
        </span>
      )}
    </>
  )
}

// What the window shows of one project.
function Media({ project, theme, motion, active, near, still }) {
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
  if (STAGE_MEDIA === 'video' && project.video && !still) return <Video project={project} theme={theme} active={active} near={near} />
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
  const stepped = useMediaQuery('(hover: none) and (pointer: coarse)')
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const headRef = useRef(null)
  const windowRef = useRef(null)
  const screens = useRef([])
  const reels = useRef([])
  const captions = useRef([])
  const fills = useRef([])
  // What each project's model should do now (read by ModelStage).
  const motions = useRef(new Map())
  const [current, setCurrent] = useState(0)
  // The first and last project to be seen in the window; two while a curtain is on its way.
  const [first, setFirst] = useState(0)
  const [last, setLast] = useState(0)
  const count = projects.length
  // After the filter has changed, the first project's curtain rises by time.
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
    const rise = (index) => curtain(s, index, stepped) * (index === 0 ? ramp(fade.current, 0, 1) : 1)
    projects.forEach((project, index) => {
      const screen = screens.current[index]
      const caption = captions.current[index]
      if (!screen || !caption) return
      const state = stateAt(s, index, count, stepped)
      const presence = state.presence * (index === 0 ? fade.current : 1)
      const up = rise(index)
      const covered = index < count - 1 ? rise(index + 1) : 0
      const visible = up > 0 && covered < 1
      screen.style.visibility = visible ? '' : 'hidden'
      // The first one is opened by the window itself (below), except after a new filter and on
      // touch screens, where it rises like the others.
      const below = index === 0 && !stepped && fade.current >= 1 ? 0 : 1 - up
      screen.style.transform = down(below)
      // The picture moves against its curtain (it follows it only a little), and gives way a
      // little to the next one.
      const reel = reels.current[index]
      if (reel) reel.style.transform = down((index === 0 ? -1 : -0.82) * below - 0.1 * covered)
      caption.style.visibility = presence > 0 ? '' : 'hidden'
      caption.style.opacity = presence
      // Stepped: the old text goes before the new one comes. (Set here, together with what it
      // delays.)
      caption.style.transitionDelay = stepped && presence > 0 ? '0.25s' : ''
      caption.style.transform = `translate3d(0, ${(1 - state.arrive) * 24 - state.leave * 24}px, 0)`
      const motion = motionFor(project.slug).current
      motion.explode = index === 0 ? Math.max(state.explode, 1 - fade.current) : state.explode
      motion.turn = state.turn
      motion.shown = visible
      motion.wake?.()
      const fill = fills.current[index]
      if (fill) fill.style.transform = `scaleX(${Math.min(1, Math.max(0, s - index))})`
    })
    // The window opens from below and grows into place.
    const opened = curtain(s, 0, stepped)
    // On touch screens it only fades and grows, which costs no painting; clipping it would.
    if (windowRef.current) {
      const { style } = windowRef.current
      style.clipPath = stepped ? '' : reveal(opened)
      style.opacity = stepped && opened < 1 ? 0 : ''
      style.pointerEvents = opened > 0 ? '' : 'none'
      style.transform = opened >= 1 ? '' : `scale(${(0.9 + 0.1 * opened).toFixed(4)})`
    }
    const clamp = (index) => Math.max(0, Math.min(count - 1, Math.floor(index)))
    setCurrent(clamp(s))
    setFirst(clamp(s - 0.2))
    setLast(clamp(s + 0.2))
  }, [projects, count, position, stepped])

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
      // Not on touch screens: there the scroll this starts would pull against the finger, and
      // no curtain can be left halfway anyway.
      if (STAGE_SNAP && !stepped) idle = setTimeout(snap, SNAP_AFTER)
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
  }, [render, position, scrollToStep, reducedMotion, stepped, count, theme])

  // A changed filter: back to the first project of the new list, whose curtain rises.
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
      // Stepped: down for one frame, then up; the transition does the rest.
      fade.current = stepped ? Number(time > from) : Math.min(1, Math.max(0, (time - from) / 800))
      render()
      if (fade.current < 1) fadeFrame.current = requestAnimationFrame(tick)
    }
    cancelAnimationFrame(fadeFrame.current)
    tick(from)
  }, [filterKey, render, position, reducedMotion, stepped])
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
    <div ref={trackRef} className={stepped ? `${styles.track} ${styles.stepped}` : styles.track} style={{ '--count': count }}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.column}>
          <div ref={headRef}>{header}</div>
          <div ref={windowRef} className={styles.window} data-model-surface>
            <div className={styles.screens}>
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
                  <div
                    ref={(node) => {
                      reels.current[index] = node
                    }}
                    className={styles.reel}
                  >
                    <Media
                      project={entry}
                      theme={theme}
                      motion={motionFor(entry.slug)}
                      active={index >= first && index <= last}
                      near={Math.abs(index - current) <= 1}
                    />
                  </div>
                </div>
              ))}
            </div>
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
