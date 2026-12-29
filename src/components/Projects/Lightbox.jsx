import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLanguage } from '../../context/LanguageContext'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { LoopVideo } from './LoopVideo'
import { markTone } from './markTone'
import { spinOnHover } from './spinOnHover'
import styles from './Lightbox.module.css'

// A gallery picture or video, large: it grows out of its tile over the darkened window
// and goes back into it on closing. Arrows (also the keys, or a swipe) go through the
// gallery; the X on the picture, a click beside it or Escape closes. It is a native <dialog> of
// its own on top of the project's window.
export function Lightbox({ items, index, tiles, onIndex, onClose }) {
  const { t } = useLanguage()
  const reducedMotion = usePrefersReducedMotion()
  const dialogRef = useRef(null)
  const dimRef = useRef(null)
  const chromeRef = useRef([])
  const closeRef = useRef(null)
  const mediaRef = useRef(null)
  const grownRef = useRef(false)
  const closingRef = useRef(false)
  const swipeRef = useRef({ x: null, swiped: false })
  const item = items[index]

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    dialog.focus({ preventScroll: true })
    if (reducedMotion) return undefined
    gsap.set(closeRef.current, { opacity: 0 }) // until the picture has its full size
    const tween = gsap.fromTo(
      [dimRef.current, ...chromeRef.current],
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power1.out' },
    )
    return () => tween.kill()
  }, [reducedMotion])

  // The X is black or white, whatever shows better on the picture under it; under a video
  // that keeps changing.
  useEffect(() => {
    const mark = () => markTone(mediaRef.current, closeRef.current)
    window.addEventListener('resize', mark)
    const timer = item.video ? window.setInterval(mark, 250) : 0
    return () => {
      window.removeEventListener('resize', mark)
      window.clearInterval(timer)
    }
  }, [item])

  // Where the large picture has to be to lie over its tile.
  const overTile = () => {
    const tile = tiles.current[index]?.getBoundingClientRect()
    const box = mediaRef.current?.getBoundingClientRect()
    if (!tile || !box?.width) return { opacity: 0 }
    return {
      x: tile.left + tile.width / 2 - (box.left + box.width / 2),
      y: tile.top + tile.height / 2 - (box.top + box.height / 2),
      scale: tile.width / box.width,
    }
  }

  // Once the picture's size is known: the first one grows from its tile and the X comes
  // when it has its full size; the next ones fade in, X and all.
  const reveal = () => {
    markTone(mediaRef.current, closeRef.current)
    if (reducedMotion || closingRef.current) return
    if (grownRef.current) {
      gsap.fromTo([mediaRef.current, closeRef.current], { opacity: 0 }, { opacity: 1, duration: 0.25, overwrite: true })
    } else {
      gsap.from(mediaRef.current, {
        ...overTile(),
        duration: 0.45,
        ease: 'power3.out',
        onComplete: () => gsap.to(closeRef.current, { opacity: 1, duration: 0.2 }),
      })
    }
    grownRef.current = true
  }

  const finish = () => {
    dialogRef.current?.close() // gives the focus back to the tile
    onClose()
  }

  const requestClose = () => {
    if (closingRef.current) return
    closingRef.current = true
    if (reducedMotion) {
      finish()
      return
    }
    const controls = [closeRef.current, ...chromeRef.current]
    gsap.killTweensOf([mediaRef.current, ...controls])
    gsap.set(mediaRef.current, { clearProps: 'transform,opacity' })
    gsap
      .timeline({ onComplete: finish })
      // First the X and the other controls go, so that nothing is left standing where the
      // picture was; only then it shrinks.
      .to(controls, { opacity: 0, duration: 0.15, ease: 'power1.out' })
      .to(mediaRef.current, { ...overTile(), duration: 0.3, ease: 'power3.inOut' })
      .to(dimRef.current, { opacity: 0, duration: 0.3, ease: 'power1.in' }, '<')
  }

  const step = (by) => {
    if (closingRef.current || items.length < 2) return
    if (!reducedMotion) gsap.set(closeRef.current, { opacity: 0 }) // back with the next picture
    onIndex((index + by + items.length) % items.length)
  }

  const handleKey = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  const handlePointerDown = (event) => {
    swipeRef.current = { x: event.clientX, swiped: false }
  }

  const handlePointerUp = (event) => {
    const { x } = swipeRef.current
    if (x === null || event.pointerType === 'mouse') return
    const moved = event.clientX - x
    if (Math.abs(moved) < 50) return
    swipeRef.current.swiped = true
    step(moved < 0 ? 1 : -1)
  }

  // Everything that is not the picture or a control closes.
  const handleClick = (event) => {
    if (swipeRef.current.swiped) {
      swipeRef.current.swiped = false
      return
    }
    if (event.target.closest('[data-keep]')) return
    requestClose()
  }

  const chrome = (at) => (node) => {
    chromeRef.current[at] = node
  }
  const media = { className: styles.media }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={item.alt}
      tabIndex={-1}
      onClick={handleClick}
      onKeyDown={handleKey}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      // Escape closes only this, not the project's window below (React lets the event
      // travel up the tree).
      onCancel={(event) => {
        event.preventDefault()
        event.stopPropagation()
        requestClose()
      }}
    >
      <div ref={dimRef} className={styles.dim} />

      {/* As large as the picture, so that the X sits in its corner. */}
      <div className={styles.frame} data-keep>
        {item.video ? (
          <LoopVideo key={item.src} {...media} videoRef={mediaRef} src={item.src} poster={item.poster} label={item.alt} onLoadedMetadata={reveal} />
        ) : (
          <img key={item.src} {...media} ref={mediaRef} src={item.src} alt={item.alt} draggable={false} onLoad={reveal} />
        )}
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label={t.projects.close}
          onClick={requestClose}
          onPointerEnter={spinOnHover}
        >
          <span className={`${styles.icon} ${styles.cross}`} aria-hidden="true" />
        </button>
      </div>

      <button ref={chrome(0)} type="button" className={`${styles.button} ${styles.previous}`} data-keep aria-label={t.projects.previous} onClick={() => step(-1)}>
        <span className={`${styles.icon} ${styles.left}`} aria-hidden="true" />
      </button>
      <p ref={chrome(1)} className={styles.count} data-keep aria-live="polite">
        {index + 1} / {items.length}
      </p>
      <button ref={chrome(2)} type="button" className={`${styles.button} ${styles.next}`} data-keep aria-label={t.projects.next} onClick={() => step(1)}>
        <span className={`${styles.icon} ${styles.right}`} aria-hidden="true" />
      </button>
    </dialog>
  )
}
