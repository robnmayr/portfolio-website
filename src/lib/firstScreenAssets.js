// What the loading screen waits for: the fonts and the pictures of the first screens.
// Videos and 3D models are left out on purpose: they are big, are fetched when their
// place comes near and show their own loading sign there.
import { getProjects } from '../content/projects'
import humanHand from '../assets/images/hero/hand-human-clean.png'
import robotHand from '../assets/images/hero/hand-robot-clean.png'
import head from '../assets/images/about/head.webp'

const thoughts = Object.values(
  import.meta.glob('../assets/images/about/thoughts/*.webp', { eager: true, import: 'default' }),
)

const FONTS = [
  '700 1em "Barlow Condensed"',
  '400 1em "Work Sans"',
  '400 1em "Silkscreen"',
  '600 1em "Exo 2 Variable"',
]

function image(src, crossOrigin) {
  return new Promise((resolve) => {
    const picture = new Image()
    if (crossOrigin) picture.crossOrigin = crossOrigin
    picture.onload = resolve
    picture.onerror = resolve
    picture.src = src
  })
}

// The covers the project section starts with: the featured projects (without any,
// the first three, as in Projects.jsx) that have no video. Projects added later are
// picked up by themselves.
function covers() {
  const projects = getProjects('en')
  const featured = projects.filter((project) => project.featured)
  const light = document.documentElement.getAttribute('data-theme') === 'light'
  return (featured.length ? featured : projects.slice(0, 3))
    .filter((project) => !project.video)
    .map((project) => (light && project.coverLight) || project.cover)
    .filter(Boolean)
}

export function firstScreenAssets() {
  return [
    ...FONTS.map((font) => document.fonts.load(font)),
    // The hands are drawn on a canvas, which asks for them this way.
    image(humanHand, 'anonymous'),
    image(robotHand, 'anonymous'),
    ...[head, ...thoughts, ...covers()].map((src) => image(src)),
  ]
}
