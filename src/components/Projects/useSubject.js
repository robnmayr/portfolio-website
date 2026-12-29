import { useEffect, useState } from 'react'

// Where the object sits in a cut-out picture (transparent around it). The covers come with
// different amounts of empty space around their object; a folder card frames the object
// itself, so that it is shown as large as there is room for, however the picture was
// exported. Nothing in the picture is changed, only which part of it is in the frame.
const cache = new Map()
const SAMPLE = 480 // width of the small copy that is looked at, px
const CLEAR = 16 // alpha below this counts as empty

function measure(image) {
  const width = SAMPLE
  const height = Math.max(1, Math.round((SAMPLE * image.naturalHeight) / image.naturalWidth))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return null
  context.drawImage(image, 0, 0, width, height)
  const { data } = context.getImageData(0, 0, width, height)
  let left = width
  let top = height
  let right = -1
  let bottom = -1
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < CLEAR) continue
      if (x < left) left = x
      if (x > right) right = x
      if (y < top) top = y
      if (y > bottom) bottom = y
    }
  }
  if (right < 0) return null
  // A little air around the object.
  const pad = width * 0.015
  left = Math.max(0, left - pad)
  top = Math.max(0, top - pad)
  right = Math.min(width, right + 1 + pad)
  bottom = Math.min(height, bottom + 1 + pad)
  return { x: left / width, y: top / height, w: (right - left) / width, h: (bottom - top) / height, ratio: width / height }
}

const WHOLE = { x: 0, y: 0, w: 1, h: 1, ratio: 16 / 9 }

// Returns `{ src, x, y, w, h, ratio }` (the object's box as shares of the picture, and the
// picture's own width / height) once the picture has loaded, else null. A picture without
// transparent margins gives the whole picture.
export function useSubject(src) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!src) return undefined
    if (cache.has(src)) {
      setResult({ src, ...cache.get(src) })
      return undefined
    }
    let live = true
    const image = new Image()
    image.onload = () => {
      let box = null
      try {
        box = measure(image)
      } catch {
        box = null
      }
      box ??= { ...WHOLE, ratio: image.naturalWidth / image.naturalHeight || WHOLE.ratio }
      cache.set(src, box)
      if (live) setResult({ src, ...box })
    }
    image.src = src
    return () => {
      live = false
    }
  }, [src])

  return result?.src === src ? result : null
}
