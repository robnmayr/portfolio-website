import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLanguage } from '../../context/LanguageContext'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { getLenisInstance } from '../../lib/lenisInstance'
import { TwinPerimeter } from '../dotmatrix/TwinPerimeter'
import { ProjectContent } from './ProjectContent'
import { spinOnHover } from './spinOnHover'
import { ToggleGroupItem, ToggleGroupRoot } from '../smoothui/ToggleGroup'
import ditherIcon from '../../assets/icons/chess.svg'
import cleanIcon from '../../assets/icons/eye.svg'
import resetIcon from '../../assets/icons/refresh.svg'
import alertIcon from '../../assets/icons/square-alert.svg'
import layersIcon from '../../assets/icons/layers.svg'
import styles from './ProjectDialog.module.css'

// The 3D viewer brings three.js with it, so it is only fetched when a project with
// a model is opened.
const DitheredObject = lazy(() => import('../canvasui/DitheredObject'))

// How the model looks: a colored (not grayscale) Bayer dither with the viewer's
// studio lighting, set like the other dithers on the page (hero hands: cells of 2
// pixels and 3 levels; the circling pictures: single-pixel cells and 3 levels).
// Its size and position are in scene units; the camera sits a little over four units
// away.
const MODEL_LOOK = {
  method: 'bayer',
  gridSize: 2,
  pixelSizeRatio: 1,
  grayscale: false,
  levels: 3,
  environmentIntensity: 0.25,
  // The light along the edges: white, dimmed (at full strength the white parts lose all shading).
  highlight: '#8c8c8c',
  roughness: 0.15,
  scale: 3,
  // The model is scaled to fill this share of the container, whatever its shape (so on
  // a phone as well as on a large screen).
  fit: true,
  fitMargin: 0.85,
  floatIntensity: 1,
  rotationIntensity: 1,
  floatSpeed: 2,
  fov: 65,
  cameraDistance: 4.2,
  zoom: true,
  autoRotate: false,
}

// A computer with a cursor, as opposed to a phone or tablet.
const HAS_CURSOR = '(hover: hover) and (pointer: fine)'

// How the model is shown: 'auto' (dithered, clean while the cursor is over it; computers
// only), 'dither' or 'clean'. What the visitor picks is kept for the whole site.
const LOOK_STORAGE_KEY = 'portfolio-model-look'

function initialLook(hasCursor) {
  let stored = null
  try {
    stored = window.localStorage.getItem(LOOK_STORAGE_KEY)
  } catch {
    // Storage can be blocked; then nothing is kept.
  }
  if (stored === 'dither' || stored === 'clean' || (stored === 'auto' && hasCursor)) return stored
  return hasCursor ? 'auto' : 'clean'
}

// The viewer needs WebGL; without it the model cannot be shown at all.
function webglAvailable() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

// The window a project opens in: almost the whole screen, with the same border and
// corner radius as the project cards, split in two halves. Left: room for the 3D
// model (in a container of its own, on the page's dot pattern). Right: a solid,
// scrollable side for the text and pictures. The page behind is dimmed. It closes
// with the X button, a click on the dimmed background or Escape.
//
// Opening: a thin slab flies straight up from below the screen, in the middle, and
// once it has reached the window's height it widens to the window's width; then the
// real window takes its place and its content fades in. Closing plays the same in
// reverse.
//
// It is a native <dialog> opened with showModal(), so the browser keeps the focus
// inside, makes the page behind inert and puts the dialog in front of everything.
// `onClose` is called once it is gone; the parent then stops rendering it.
export function ProjectDialog({ project, onClose }) {
  const { t } = useLanguage()
  const reducedMotion = usePrefersReducedMotion()
  const dialogRef = useRef(null)
  const dimRef = useRef(null)
  const slabRef = useRef(null)
  const shellRef = useRef(null)
  const contentRef = useRef(null)
  const closeRef = useRef(null)
  const viewerRef = useRef(null)
  const resetIconRef = useRef(null)
  const timelineRef = useRef(null)
  // The model is mounted once the window has opened (so that loading it does not make
  // the opening stutter) and fades in when it has loaded.
  const [modelMounted, setModelMounted] = useState(false)
  const [modelLoaded, setModelLoaded] = useState(false)
  const [modelFailed, setModelFailed] = useState(false)
  // A computer starts with 'auto', a phone or tablet with 'clean' (see initialLook).
  const [hasCursor] = useState(() => window.matchMedia(HAS_CURSOR).matches)
  const [look, setLook] = useState(() => initialLook(hasCursor))
  const [pointedAt, setPointedAt] = useState(false)
  // Whether the model has parts to take apart, and whether it is taken apart.
  const [explodable, setExplodable] = useState(false)
  const [exploded, setExploded] = useState(false)
  const closingRef = useRef(false)

  // Starts the 3D viewer, or reports that it cannot run here.
  const showModel = () => {
    if (webglAvailable()) setModelMounted(true)
    else setModelFailed(true)
  }

  useEffect(() => {
    const dialog = dialogRef.current
    const dim = dimRef.current
    const slab = slabRef.current
    const shell = shellRef.current
    const parts = [contentRef.current, closeRef.current]
    if (!dialog || !dim || !slab || !shell) return undefined
    if (!dialog.open) dialog.showModal()
    // showModal() puts the focus on the first button (the X), which would then show its
    // focus ring right away. The window itself gets the focus instead; Tab still goes
    // to the X, with its ring.
    dialog.focus({ preventScroll: true })

    // The page behind must not scroll: Lenis stops, and the page's own scrollbar goes
    // (its width is made up for, so nothing shifts).
    const lenis = getLenisInstance()
    lenis?.stop()
    const page = document.documentElement
    const scrollbar = window.innerWidth - page.clientWidth
    page.style.overflow = 'hidden'
    if (scrollbar > 0) page.style.paddingRight = `${scrollbar}px`

    let timeline = null
    if (!reducedMotion) {
      const width = dialog.getBoundingClientRect().width
      const radius = parseFloat(getComputedStyle(slab).borderTopLeftRadius) || 24
      // Start: the real window is invisible, the page is not yet dimmed, the slab is a
      // thin bar below the screen with half the final corner radius.
      gsap.set(dim, { opacity: 0 })
      gsap.set(shell, { opacity: 0 })
      gsap.set(parts, { opacity: 0, y: 14 })
      gsap.set(slab, { display: 'block', width: 64, borderRadius: radius / 2, xPercent: -50, y: window.innerHeight })
      timeline = gsap
        .timeline({ onReverseComplete: () => finish(), onComplete: showModel })
        // The page gets dark (the same way, backwards, when closing).
        .to(dim, { opacity: 1, duration: 0.4, ease: 'power1.out' }, 0)
        // The slab flies up...
        .to(slab, { y: 0, duration: 0.3, ease: 'power3.out' }, 0)
        // ...and, nearly there, widens to the window's width while its corners round
        // off to the window's radius.
        .to(slab, { width, borderRadius: radius, duration: 0.45, ease: 'power3.inOut' }, 0.2)
        // The real window takes over, and its content comes in.
        .set(shell, { opacity: 1 }, 0.65)
        .set(slab, { display: 'none' }, 0.65)
        .to(parts, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: 0.06 }, 0.65)
      timelineRef.current = timeline
    }

    if (!timeline) showModel()

    return () => {
      timeline?.kill()
      timelineRef.current = null
      gsap.set([dim, slab, shell, ...parts], { clearProps: 'all' })
      lenis?.start()
      page.style.overflow = ''
      page.style.paddingRight = ''
    }
    // The animation is set up once, when the window appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  // Done: really close the dialog and tell the parent.
  const finish = () => {
    dialogRef.current?.close()
    onClose()
  }

  // Plays the opening backwards (a bit faster), or just closes with reduced motion.
  const requestClose = () => {
    if (closingRef.current) return
    closingRef.current = true
    const timeline = timelineRef.current
    if (!timeline) {
      finish()
      return
    }
    timeline.timeScale(1.5).reverse()
  }

  // Puts the 3D view back to where it started; the icon turns once, clockwise.
  const resetView = () => {
    viewerRef.current?.resetView()
    if (!reducedMotion) {
      gsap.fromTo(resetIconRef.current, { rotation: 0 }, { rotation: 360, duration: 0.5, ease: 'power2.inOut' })
    }
  }

  const pickLook = (next) => {
    setLook(next)
    try {
      window.localStorage.setItem(LOOK_STORAGE_KEY, next)
    } catch {
      // Storage can be blocked; the choice then holds until the window closes.
    }
  }

  // A click that lands on the dialog itself (not on something in it) and outside
  // its box is a click on the dimmed background.
  const handleClick = (event) => {
    if (event.target !== dialogRef.current) return
    const box = dialogRef.current.getBoundingClientRect()
    const outside =
      event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
    if (outside) requestClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="project-dialog-title"
      data-lenis-prevent
      tabIndex={-1}
      onClick={handleClick}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
    >
      {/* The dimming of the page behind (a click on it closes the window). */}
      <div ref={dimRef} className={styles.dim} onClick={requestClose} />

      {/* The thin bar that flies in (only while opening and closing). */}
      <div ref={slabRef} className={styles.slab} aria-hidden="true" />

      <div ref={shellRef} className={styles.shell}>
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label={t.projects.close}
          onClick={requestClose}
          onPointerEnter={spinOnHover}
        >
          <span className={styles.icon} aria-hidden="true" />
        </button>

        <div ref={contentRef} className={styles.layout}>
          {/* For 'auto': only the model itself counts, not the buttons on it. */}
          <div
            className={styles.model}
            onPointerMove={(event) =>
              setPointedAt(event.pointerType !== 'touch' && event.target.tagName === 'CANVAS')
            }
            onPointerLeave={() => setPointedAt(false)}
          >
            {/* Shown from the start until the model has loaded (or failed to). */}
            {project.model && !modelLoaded && !modelFailed && (
              <div className={styles.loader}>
                <TwinPerimeter size={48} dotSize={9.2} ariaLabel={t.projects.loading} />
              </div>
            )}
            {/* The model could not be loaded. */}
            {project.model && modelFailed && (
              <div className={styles.error} role="alert">
                <span className={styles.pixelIcon} style={{ '--icon': `url("${alertIcon}")` }} aria-hidden="true" />
                {t.projects.loadError}
              </div>
            )}
            {project.model && modelMounted && !modelFailed && (
              <Suspense fallback={null}>
                <DitheredObject
                  ref={viewerRef}
                  className={`${styles.modelCanvas} ${modelLoaded ? styles.modelLoaded : ''}`}
                  style={{ position: 'absolute', inset: 0 }}
                  src={project.model}
                  onLoad={() => setModelLoaded(true)}
                  onError={() => setModelFailed(true)}
                  dither={look === 'dither' || (look === 'auto' && !pointedAt)}
                  exploded={exploded}
                  explodeAuto={project.explodeAuto}
                  onExplodable={setExplodable}
                  {...MODEL_LOOK}
                  cameraElevation={project.modelView.elevation}
                  cameraAzimuth={project.modelView.azimuth}
                />
              </Suspense>
            )}
            {/* Back to the first view, at the bottom on the left. */}
            {project.model && modelLoaded && !modelFailed && (
              <button type="button" className={styles.reset} aria-label={t.projects.resetView} title={t.projects.resetView} onClick={resetView}>
                <span
                  ref={resetIconRef}
                  className={styles.pixelIcon}
                  style={{ '--icon': `url("${resetIcon}")` }}
                  aria-hidden="true"
                />
              </button>
            )}
            {/* Dither automatic, on or off, at the bottom in the middle. */}
            {project.model && modelLoaded && !modelFailed && (
              <ToggleGroupRoot
                className={styles.look}
                aria-label={t.projects.viewMode}
                value={[look]}
                onValueChange={(next) => next.length && pickLook(next[0])}
              >
                {hasCursor && (
                  <ToggleGroupItem value="auto" aria-label={t.projects.ditherAuto} title={t.projects.ditherAuto}>
                    <span className={styles.autoText}>{t.projects.auto}</span>
                  </ToggleGroupItem>
                )}
                <ToggleGroupItem value="dither" aria-label={t.projects.ditherOn} title={t.projects.ditherOn}>
                  <span className={styles.pixelIcon} style={{ '--icon': `url("${ditherIcon}")` }} aria-hidden="true" />
                </ToggleGroupItem>
                <ToggleGroupItem value="clean" aria-label={t.projects.ditherOff} title={t.projects.ditherOff}>
                  <span className={styles.pixelIcon} style={{ '--icon': `url("${cleanIcon}")` }} aria-hidden="true" />
                </ToggleGroupItem>
              </ToggleGroupRoot>
            )}
            {/* The model's parts apart or together, at the bottom on the right. */}
            {project.model && modelLoaded && !modelFailed && explodable && (
              <button
                type="button"
                className={styles.explode}
                aria-pressed={exploded}
                title={exploded ? t.projects.assemble : t.projects.explode}
                onClick={() => setExploded((value) => !value)}
              >
                <span className={styles.pixelIcon} style={{ '--icon': `url("${layersIcon}")` }} aria-hidden="true" />
                <span className={styles.explodeText}>{exploded ? t.projects.assemble : t.projects.explode}</span>
              </button>
            )}
          </div>
          <div className={styles.content}>
            <ProjectContent project={project} />
          </div>
        </div>
      </div>
    </dialog>
  )
}
