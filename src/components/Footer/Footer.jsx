import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { useLanguage } from '../../context/LanguageContext'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { site } from '../../content'
import arrowIcon from '../../assets/icons/arrow-big-down.svg'
import linkIcon from '../../assets/icons/external-link.svg'
import downloadIcon from '../../assets/icons/download.svg'
import copyIcon from '../../assets/icons/copy.svg'
import checkIcon from '../../assets/icons/check.svg'
import { FooterHeadline } from './FooterHeadline'
import styles from './Footer.module.css'

const clamp01 = (value) => Math.min(1, Math.max(0, value))
const smooth = (value) => value * value * (3 - 2 * value)
// Quoted: Vite inlines small SVGs as data URLs that contain quote characters.
const icon = (url) => ({ '--icon': `url("${url}")` })
const withoutProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

// "2026-12" as "Dez. 2026" or "Dec 2026"; empty if there is no usable date.
function monthAndYear(value, language) {
  const date = new Date(value ?? '')
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(language, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date)
}

// Follows how much of the footer has scrolled into view and hands that to the CSS
// as --p (0 to 1: the content settling into place), --edge (0 to 1: how round the
// lower edge of the page above is, square at both ends) and --end (1 once the
// footer fills the window; also set on <html> as data-page-end). `shown` starts the
// reveals and takes them back when the footer has nearly left again. With reduced
// motion the footer is simply there, and only the end of the page is followed.
//
// Each value is set on the one element that uses it, so that a scroll step does not make
// the browser restyle the whole footer. On a touch screen (`still`) the content does not
// move with the scroll: scrolling there runs ahead of the scripts, and it would stutter.
// `drawn` starts the drawing of the headline; on a touch screen only when the footer has
// nearly arrived, as drawing it while it scrolls in would slow the scrolling.
function useFooterReveal(ref, edgeRef, innerRef, disabled, still) {
  const [shown, setShown] = useState(false)
  const [arrived, setArrived] = useState(false)

  useEffect(() => {
    const footer = ref.current
    const edgeNode = edgeRef.current
    const inner = innerRef.current
    const page = document.documentElement
    if (disabled) edgeNode.style.removeProperty('--edge')
    if (disabled || still) inner.style.removeProperty('--p')

    const update = () => {
      const rect = footer.getBoundingClientRect()
      const progress = clamp01((window.innerHeight - rect.top) / Math.min(rect.height, window.innerHeight))
      const atEnd = progress > 0.99
      footer.style.setProperty('--end', atEnd ? '1' : '0')
      page.toggleAttribute('data-page-end', atEnd)
      if (disabled) return
      // Rounds off in the first 15% of the way, squares again over the last 35%.
      const edge = smooth(clamp01(progress / 0.15)) * smooth(clamp01((1 - progress) / 0.35))
      if (!still) inner.style.setProperty('--p', progress.toFixed(4))
      edgeNode.style.setProperty('--edge', edge.toFixed(4))
      setShown((current) => (progress > 0.45 ? true : progress < 0.2 ? false : current))
      setArrived((current) => (progress > 0.9 ? true : progress < 0.2 ? false : current))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      page.removeAttribute('data-page-end')
    }
  }, [ref, edgeRef, innerRef, disabled, still])

  return { shown: disabled || shown, drawn: disabled || (still ? arrived : shown) }
}

// The email address: a click copies it instead of opening a mail program. On the
// page it is written with "(at)", the copy has the real "@".
function CopyRow({ address, label, labels }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  // Without clipboard access the mail program opens after all.
  const openMail = () => window.location.assign(`mailto:${address}`)

  function handleClick() {
    if (!navigator.clipboard) return openMail()
    return navigator.clipboard.writeText(address).then(() => setCopied(true), openMail)
  }

  return (
    <button type="button" className={styles.row} title={labels.copy} onClick={handleClick}>
      <span className={styles.label}>{label}</span>
      <span className={styles.handle} aria-live="polite">
        {copied ? labels.copied : address.replace('@', '(at)')}
      </span>
      <span className={styles.icon} style={icon(copied ? checkIcon : copyIcon)} aria-hidden="true" />
    </button>
  )
}

export function Footer() {
  const { t, language } = useLanguage()
  const prefersReducedMotion = usePrefersReducedMotion()
  const touch = useMediaQuery('(hover: none) and (pointer: coarse)')
  const footerRef = useRef(null)
  const edgeRef = useRef(null)
  const innerRef = useRef(null)
  const { shown, drawn } = useFooterReveal(footerRef, edgeRef, innerRef, prefersReducedMotion, touch)

  // The addresses are in src/content/site.md; an empty one is listed but links nowhere yet.
  const { linkedin, github, email, cv, cvDate } = site.links
  const cvMonth = monthAndYear(cvDate, language)
  const links = [
    { id: 'email', address: email },
    { id: 'linkedin', href: linkedin, handle: linkedin && withoutProtocol(linkedin), external: true },
    { id: 'github', href: github, handle: github && withoutProtocol(github), external: true },
    // The CV is a file in public/, which is served under the site's base path.
    {
      id: 'cv',
      href: cv && `${import.meta.env.BASE_URL}${cv}`,
      handle: cv && (cvMonth ? `${t.footer.cvState} ${cvMonth}` : 'PDF'),
      download: true,
      symbol: downloadIcon,
    },
  ]

  // The click itself is an ordinary anchor jump (smooth through Lenis, see
  // useLenis.js). After a keyboard activation the focus goes to the top as well.
  function handleBackToTop(event) {
    if (event.detail === 0) document.querySelector('header a')?.focus({ preventScroll: true })
  }

  return (
    <footer ref={footerRef} className={cn(styles.footer, shown && styles.shown)}>
      {/* The lower edge of the page above, which lifts off the footer. */}
      <div ref={edgeRef} className={styles.edge} aria-hidden="true" />

      <div ref={innerRef} className={styles.inner}>
        <div className={styles.top}>
          <div>
            <FooterHeadline lines={t.footer.headline} shown={drawn} />
            <p className={styles.note}>{t.footer.note}</p>
          </div>

          <ul className={styles.links}>
            {links.map((link, index) => {
              const symbol = (
                <span className={styles.icon} style={icon(link.symbol ?? linkIcon)} aria-hidden="true" />
              )
              return (
                <li key={link.id} style={{ '--i': index }}>
                  {link.address ? (
                    <CopyRow address={link.address} label={t.footer[link.id]} labels={t.footer} />
                  ) : link.href ? (
                    <a
                      className={styles.row}
                      href={link.href}
                      {...(link.external && { target: '_blank', rel: 'noreferrer' })}
                      download={link.download}
                    >
                      <span className={styles.label}>{t.footer[link.id]}</span>
                      <span className={styles.handle}>{link.handle}</span>
                      {symbol}
                    </a>
                  ) : (
                    <span className={cn(styles.row, styles.pending)}>
                      <span className={styles.label}>{t.footer[link.id]}</span>
                      <span className={styles.handle}>{t.footer.soon}</span>
                      {symbol}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a href="#hero" className={styles.backToTop} onClick={handleBackToTop}>
            <span className={styles.upArrow} style={icon(arrowIcon)} aria-hidden="true" />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
