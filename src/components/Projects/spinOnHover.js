import gsap from 'gsap'

// A close button turns half way around, quickly, when the pointer comes onto it.
export function spinOnHover(event) {
  const button = event.currentTarget
  if (event.pointerType !== 'mouse' || gsap.isTweening(button)) return
  gsap.to(button, { rotation: '+=180', duration: 0.3, ease: 'power2.inOut' })
}
