import { useLayoutEffect, useRef, useState } from 'react'
import StrokeText from '@/components/reactbits/StrokeText'
import { useRevealed } from '../../hooks/useRevealed'
import styles from './Hero.module.css'

const toRgb = ([r, g, b]) =>
  `rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)})`

// How the outline is drawn and then filled. The footer's heading uses the same.
export const STROKE_DRAWING = {
  fontFamily: 'var(--font-name)',
  fontWeight: 700,
  letterSpacing: 0,
  strokeWidth: 2.5,
  drawDuration: 1.8,
  fillDelay: 0.1,
  stagger: 0.08,
  fillMode: 'wipe',
  wipeFrom: 'left',
}

// The name as outlined type that draws itself on: an accent-colored outline is
// traced letter by letter, then the text color wipes in from the left. Same
// block, size and line spacing as the classic name (the
// h1 carries .name, so --name-size, the position and the 0.782 line pitch are
// shared); each word is its own StrokeText so the two lines keep that pitch.
export function StrokeName({ name, accent }) {
  const ref = useRef(null)
  // It draws itself as soon as it is there, so not before the page can be seen.
  const revealed = useRevealed()
  // Pixel font size of the name block (from --name-size); StrokeText wants px.
  const [size, setSize] = useState(null)

  useLayoutEffect(() => {
    const measure = () => setSize(Math.round(parseFloat(getComputedStyle(ref.current).fontSize)))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <h1 ref={ref} className={styles.name} aria-label={name}>
      {size &&
        revealed &&
        name.split(' ').map((word) => (
          <span key={word} className={styles.strokeLine} aria-hidden="true">
            <StrokeText
              text={word}
              fontSize={size}
              strokeColor={toRgb(accent)}
              {...STROKE_DRAWING}
            />
          </span>
        ))}
    </h1>
  )
}
