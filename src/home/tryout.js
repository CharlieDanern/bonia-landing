// "Thử Bonia": the visitor writes as a customer, Bonia answers as the receptionist of a made-up shop of the trade they picked, by a
// button or in their own words, and the phone beside it shows what she tells the owner. The server (bonia-ai src/tryout) keeps
// nothing of who writes; the conversation is here and is sent whole each time.
import { TRY } from './copy.js'
import { T, factsOf } from './markup.js'
import SECTORS from './tryout-sectors.json'

const $ = (s) => document.querySelector(s)
const Y = T.trial
const API = import.meta.env.VITE_TRYOUT_API || TRY.api
const KEEP = 30 // messages sent: what the server takes
const WAIT_MS = 30000

/** Called once by main.js, when the page's HTML is there. */
export function startTryout() {
  const root = $('#try'), log = $('#try-log'), asks = $('#try-asks'), press = $('#try-press'), form = $('#try-form'), input = $('#try-input'), send = form.querySelector('button')
  const again = $('#try-again'), told = $('#try-told'), owner = $('#try-owner')
  const chips = [...document.querySelectorAll('.try__chip')]
  const count = (name, more = {}) => window.gtag?.('event', name, more)

  let sector = null // one of SECTORS
  let talk = [] // { from: 'guest' | 'bonia', text }
  let known = null // what the owner has been told
  let turn = 0 // a new one: an answer still on its way is no longer wanted
  let busy = false

  const node = (tag, text, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e }
  const down = () => { log.scrollTop = log.scrollHeight }
  const said = (text) => talk.some((m) => m.from === 'guest' && m.text === text)
  function say(from, text) {
    const li = node('li', text, from === 'guest' ? 'try__me' : 'try__her')
    log.append(li)
    down()
    return li
  }

  /** The owner's phone: empty, or with what Bonia has told them. Each new message comes in anew. */
  function showTold(text) {
    known = text
    told.hidden = !text
    owner.classList.toggle('is-told', !!text)
    told.querySelector('.n-body').textContent = text || ''
    if (!text) return
    $('#try-clock').textContent = new Date().toLocaleTimeString('vi-VN', { hour: 'numeric', minute: '2-digit' })
    told.style.animation = 'none'
    void told.offsetWidth
    told.style.animation = ''
  }
  /** What can be pressed next: the trade's questions not asked yet; once they want to book, what she will ask them for. */
  function showAsks() {
    const last = talk.filter((m) => m.from === 'guest').at(-1)?.text
    const next = last === sector.book ? [sector.me] : last === sector.me && /xác nhận giúp|đúng (không|chưa)/i.test(talk.at(-1).text) ? [Y.yes] : null
    press.textContent = next ? Y.answer : Y.press
    const left = next ?? [...sector.asks, sector.book].filter((q) => !said(q))
    press.parentElement.hidden = !left.length
    asks.replaceChildren(...left.map((q) => { const b = node('button', q); b.type = 'button'; b.addEventListener('click', () => ask(q)); return b }))
    $('#try-book').hidden = said(sector.book)
  }
  /** On a phone the owner's is below the chat: a line in the talk says that something came in, and goes there. */
  function seen() {
    log.querySelector('.try__seen')?.remove()
    const b = node('button', Y.seen, 'try__seen')
    b.type = 'button'
    b.addEventListener('click', () => owner.scrollIntoView({ block: 'center', behavior: 'smooth' }))
    log.append(b)
  }
  function be(s) {
    sector = s
    for (const id of ['#try-shop', '#try-told-shop', '#try-info-shop']) $(id).textContent = s.shop
    for (const c of chips) c.setAttribute('aria-pressed', String(c.dataset.id === s.id))
    $('#try-facts').innerHTML = factsOf(s) // our own text, from tryout-sectors.json
    showTold(null)
  }
  function start(s) {
    turn++
    busy = false
    send.disabled = false
    log.replaceChildren(node('li', Y.you(s.shop), 'try__you'))
    be(s)
    const line = Y.hello(s.shop)
    say('bonia', line)
    talk = [{ from: 'bonia', text: line }]
    again.hidden = true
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
    root.classList.add('is-busy')
    const dots = say('bonia', '')
    dots.classList.add('is-writing')
    dots.append(node('i'), node('i'), node('i'))
    down()
    try {
      const res = await fetch(API, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(WAIT_MS),
        body: JSON.stringify({ sector: sector.id, messages: talk.slice(-KEEP), told: known }),
      })
      if (mine !== turn) return
      if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status })
      const got = await res.json()
      if (mine !== turn) return
      dots.remove()
      const other = got.sector && got.sector !== sector.id && SECTORS.find((s) => s.id === got.sector)
      if (other) { be(other); log.append(node('li', Y.you(other.shop), 'try__you')) }
      say('bonia', got.reply)
      talk.push({ from: 'bonia', text: got.reply })
      if (got.told) { showTold(got.told); seen(); count('try_told', { sector: sector.id }) }
      if (first) count('try_chat', { sector: sector.id })
    } catch (e) {
      if (mine !== turn) return
      // not answered: what they wrote goes back to where they can send it again
      dots.remove()
      bubble.remove()
      talk.pop()
      say('bonia', e.status === 429 ? Y.tooMany : Y.failed).classList.add('is-note')
      if (!input.value) input.value = text
    } finally {
      if (mine === turn) { busy = false; send.disabled = false; root.classList.remove('is-busy'); showAsks(); down() }
    }
  }
  /** On a phone the chat is further down: what was pressed is brought into sight. */
  const toTalk = () => { const r = $('#try-talk').getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) $('#try-talk').scrollIntoView({ block: 'start', behavior: 'smooth' }) }

  for (const c of chips) c.addEventListener('click', () => { const s = SECTORS.find((x) => x.id === c.dataset.id); root.classList.remove('is-busy'); start(s); toTalk(); count('try_sector', { sector: s.id }) })
  $('#try-more').addEventListener('click', () => $('#try-sectors').classList.add('is-open'))
  $('#try-book').addEventListener('click', () => { ask(sector.book); toTalk() })
  again.addEventListener('click', () => { root.classList.remove('is-busy'); start(sector) })
  form.addEventListener('submit', (e) => { e.preventDefault(); if (busy) return; const text = input.value; input.value = ''; ask(text) })
  for (const a of document.querySelectorAll('#try-number, .try__orcall a')) a.addEventListener('click', () => count('try_call'))
  start(SECTORS.find((s) => s.id === Y.first))
}
