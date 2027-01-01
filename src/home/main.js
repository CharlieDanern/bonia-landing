// bonia.vn/ : one page selling Bonia Pro (2026-12-10). Plain DOM, no framework.
import './base.css'
import './home.css'
import { pageHTML, T } from './markup.js'
import { CALL } from './copy.js'
import { PROGRAM, CALM, WRITE_START, WRITE_END } from './program.js'
import { runWhileVisible, reducedMotion } from './ui.js'

const $ = (s) => document.querySelector(s)
const C = T.card

// the build writes the page into index.html (see vite.config.js); render it here only if that did not happen
const app = $('#app')
if (!app.querySelector('#top')) app.innerHTML = pageHTML

// ---- top bar: one glass highlight that slides to the item under the pointer ------------------------------------
{
  const links = $('#nav-links'), pill = links.querySelector('.nav__pill')
  let pillOn = false
  const place = (a) => {
    const r = a.getBoundingClientRect(), b = links.getBoundingClientRect()
    const put = () => { pill.style.width = `${r.width}px`; pill.style.transform = `translateX(${r.left - b.left}px)` }
    if (!pillOn) { pill.style.transition = 'opacity .2s'; put(); void pill.offsetWidth; pill.style.transition = '' }
    put(); pill.style.opacity = 1; pillOn = true
  }
  links.querySelectorAll('a').forEach((a) => { a.addEventListener('pointerenter', () => place(a)); a.addEventListener('focus', () => place(a)) })
  const hide = () => { pill.style.opacity = 0; pillOn = false }
  links.addEventListener('pointerleave', hide); links.addEventListener('focusout', hide)
}

// ---- "Thử Bonia": its script comes when somebody gets near it ------------------------------------------------------
{
  const near = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { near.disconnect(); import('./tryout.js').catch((e) => console.warn(e)) } }, { rootMargin: '600px' })
  near.observe($('#thu'))
}

// ---- the dot field + the status card that follows it ------------------------------------------------------------
const heroEl = $('.hero'), canvas = $('#wall')
const capIn = $('.cap__in'), capDots = [...document.querySelectorAll('.cap__dots i')]
const callcard = $('#callcard'), ccStatus = $('#cc-status')
const ccLine = { greet: $('#cc-l1'), msg: $('#cc-l2'), ask: $('#cc-l3'), answer: $('#cc-l4') }
const ccSpan = Object.fromEntries(Object.entries(ccLine).map(([k, e]) => [k, e.querySelector('span')]))
const PAIR = { greet: ['greet', 'msg'], msg: ['greet', 'msg'], ask: ['ask', 'answer'], answer: ['ask', 'answer'] } // two lines that stand together
const CARD_STATE = { idle: 'idle', ring: 'ring', greet: 'live', msg: 'live', note: 'note', noted: 'note', done: 'done', ask: 'chat', answer: 'chat' }
const ccRows = [...callcard.querySelectorAll('.cc-row')]
const ROW_T = (WRITE_END - WRITE_START) / ccRows.length // each row of the note takes a third of the writing
callcard.style.setProperty('--row', `${ROW_T.toFixed(2)}s`)
const greetDur = PROGRAM.find((p) => p.key === 'greet').dur
callcard.style.setProperty('--ring', `${PROGRAM.find((p) => p.key === 'ring').dur - 0.1}s`) // the wait bar fills as the phone rings
let said = null, saidSpan = null, saidShown = -1, lastSec = -1
let rowsIn = -2
function setRows(n) { // n rows written, row n being written (n = 3: all written)
  if (n === rowsIn) return
  rowsIn = n
  ccRows.forEach((r, i) => { r.classList.toggle('is-in', i < n); r.classList.toggle('is-now', i === n) })
}
function onPhase(k, p) {
  capDots.forEach((d, i) => d.classList.toggle('on', i === k))
  if (capIn.textContent !== p.label) {
    capIn.classList.remove('in'); void capIn.offsetWidth
    capIn.textContent = p.label
    capIn.classList.add('in')
  }
  const st = CARD_STATE[p.key]
  callcard.dataset.state = st
  callcard.classList.toggle('is-noted', p.key === 'noted')
  if (p.key === 'note') setRows(-1); else if (p.key === 'noted') setRows(ccRows.length)
  said = C.said[p.key] || null; saidShown = -1; lastSec = -1
  if (said) {
    // a short live transcript: the first line stays while the second is typed under it (Bonia's greeting and the caller; a message and Bonia)
    const [one, two] = PAIR[p.key]
    saidSpan = ccSpan[p.key]; saidSpan.textContent = ''
    ccSpan[one].textContent = p.key === two ? C.said[one].text : ''
    ccLine[two].hidden = p.key !== two
    ccLine[one].classList.toggle('is-typing', p.key === one); ccLine[two].classList.toggle('is-typing', p.key === two)
    if (st === 'chat') ccStatus.textContent = C.chat.status
  } else ccStatus.textContent = p.key === 'noted' ? C.note.statusDone : C[st].status
}
// while Bonia is on the line: the call timer runs and the words are typed as they are said
function onFrame(k, tl, p) {
  if (p.key === 'note') setRows(Math.max(-1, Math.min(ccRows.length, Math.floor((tl - WRITE_START) / ROW_T))))
  if (!said) return
  const sec = Math.floor(p.key === 'greet' ? tl : greetDur + tl)
  if (CARD_STATE[p.key] === 'live' && sec !== lastSec) { lastSec = sec; ccStatus.textContent = `00:${String(sec).padStart(2, '0')}` }
  const n = Math.max(0, Math.min(said.text.length, Math.floor((tl - 0.7) * 36)))
  if (n !== saidShown) { saidShown = n; saidSpan.textContent = said.text.slice(0, n) }
}
function rectIn(el, base, pad = 0, extra = {}) {
  const r = el.getBoundingClientRect()
  return { x0: r.left - base.left - pad, y0: r.top - base.top - pad, x1: r.right - base.left + pad, y1: r.bottom - base.top + pad, ...extra }
}
const visible = (el) => el && el.getBoundingClientRect().width > 0
function quietRects() {
  const base = canvas.getBoundingClientRect()
  const narrow = base.width <= 760
  // glass boxes ask for little quiet: the dots stay visible, blurred, through them
  const rects = [rectIn($('#nav'), base, 0, { k: 0.35, f: 30 })]
  if (visible($('#caption'))) rects.push(rectIn($('#caption'), base, 2, { k: 0.3, f: 30 }))
  if (narrow) return rects
  const near = base.height < 600 ? 0.55 : 1 // a short screen: the dots sit right beside the copy, so the quiet fades sooner
  for (const s of ['.sub', '.store-badges', '.note', '.hero__try']) rects.push(rectIn($('#hero-copy ' + s), base, 14, { f: 84 * near }))
  rects.push(rectIn($('#hero-copy .chip'), base, 0, { k: 0.35, f: 30 }))
  document.querySelectorAll('.hl__in').forEach((e) => rects.push(rectIn(e, base, 10, { f: 92 * near })))
  if (visible($('#hero-aside'))) rects.push(rectIn($('#hero-aside'), base, 0, { k: 0.3, f: 40 }))
  return rects
}
function stageRect(W, H, narrow) {
  if (narrow) return { x0: 0.07, x1: 0.93, y0: 0.3, y1: 0.86 }
  // a short, wide screen (a phone on its side): the dots sit beside the copy, not above it
  if (H < 600) return { x0: 0.6, x1: 0.945, y0: (visible($('#caption')) ? 138 : 104) / H, y1: (H - 30) / H }
  // wide screens keep the dots to the right of the copy; between phone and laptop width they take the full row above it
  const wide = Math.min(1, Math.max(0, (W - 900) / 280))
  const x0 = 0.08 + 0.32 * wide, x1 = 0.93
  // the stage runs down until it meets the first line of copy under it
  let top = H
  for (const r of quietRects()) {
    if (r.k && r.k < 1) continue
    if (r.x1 > x0 * W && r.x0 < x1 * W && r.y0 > H * 0.25) top = Math.min(top, r.y0)
  }
  const y0 = (visible($('#caption')) ? 150 : 116) / H
  let y1 = (top - 44) / H
  if (y1 - y0 < 0.26) y1 = y0 + 0.26
  return { x0, x1, y0, y1 }
}
const q = new URLSearchParams(location.search)

// ---- the last section: the same dots, no words, answering the pointer; they run on under the footer -------------
const endEl = $('#end'), endCanvas = $('#end-wall'), finalH = $('#final-h')
function endQuiet() {
  const base = endCanvas.getBoundingClientRect()
  const rects = []
  const add = (sel, pad, extra) => document.querySelectorAll(sel).forEach((e) => { if (visible(e)) rects.push(rectIn(e, base, pad, extra)) })
  // the headline is quiet line by line (its box is much wider than its words), so the field stays alive beside it
  const range = document.createRange(); range.selectNodeContents(finalH)
  for (const r of range.getClientRects()) rects.push({ x0: r.left - base.left - 14, y0: r.top - base.top - 2, x1: r.right - base.left + 14, y1: r.bottom - base.top + 2, f: 60 })
  add('.final__lines', 6, { f: 50 }); add('.final .store-badges', 4, { k: 0.9, f: 40 }); add('.final .chip', 0, { k: 0.4, f: 30 }); add('.final__help', 0, { k: 0.45, f: 30 })
  add('.foot__grid', 0, { k: 0.3, f: 40 }) // glass: the dots show through it, blurred
  add('.foot__base small', 8, { k: 0.86, f: 40 })
  return rects
}
// the mint dot is the full stop of the last headline: just after its last letter, on the baseline
function finalStop() {
  const node = finalH.lastChild
  if (!node || node.nodeType !== 3 || !node.length) return null
  const range = document.createRange()
  range.setStart(node, node.length - 1); range.setEnd(node, node.length)
  const rs = range.getClientRects()
  if (!rs.length) return null
  const r = rs[rs.length - 1], base = endCanvas.getBoundingClientRect()
  const fs = parseFloat(getComputedStyle(finalH).fontSize)
  return { x: r.right - base.left + fs * 0.16, y: r.bottom - base.top - fs * 0.275 }
}
// both dot fields draw with three.js, which is loaded on its own after the page's text is up; if it cannot load
// or WebGL is not there, the sections fall back to printed CSS dots
const noWalls = (e) => { console.warn(e); heroEl.classList.add('no-webgl'); endEl.classList.add('no-webgl') }
import('./wall.js').then(({ createWall }) => {
  let wall = null, endWall = null
  try {
    wall = createWall({ canvas, host: heroEl, ground: 1, getQuietRects: quietRects, getStageRect: stageRect, onPhase, onFrame, startAt: parseInt(q.get('step')) || 0 })
  } catch (e) { console.warn(e) }
  if (!wall) heroEl.classList.add('no-webgl')
  try {
    endWall = createWall({
      canvas: endCanvas, host: endEl, program: CALM, flat: true, phoneFade: false, silkGain: 1.7, stillOnTouch: true,
      getQuietRects: endQuiet, getMintRest: finalStop, pointer: { v: 0.62, s: 0.5, z: 0, r: 150, wander: true },
    })
  } catch (e) { console.warn(e) }
  if (!endWall) endEl.classList.add('no-webgl')
  document.fonts?.ready.then(() => { wall && wall.refreshQuiet(); endWall && endWall.refreshQuiet() })
}).catch(noWalls)

// ---- the call loop on the phone (features section) ------------------------------------------------------------
const chat = $('#chat')
const screens = [...document.querySelectorAll('.scr')]
const timerEl = $('.b-timer')
const featNotif = $('.feat-notif')
const boniaBtn = $('.a-btn--bonia')
const RING = 2.0
let tt = RING + 0.35
const turns = CALL.turns.map((tn) => {
  const el = document.createElement('div')
  el.className = `bub bub--${tn.who}`
  el.innerHTML = `${tn.who === 'bonia' ? '<span class="bub__who">Bonia</span>' : ''}<p></p>`
  chat.appendChild(el)
  const speed = tn.who === 'bonia' ? 0.021 : 0.019
  const o = { el, p: el.querySelector('p'), text: tn.text, start: tt, speed, shown: -1 }
  tt += tn.text.length * speed + 0.55
  return o
})
const B_END = tt + 0.5
const TOTAL = B_END + 3.4
let scr = '', chatY = 0
function setScreen(s) {
  if (s === scr) return
  scr = s
  screens.forEach((el) => el.classList.toggle('is-on', el.dataset.s === s))
  featNotif.classList.toggle('is-pop', s === 'c')
  if (s === 'a') { turns.forEach((o) => { o.el.classList.remove('in'); o.p.textContent = ''; o.shown = -1 }); chatY = 0; chat.style.transform = 'translateY(0)' }
}
function callFrame(time) {
  const Lt = time % TOTAL
  setScreen(Lt < RING ? 'a' : Lt < B_END ? 'b' : 'c')
  boniaBtn.classList.toggle('is-tap', Lt > RING - 0.6 && Lt < RING + 0.3) // the choice: let Bonia take it
  if (scr !== 'b') return
  timerEl.textContent = `00:${String(Math.floor(Lt - RING)).padStart(2, '0')}`
  let changed = false
  for (const o of turns) {
    if (Lt < o.start) break
    const n = Math.min(o.text.length, Math.floor((Lt - o.start) / o.speed))
    if (!o.el.classList.contains('in')) { o.el.classList.add('in'); changed = true }
    if (n !== o.shown) { o.shown = n; o.p.textContent = o.text.slice(0, n); o.el.classList.toggle('typing', n < o.text.length); changed = true }
  }
  if (changed) {
    const vh = chat.parentElement.clientHeight
    const y = Math.min(0, vh - chat.scrollHeight - 4)
    if (y !== chatY) { chatY = y; chat.style.transform = `translateY(${y}px)` }
  }
}

// phone size on narrow screens + parallax on wide ones: the shared tilt turns a little towards the pointer,
// and the glass boxes slide by their depth
const fitPhone = () => {
  const root = document.documentElement.style
  root.setProperty('--phs', (Math.min(innerWidth * 0.7, 300) / 300).toFixed(4))
  root.setProperty('--stg', Math.min(1, (innerWidth - 32) / 1180).toFixed(4))
}
fitPhone(); window.addEventListener('resize', fitPhone)
const stageEl = $('#stage')
const slots = [...document.querySelectorAll('.slot')]
const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 }
stageEl.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return
  const r = stageEl.getBoundingClientRect()
  target.x = ((e.clientX - r.left) / r.width) * 2 - 1
  target.y = ((e.clientY - r.top) / r.height) * 2 - 1
}, { passive: true })
stageEl.addEventListener('pointerleave', () => { target.x = 0; target.y = 0 })
let lastX = 9, lastY = 9
function parallax(dt) {
  const k = Math.min(1, dt * 3)
  cur.x += (target.x - cur.x) * k; cur.y += (target.y - cur.y) * k
  if (Math.abs(cur.x - lastX) + Math.abs(cur.y - lastY) < 0.0004) return
  lastX = cur.x; lastY = cur.y
  if (innerWidth <= 980) return
  stageEl.style.setProperty('--px', cur.x.toFixed(3)); stageEl.style.setProperty('--py', cur.y.toFixed(3))
  for (const s of slots) {
    const d = Number(s.dataset.d) * 0.5
    s.style.translate = `${(cur.x * d).toFixed(2)}px ${(cur.y * d * 0.6).toFixed(2)}px`
  }
}

if (reducedMotion()) {
  callFrame(B_END - 0.05)
} else {
  let time = parseFloat(q.get('t')) || 0 // ?t= jumps into the phone's call loop, ?step= into the dot field's programme
  runWhileVisible(stageEl, (t, dt) => { time += dt; callFrame(time); parallax(dt) })
}
