// "Thử Bonia": the visitor writes, Bonia answers as the receptionist of a made-up shop of the trade they picked, by a button or in
// their own words. The server (bonia-ai src/tryout) keeps nothing of who writes; the conversation is here and is sent whole each time.
import { TRY } from './copy.js'
import { T } from './markup.js'
import SECTORS from './tryout-sectors.json'

const $ = (s) => document.querySelector(s)
const Y = T.trial
const API = import.meta.env.VITE_TRYOUT_API || TRY.api
const KEEP = 30 // messages sent: what the server takes
const WAIT_MS = 30000

/** Called once by main.js, when the page's HTML is there. */
export function startTryout() {
  const log = $('#try-log'), asks = $('#try-asks'), form = $('#try-form'), input = $('#try-input'), send = form.querySelector('button')
  const shop = $('#try-shop'), again = $('#try-again'), told = $('#try-told'), facts = $('#try-facts')
  const chips = [...document.querySelectorAll('.try__chip')]
  const count = (name, more = {}) => window.gtag?.('event', name, more)

  let sector = null // one of SECTORS
  let talk = [] // { from: 'guest' | 'bonia', text }
  let owner = null // what the owner has been told
  let turn = 0 // a new one: an answer still on its way is no longer wanted
  let busy = false

  const node = (tag, text, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e }
  const down = () => { log.scrollTop = log.scrollHeight }
  function say(from, text) {
    const li = node('li', text, from === 'guest' ? 'try__me' : 'try__her')
    log.append(li)
    down()
    return li
  }

  /** "## Giờ mở cửa", "- 9:00 đến 21:00" → what Bonia knows, as a list. */
  function showFacts(s) {
    facts.replaceChildren(...s.info.split('\n').map((l) => (l.startsWith('## ') ? node('h3', l.slice(3)) : node('p', l.replace(/^- /, '')))))
    facts.scrollTop = 0
  }
  function showTold(text) {
    owner = text
    told.hidden = !text
    told.querySelector('span').textContent = text || ''
  }
  /** What one may ask next: of the trade's questions those not asked yet. */
  function showAsks() {
    const left = sector ? sector.questions.filter((q) => !talk.some((m) => m.text === q)) : []
    asks.replaceChildren(...left.map((q) => { const b = node('button', q); b.type = 'button'; b.addEventListener('click', () => ask(q)); return b }))
  }
  function be(s) {
    sector = s
    shop.textContent = s ? s.shop : 'Bonia'
    input.placeholder = s ? Y.input : Y.example
    for (const c of chips) {
      c.setAttribute('aria-pressed', String(c.dataset.id === s?.id))
      // on a phone the trades are one long row: the one she is in now is brought into sight, without moving the page
      if (c.dataset.id === s?.id) c.parentElement.scrollTo({ left: c.offsetLeft - c.parentElement.offsetLeft - 24, behavior: 'smooth' })
    }
    if (s) showFacts(s)
    showTold(null)
  }

  function start(s) {
    turn++
    busy = false
    send.disabled = false
    talk = []
    log.replaceChildren()
    be(s)
    const line = s ? Y.opening(s.shop) : Y.hello
    say('bonia', line)
    if (s) talk.push({ from: 'bonia', text: line })
    else facts.replaceChildren(node('p', Y.info.empty))
    again.hidden = !s
    showAsks()
  }

  async function ask(text) {
    text = text.trim()
    if (!text || busy) return
    const mine = ++turn
    busy = true
    send.disabled = true
    const first = !talk.some((m) => m.from === 'guest')
    const bubble = say('guest', text)
    talk.push({ from: 'guest', text })
    again.hidden = false
    showAsks()
    const dots = say('bonia', '')
    dots.classList.add('is-writing')
    dots.append(node('i'), node('i'), node('i'))
    down()
    try {
      const res = await fetch(API, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(WAIT_MS),
        body: JSON.stringify({ sector: sector?.id ?? null, messages: talk.slice(-KEEP), told: owner }),
      })
      if (mine !== turn) return
      if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status })
      const got = await res.json()
      if (mine !== turn) return
      dots.remove()
      if (got.sector && got.sector !== sector?.id) be(SECTORS.find((s) => s.id === got.sector) ?? null)
      say('bonia', got.reply)
      talk.push({ from: 'bonia', text: got.reply })
      if (got.told) showTold(got.told)
      if (first) count('try_chat', { sector: sector?.id ?? 'none' })
    } catch (e) {
      if (mine !== turn) return
      // not answered: what they wrote goes back to where they can send it again
      dots.remove()
      bubble.remove()
      talk.pop()
      say('bonia', e.status === 429 ? Y.tooMany : Y.failed).classList.add('is-note')
      if (!input.value) input.value = text
    } finally {
      if (mine === turn) { busy = false; send.disabled = false; showAsks(); down() }
    }
  }

  for (const c of chips) c.addEventListener('click', () => { const s = SECTORS.find((x) => x.id === c.dataset.id); start(s); count('try_sector', { sector: s.id }) })
  again.addEventListener('click', () => start(null))
  form.addEventListener('submit', (e) => { e.preventDefault(); if (busy) return; const text = input.value; input.value = ''; ask(text) })
  $('#try-number').addEventListener('click', () => count('try_call'))
}
