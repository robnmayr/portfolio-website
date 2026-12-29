import { useRef } from 'react'
import ScrollReveal from '@/components/reactbits/ScrollReveal'
import chevronIcon from '../../assets/icons/chevron-down.svg'
import { ProjectFilter } from './ProjectFilter'
import filterStyles from './ProjectFilter.module.css'
import styles from './Projects.module.css'

const clamp01 = (value) => Math.min(1, Math.max(0, value))
const CHANGE_MS = 700

// The heading of the section, which is also its filter: it says what is shown, and the arrow
// behind it opens the choice. Its words rise into place one after another, lighting up in the
// accent color as they arrive (the reveal of the About texts), following the scroll; after a
// new choice the new words rise in the same way.
export function ProjectTitle({ title, value, onChange, standard, categories }) {
  const ref = useRef(null)
  const changedAt = useRef(0)
  const arrow = useRef(null)

  const progress = () => {
    const heading = ref.current
    if (!heading) return 0
    const scrolled = clamp01((window.innerHeight * 0.95 - heading.getBoundingClientRect().top) / (window.innerHeight * 0.4))
    const since = changedAt.current ? clamp01((performance.now() - changedAt.current) / CHANGE_MS) : 1
    return Math.min(scrolled, since)
  }

  return (
    <h2 ref={ref} className={styles.title}>
      <ProjectFilter
        value={value}
        onChange={(next) => {
          changedAt.current = performance.now()
          onChange(next)
        }}
        standard={standard}
        categories={categories}
        titleText={title}
        anchor={arrow}
        title={
          <ScrollReveal
            key={title}
            as="span"
            progress={progress}
            effect="rise"
            stagger={0.07}
            baseOpacity={0}
            baseRotation={0}
            enableBlur={false}
            highlightColor="var(--color-accent)"
            containerClassName={filterStyles.titleReveal}
            textClassName={filterStyles.titleText}
            suffix={<span ref={arrow} className={filterStyles.titleChevron} style={{ '--icon': `url("${chevronIcon}")` }} aria-hidden="true" />}
          >
            {title}
          </ScrollReveal>
        }
      />
    </h2>
  )
}
