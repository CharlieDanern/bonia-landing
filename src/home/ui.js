// Small helpers for the homepage. Plain DOM, no framework.
import { LINKS } from './copy.js'

const APPLE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>'
const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.3c-.4.3-.6.7-.6 1.3v17c0 .5.2 1 .6 1.3l9.6-9.9-9.6-9.7zM14.4 13.2l2.6 2.7-11.5 6.5 8.9-9.2zM14.4 11l-8.9-9.2 11.5 6.6-2.6 2.6zM18.5 9.7l3.1 1.8c.7.4.7 1.4 0 1.8l-3.1 1.8-2.9-3 2.9-2.4z"/></svg>'

/**
 * The two store buttons as an HTML string. Markup only: home.css styles
 * `.store-badges`, `.store-badge`, `.store-badge__small` ("Tải trên") and `.store-badge__name`.
 */
export function storeBadges() {
  const one = (href, icon, name) =>
    `<a class="store-badge" href="${href}" target="_blank" rel="noopener">${icon}<span class="store-badge__text"><span class="store-badge__small">Tải trên</span><span class="store-badge__name">${name}</span></span></a>`
  return `<div class="store-badges">${one(LINKS.appStore, APPLE, 'App Store')}${one(LINKS.playStore, PLAY, 'Google Play')}</div>`
}

/** Vietnam time (UTC+7) whatever the visitor's clock zone is. Returns { h, m, s, hourDecimal, hhmm, hhmmss }. */
export function vietnamTime(date = new Date()) {
  const t = new Date(date.getTime() + 7 * 3600_000)
  const h = t.getUTCHours(), m = t.getUTCMinutes(), s = t.getUTCSeconds()
  const p = (n) => String(n).padStart(2, '0')
  return { h, m, s, hourDecimal: h + m / 60 + s / 3600, hhmm: `${p(h)}:${p(m)}`, hhmmss: `${p(h)}:${p(m)}:${p(s)}` }
}

/** True when the visitor asked for less motion: render one good still frame and stop animating. */
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Run `frame(timeSeconds, deltaSeconds)` on every animation frame, but only while `el` is on screen and
 * the tab is visible. Returns a stop function. Use it for every WebGL loop so hidden canvases cost nothing.
 */
export function runWhileVisible(el, frame) {
  let raf = 0, last = 0, t = 0, onScreen = true, stopped = false
  const loop = (now) => {
    raf = 0
    if (stopped) return
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
    last = now
    t += dt
    frame(t, dt)
    if (onScreen && !document.hidden) raf = requestAnimationFrame(loop)
  }
  const kick = () => { if (!raf && !stopped && onScreen && !document.hidden) { last = 0; raf = requestAnimationFrame(loop) } }
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; kick() }, { rootMargin: '100px' })
  io.observe(el)
  document.addEventListener('visibilitychange', kick)
  kick()
  return () => { stopped = true; io.disconnect(); document.removeEventListener('visibilitychange', kick); if (raf) cancelAnimationFrame(raf) }
}
