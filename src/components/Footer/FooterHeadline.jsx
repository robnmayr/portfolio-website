import { useLayoutEffect, useRef, useState } from 'react'
import StrokeText from '@/components/reactbits/StrokeText'
import { STROKE_DRAWING } from '../Hero/StrokeName'
import styles from './Footer.module.css'

// The big heading of the footer, drawn like the name in the hero: an accent-colored
// outline is traced letter by letter, then filled from the left. The drawing is
// only there while `shown`, so it starts again every time the footer comes back.
export function FooterHeadline({ lines, shown }) {
  const ref = useRef(null)
  // Pixel font size of the heading (from the CSS); StrokeText wants px.
  const [size, setSize] = useState(null)

  useLayoutEffect(() => {
    const measure = () => setSize(Math.round(parseFloat(getComputedStyle(ref.current).fontSize)))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <h2 ref={ref} className={styles.headline} aria-label={lines.join(' ')}>
      {lines.map((line, index) => (
        <span key={index} className={styles.line} aria-hidden="true">
          {shown && size && (
            <StrokeText {...STROKE_DRAWING} text={line} fontSize={size} strokeColor="var(--color-accent)" />
          )}
        </span>
      ))}
    </h2>
  )
}
