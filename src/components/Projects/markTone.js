// Marks a button lying on a picture or video as `data-tone="dark"` or `"light"`, whichever
// stands out against what is behind it. `button` is positioned in a box that starts where
// the picture does (offsetLeft/Top ignore the transforms of running animations).

// Where black and white contrast equally with what is behind them (0 to 1). Some room on
// both sides keeps a moving video from switching back and forth.
const MIDDLE = 0.46
const MARGIN = 0.04
const SIZE = 8
let context = null

export function markTone(media, button) {
  if (!media || !button) return
  const isVideo = media.tagName === 'VIDEO'
  const width = isVideo ? media.videoWidth : media.naturalWidth
  if (!width || !media.offsetWidth || (isVideo && media.readyState < 2)) return
  if (!context) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = SIZE
    context = canvas.getContext('2d', { willReadFrequently: true })
  }
  if (!context) return

  // The middle of the button, where its icon is, in the picture's own pixels.
  const scale = width / media.offsetWidth
  const side = button.offsetWidth * 0.6
  const x = button.offsetLeft + (button.offsetWidth - side) / 2
  const y = button.offsetTop + (button.offsetHeight - side) / 2
  context.drawImage(media, x * scale, y * scale, side * scale, side * scale, 0, 0, SIZE, SIZE)
  const { data } = context.getImageData(0, 0, SIZE, SIZE)
  let sum = 0
  for (let at = 0; at < data.length; at += 4) sum += 0.2126 * data[at] + 0.7152 * data[at + 1] + 0.0722 * data[at + 2]
  const brightness = sum / (SIZE * SIZE * 255)

  const before = button.dataset.tone
  const limit = before === 'dark' ? MIDDLE - MARGIN : before === 'light' ? MIDDLE + MARGIN : MIDDLE
  button.dataset.tone = brightness > limit ? 'dark' : 'light'
}
