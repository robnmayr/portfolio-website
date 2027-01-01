import { useEffect, useState } from 'react'
import { hasRevealed, whenRevealed } from '../lib/preloader'

// False while the loading screen covers the page.
export function useRevealed() {
  const [revealed, setRevealed] = useState(hasRevealed)

  useEffect(() => {
    whenRevealed().then(() => setRevealed(true))
  }, [])

  return revealed
}
