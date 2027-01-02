// Drives the loading screen of index.html: waits for what the first screens need,
// counts up, and draws the screen up like a curtain.
const MIN_SHOWN = 1200 // ms since the page was opened: no flash on a fast connection
const MAX_WAIT = 8000 // ms: after this the page is shown, whatever is still missing
const REVEAL_AFTER = 350 // ms into leaving: when the page's own intro starts
const REMOVE_AFTER = 1400 // ms into leaving: the curtain is gone

let revealed = false
let resolveReveal
const reveal = new Promise((resolve) => {
  resolveReveal = resolve
})

// For animations that should not play unseen behind the loading screen.
export const whenRevealed = () => reveal
export const hasRevealed = () => revealed

function show() {
  revealed = true
  resolveReveal()
}

// `tasks` are promises; each one that settles moves the count along.
export function runPreloader(tasks) {
  const screen = document.getElementById('preloader')
  const app = document.getElementById('root')
  const label = document.getElementById('preloader-count')
  clearInterval(window.preloaderCreep)
  if (!screen || !label) {
    app.removeAttribute('inert')
    document.documentElement.classList.remove('is-preloading')
    show()
    return
  }

  let settled = 0
  let timedOut = false
  const count = () => {
    settled += 1
  }
  tasks.forEach((task) => task.then(count, count))
  window.setTimeout(() => {
    timedOut = true
  }, MAX_WAIT)

  const leave = () => {
    screen.classList.add('is-leaving')
    app.removeAttribute('inert')
    window.setTimeout(show, REVEAL_AFTER)
    window.setTimeout(() => {
      screen.remove()
      // Not any earlier: Safari drops the curtain's transition (the screen then just
      // disappears) if the page's scroll lock is lifted while it starts.
      document.documentElement.classList.remove('is-preloading')
    }, REMOVE_AFTER)
  }

  // The app's code being here is the first 40 percent, the tasks are the rest.
  let value = Number(label.textContent) || 0
  const tick = () => {
    const done = timedOut || settled === tasks.length
    const target = done ? 100 : 40 + (60 * settled) / tasks.length
    value = Math.min(target, value + Math.max(0.5, (target - value) * 0.12))
    label.textContent = Math.floor(value)
    if (value >= 100 && performance.now() >= MIN_SHOWN) leave()
    else requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
