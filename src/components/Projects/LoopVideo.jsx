import { useEffect, useRef } from 'react'

// A video that starts by itself, without sound, and runs in a loop.
export function LoopVideo({ src, poster, label, videoRef, ...rest }) {
  const own = useRef(null)
  const ref = videoRef ?? own

  useEffect(() => {
    const video = ref.current
    video.muted = true // needed for Safari to let it start by itself
    video.play().catch(() => {})
  }, [ref, src])

  return <video ref={ref} src={src} poster={poster} aria-label={label} autoPlay muted loop playsInline {...rest} />
}
