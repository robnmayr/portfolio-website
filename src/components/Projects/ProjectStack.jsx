import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { DITHER_CELL, ditherTile } from './ditherTile'
import { FolderCover } from './FolderCover'
import { stepFor, TAB_H, TAB_H_SIDE, useCardStack } from './useCardStack'
import styles from './ProjectStack.module.css'

gsap.registerPlugin(ScrollTrigger)

// A cover picture with a plain background of its own (`card.background` in project.md: that
// color) would show as a rectangle on the card. When that background suits the theme it is
// blended in: in the light theme the picture is brightened until its background is white (a
// little more, to be safe) and multiplied onto the card; in the dark theme only what is
// lighter than the card is kept. When the background does not suit the theme (a light
// picture in the dark theme, or the other way round) the picture is shown exactly as it is,
// without any change of its colors.
function coverBlend(background, theme) {
  if (!background) return undefined
  const hex = background.trim().replace('#', '')
  const full = hex.length === 3 ? hex.replace(/./g, '$&$&') : hex
  if (!/^[0-9a-f]{6}$/i.test(full)) return undefined
  const rgb = [0, 2, 4].map((at) => parseInt(full.slice(at, at + 2), 16))
  const backgroundIsLight = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255 > 0.5
  const light = theme === 'light'
  if (backgroundIsLight !== light) return undefined
  if (!light) return { mixBlendMode: 'lighten' }
  const brightest = Math.max(...rgb)
  return { mixBlendMode: 'multiply', filter: `brightness(${((255 / Math.max(1, brightest)) * 1.03).toFixed(4)})` }
}

// How the cards come in and go out when the set of shown projects changes (seconds). Going
// out: the cards that drop out sink one after another, the last one first. Then the
// remaining tabs move to their new places and change their widths, with an easing. Last,
// the new cards slide in one after another.
const WIDTHS = { duration: 0.6, ease: 'power3.inOut' }
const CARD_IN_DELAY = 0.35
const CARD_IN_GAP = 0.12
const CARD_OUT_GAP = 0.1
const CARD_OUT_TIME = 0.25

// The entrance of the cards when the section scrolls into view, and their exit when you scroll
// back up past that point: it starts when the top of the section has reached this height of
// the screen; each card takes `duration` seconds, `ENTRANCE_GAP` apart (closer together when
// there are many cards: all of them together take `ENTRANCE_SPREAD` at most).
const ENTRANCE_START = 'top 65%'
const ENTRANCE = { duration: 0.9, ease: 'power3.out' }
const EXIT = { duration: 0.6, ease: 'power2.in' }
const ENTRANCE_GAP = 0.18
const ENTRANCE_SPREAD = 0.9

const sameList = (a, b) => a.length === b.length && a.every((value, index) => value === b[index])

// The projects as a pile of folders: each card is a rectangle (title, short description,
// picture) with a tab above it, the tabs of the cards side by side in one row along the top
// (on phones: at the right side, one below the other). The card in front has the page's
// background color and shows its rectangle; of the ones behind the tab shows, a little
// darker and a very little higher the further its tab is from the front tab. A click on a
// tab (or on the strip of a card behind) brings that project to the front; so does flinging
// or dragging the front card away. A click on the front card's rectangle opens the project
// (`onOpen(project, byKeyboard)`).
//
// `projects` holds all the projects; `visible` (a sorted list of indices into it) says which
// are in the stack. When `visible` changes, the cards that drop out sink away, the tabs
// close up and the new cards slide in, one at a time. The cards of the stack move in from
// below the screen, one after another, once the section has scrolled into view (the element
// `trackRef` points to), and out again when you scroll back up. The motion of
// the cards is in useCardStack.js, the look in ProjectStack.module.css.
export function ProjectStack({ projects, visible, trackRef, onOpen }) {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const reducedMotion = usePrefersReducedMotion()
  const rootRef = useRef(null)
  const slotRefs = useRef([])
  const stackRef = useRef(null)
  // The number the tab layout is made from (the count of shown projects), animated: it gives
  // the tab widths, the free room above the front card and the offset between cards.
  const countRef = useRef({ n: visible.length })
  const timelineRef = useRef(null)
  const [front, setFront] = useState(0)
  // On phones the tabs are at the right side of the rectangle (more room for them there than
  // along the top): a column of tabs, each as high as its share of the rectangle's height.
  const side = useMediaQuery('(max-width: 700px)')
  const sideRef = useRef(side)
  sideRef.current = side
  const visibleSet = new Set(visible)

  useCardStack({
    rootRef,
    slotRefs,
    total: projects.length,
    initialVisible: visible,
    vertical: side,
    reducedMotion,
    onFront: setFront,
    onOpen: (index, byKeyboard) => {
      const project = projects[index]
      if (project && !project.soon) onOpen(project, byKeyboard)
    },
    ref: stackRef,
  })

  // Hands the (possibly in-between) numbers to the CSS and to the cards.
  const applyCount = () => {
    const root = rootRef.current
    if (!root) return
    const { n } = countRef.current
    root.style.setProperty('--cols', String(n))
    root.style.setProperty('--tab-h', `${sideRef.current ? TAB_H_SIDE : TAB_H}px`)
    root.style.setProperty('--reserve', `${(n - 1) * stepFor(n)}px`)
    stackRef.current?.setN(n)
  }

  // Where a card's tab is in the row (0 = first) is the slot's --col, set here and not
  // through React so that it can change at the right moment of the transition above; the
  // CSS lets it glide.
  const setColumn = (index, column) => slotRefs.current[index]?.style.setProperty('--col', String(column))

  // (Also when the layout changes between the top and the side.)
  useLayoutEffect(() => {
    applyCount()
    visible.forEach((index, column) => setColumn(index, column))
  }, [side])

  // The dither gradient of the tabs behind the front one, as a tile for the CSS (a mask): one for
  // a row of tabs along the top, or one for a column of tabs at the side. Made once.
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    root.style.setProperty('--dither-cell', `${DITHER_CELL}px`)
    root.style.setProperty('--dither-tab', `url("${ditherTile(side ? TAB_H_SIDE : TAB_H, !side)}")`)
  }, [side])

  // The shown projects changed: out, then the tabs move, then in.
  useEffect(() => {
    const api = stackRef.current
    if (!api) return undefined
    const current = api.activeSet()
    if (sameList(current, visible)) return undefined
    timelineRef.current?.kill()
    const columnOf = (index) => visible.indexOf(index)
    if (reducedMotion) {
      for (let index = 0; index < projects.length; index++) api.setActive(index, visibleSet.has(index))
      visible.forEach((index) => setColumn(index, columnOf(index)))
      countRef.current.n = visible.length
      applyCount()
      return undefined
    }
    const leaving = current.filter((index) => !visibleSet.has(index)).sort((a, b) => b - a)
    const staying = visible.filter((index) => current.includes(index))
    const arriving = visible.filter((index) => !current.includes(index))
    const timeline = gsap.timeline()
    leaving.forEach((index, k) => timeline.call(() => api.setActive(index, false), null, k * CARD_OUT_GAP))
    const reflow = leaving.length ? (leaving.length - 1) * CARD_OUT_GAP + CARD_OUT_TIME : 0
    timeline.call(() => staying.forEach((index) => setColumn(index, columnOf(index))), null, reflow)
    timeline.to(countRef.current, { n: visible.length, ...WIDTHS, onUpdate: applyCount }, reflow)
    arriving.forEach((index, k) => {
      timeline.call(
        () => {
          setColumn(index, columnOf(index))
          api.setActive(index, true)
        },
        null,
        reflow + CARD_IN_DELAY + k * CARD_IN_GAP,
      )
    })
    timelineRef.current = timeline
    return undefined
  }, [visible.join(',')])

  useEffect(() => () => timelineRef.current?.kill(), [])

  // The entrance and exit: the cards wait below the screen. When the section has scrolled into
  // view the cards of the stack move in from below, one after another (the back one first);
  // when you scroll back up past that point they move out downwards again (the front one
  // first). Which cards these are is read at that moment, so it works with whatever the
  // filter has put in the stack (a card the filter adds later simply slides in, see above).
  useEffect(() => {
    const track = trackRef.current
    const api = stackRef.current
    if (!track || !api) return undefined
    const count = projects.length
    if (reducedMotion) {
      for (let index = 0; index < count; index++) api.setArrival(index, 1)
      return undefined
    }
    const arrivals = Array.from({ length: count }, () => ({ value: 0 }))
    let timeline = null
    const run = (entering) => {
      timeline?.kill()
      timeline = gsap.timeline()
      const inStack = api.activeSet()
      const gap = inStack.length > 1 ? Math.min(ENTRANCE_GAP, ENTRANCE_SPREAD / (inStack.length - 1)) : 0
      for (let index = 0; index < count; index++) {
        // Cards that are not in the stack are ready: whenever the filter brings them in they
        // slide in by themselves.
        if (!inStack.includes(index) && entering) {
          arrivals[index].value = 1
          api.setArrival(index, 1)
        }
      }
      inStack.forEach((index, rank) => {
        const delay = (entering ? inStack.length - 1 - rank : rank) * gap
        timeline.to(
          arrivals[index],
          { value: entering ? 1 : 0, ...(entering ? ENTRANCE : EXIT), onUpdate: () => api.setArrival(index, arrivals[index].value) },
          delay,
        )
      })
    }
    for (let index = 0; index < count; index++) api.setArrival(index, 0)
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: ENTRANCE_START,
      onEnter: () => run(true),
      onLeaveBack: () => run(false),
    })
    if (trigger.progress > 0 || trigger.isActive) run(true)
    return () => {
      timeline?.kill()
      trigger.kill()
    }
  }, [trackRef, reducedMotion, projects.length])

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      stackRef.current?.next()
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      stackRef.current?.prev()
    }
  }

  return (
    <div className={styles.area}>
      <div ref={rootRef} className={`${styles.stack} ${side ? styles.side : ''}`} onKeyDown={onKeyDown}>
        {projects.map((project, index) => {
          const isFront = index === front
          // The light picture, if the project has one, in the light theme; else the one picture.
          const ownLight = theme === 'light' && project.coverLight
          const cover = ownLight || project.cover
          const coverBackground = ownLight ? project.card.backgroundLight || project.card.background : project.card.background
          const category = t.projects.categories?.[project.category] ?? project.category
          const openable = isFront && !project.soon
          return (
            <div
              key={project.slug}
              ref={(node) => {
                slotRefs.current[index] = node
              }}
              className={styles.slot}
              data-stack-index={index}
              // Cards that are not in the stack (yet) can't be reached.
              inert={!visibleSet.has(index)}
            >
              <button
                type="button"
                className={styles.tab}
                data-part="tab"
                aria-current={isFront ? 'true' : undefined}
                aria-label={t.projects.showProject.replace('{title}', project.title)}
              />
              <div
                className={styles.body}
                data-part="body"
                role={openable ? 'button' : undefined}
                tabIndex={openable ? 0 : -1}
                aria-hidden={isFront ? undefined : true}
                aria-label={openable ? t.projects.openLabel.replace('{title}', project.title) : undefined}
                onKeyDown={(event) => {
                  if (openable && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault()
                    event.stopPropagation()
                    onOpen(project, true)
                  }
                }}
              >
                <div className={styles.copy}>
                  {(category || project.year) && (
                    <p className={styles.meta}>
                      {category && <span className={styles.pill}>{category}</span>}
                      {project.year && <span className={styles.pill}>{project.year}</span>}
                    </p>
                  )}
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.summary}>{project.summary}</p>
                </div>
                {cover && (
                  <FolderCover
                    model={project.model}
                    view={project.modelView}
                    front={isFront}
                    src={cover}
                    alt={project.coverAlt}
                    style={{ ...coverBlend(coverBackground, theme), objectFit: project.card.coverFit, objectPosition: project.card.coverPosition }}
                  />
                )}
                {project.soon && <span className={styles.badge}>{t.projects.soon}</span>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
