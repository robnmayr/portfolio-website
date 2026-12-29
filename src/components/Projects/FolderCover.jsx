import { lazy, Suspense, useState } from 'react'
import { FOLDER_COVER, FOLDER_MODEL } from './projectsConfig'
import { useSubject } from './useSubject'
import styles from './ProjectStack.module.css'

// three.js is only fetched when a card with a model comes to the front.
const ModelStage = lazy(() => import('./ModelStage'))

// What a folder card shows in its lower part: the project's 3D model in motion if it has
// one, else its picture. The picture stays until the model is ready; a card that has been
// in front once keeps its model.
export function FolderCover({ model, view, front, ...picture }) {
  const [used, setUsed] = useState(front)
  const [ready, setReady] = useState(false)
  if (front && !used) setUsed(true)
  if (!FOLDER_MODEL || !model) return <Picture {...picture} />
  return (
    <>
      {!ready && <Picture {...picture} />}
      {used && (
        <Suspense fallback={null}>
          <ModelStage src={model} view={view} active={front} label={picture.alt} onReady={() => setReady(true)} />
        </Suspense>
      )}
    </>
  )
}

// The picture in the lower part of a folder card. A cut-out picture (transparent around its
// object) is framed on the object, so that the object is never cut off, however much empty
// space the file has around it; the file itself is not changed. Any other picture fills its
// part as `card` in project.md says, and fades into the card at the bottom.
function Picture({ src, alt, style }) {
  const whole = FOLDER_COVER === 'whole'
  const box = useSubject(whole ? src : undefined)
  // Not measured yet: show nothing rather than the cropped picture for a moment.
  if (whole && !box) return null
  const cutOut = whole && (box.w < 0.999 || box.h < 0.999)

  if (cutOut) {
    return (
      <div className={styles.object}>
        <span className={styles.frame} style={{ '--ratio': (box.ratio * box.w) / box.h }}>
          <img
            src={src}
            alt={alt}
            draggable={false}
            style={{ width: `${100 / box.w}%`, left: `${(-100 * box.x) / box.w}%`, top: `${(-100 * box.y) / box.h}%` }}
          />
        </span>
      </div>
    )
  }
  return (
    <>
      <img className={styles.cover} src={src} alt={alt} draggable={false} style={style} />
      <span className={styles.fade} aria-hidden="true" />
    </>
  )
}
