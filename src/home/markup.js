// The homepage's HTML as one string. Pure (no DOM, no window): vite.config.js runs it at build time to write the
// page into index.html, and main.js uses it only if that did not happen.
import { NAV, HERO, BRAND, LINKS, CALL, CHAT, DAY_LOG, FEATURES, VOICES, PRICING, FAQ, FINAL, TRY } from './copy.js'
import SECTORS from './tryout-sectors.json'
import { storeBadges } from './ui.js'
import { PROGRAM } from './program.js'

// ---- wording -------------------------------------------------------------------------------------------
// Founder's words (2026-12-10): title, sub, features heading + lead, hotline lead + foot, prices heading,
// final heading. The rest is built from facts in copy.js; the founder edits copy himself.
export const T = {
  chip: 'Lễ tân AI cho điện thoại và tin nhắn',
  title: ['Không trả lời kịp,', 'đừng để mất khách.'],
  sub: 'Khách gọi hay nhắn tin lúc bạn đang bận, Bonia trả lời thay, <br>ngay trên số điện thoại, Zalo OA và WhatsApp bạn đang dùng.',
  // "Thử Bonia": what main.js says in it is here too (tryout.js)
  trial: {
    kicker: 'Thử ngay',
    h2: ['Bạn làm khách hàng,', 'Bonia làm lễ tân.'],
    lead: 'Hỏi giá, hỏi giờ hay đặt lịch như khách hàng của bạn.',
    orCall: 'Muốn nghe giọng Bonia, bạn gọi',
    steps: ['Chọn ngành của bạn', 'Hỏi như khách hàng', 'Xem chủ cơ sở nhận được gì'],
    first: 'beauty', // who she is before anybody has picked: the spa of the rest of the page
    more: 'Xem đủ 13 ngành',
    state: 'Cơ sở mẫu · Bonia làm lễ tân',
    you: (shop) => `Bạn là khách hàng đang nhắn cho ${shop}`,
    hello: (shop) => `Dạ, ${shop} xin chào. Em giúp gì cho mình ạ?`,
    press: 'Bấm một câu để hỏi, hoặc tự nhắn',
    answer: 'Bấm để trả lời, hoặc tự nhắn',
    yes: 'Đúng rồi em',
    input: 'Nhắn cho Bonia',
    send: 'Gửi',
    again: 'Bắt đầu lại',
    seen: 'Chủ cơ sở vừa nhận thông báo. Xem ↓',
    owner: { who: 'Điện thoại của chủ cơ sở', idle: 'Khi khách hàng đặt lịch hoặc cần gọi lại, Bonia báo ngay cho chủ cơ sở.', cta: 'Nhắn đặt lịch thử', time: 'vừa xong' },
    info: 'Xem bảng giá và thông tin Bonia dùng để trả lời cho',
    call: { title: 'Nghe thử giọng Bonia', text: 'Gọi số này, nói tên ngành rồi hỏi như khách hàng.', note: 'Tối đa 2 phút mỗi cuộc gọi. Cước gọi theo nhà mạng.' },
    failed: 'Bonia chưa trả lời được. Bạn gửi lại giúp nhé.',
    tooMany: 'Bạn đã nhắn thử khá nhiều rồi. Mời bạn gọi thử 024 6688 8448, hoặc tải ứng dụng Bonia để dùng thử miễn phí 7 ngày.',
    privacy: 'Nội dung nhắn và gọi thử được lưu 7 ngày để cải thiện Bonia, không kèm số điện thoại. Vui lòng không gửi thông tin riêng tư.',
  },
  feat: {
    kicker: 'Điện thoại',
    beats: ['Bắt máy', 'Trò chuyện', 'Báo cáo'],
    lead: 'Bonia bắt máy, trò chuyện với khách hàng bằng tiếng Việt tự nhiên theo đúng thông tin bạn đã cài đặt, rồi tổng hợp lại thông tin và báo cáo cho bạn.',
  },
  demo: {
    voice: '12 giọng Việt, nam và nữ, nói chuyện như người thật.',
    prices: 'Khách hỏi giá, Bonia trả lời theo đúng bảng giá của bạn.',
    today: 'Ghi một dòng, Bonia nói với khách ngay trong ngày.',
    summary: 'Ai gọi, cần gì, có cần gọi lại không.',
  },
  msg: {
    kicker: 'Tin nhắn',
    h2: 'Trả lời tin nhắn Zalo\u00a0OA\u00a0và\u00a0WhatsApp.',
    lead: 'Bạn chỉ cần dặn một lần: Bonia trả lời tin nhắn theo cùng bảng giá và thông tin như khi nghe điện thoại. Có trong gói Bonia Pro+.',
    inbox: 'Tin nhắn',
    points: [
      ['Tin nhắn về một nơi', 'Zalo OA và WhatsApp nằm chung trong ứng dụng Bonia.'],
      ['Bạn nhắn tiếp bất cứ lúc nào', 'Khi bạn tự trả lời, Bonia tạm ngừng nhắn với khách hàng đó.'],
      ['Trả lời bằng ngôn ngữ của khách hàng', 'Tiếng Việt, tiếng Anh, tiếng Trung và nhiều ngôn ngữ khác.'],
    ],
  },
  line: {
    kicker: 'Cách hoạt động',
    h2: 'Dùng ngay trên số hotline bạn đang có.',
    lead: 'Không đổi số hotline, không cần kết nối hệ thống tổng đài, không đầu tư thiết bị mới.',
    noneLabel: 'Không cần',
    none: ['Phí cài đặt', 'Đổi số hotline', 'Kết nối tổng đài', 'Đầu tư thiết bị mới', 'Thêm người trực máy'],
    footBold: 'Cài đặt 5–10 phút.',
    foot: 'Điện thoại bạn vẫn đổ chuông và bạn vẫn có thể chủ động bắt máy nghe bình thường.',
    nodes: [
      { t: 'Khách gọi', s: 'vào số của bạn' },
      { t: 'Số hotline của bạn', s: 'Giữ nguyên số đang dùng' },
      { t: 'Bonia bắt máy', s: 'khi bạn bận hoặc không kịp nghe máy' },
      { t: 'Bạn nhận tóm tắt', s: 'ngay sau cuộc gọi' },
    ],
    switchLabel: 'Chuyển hướng cuộc gọi',
  },
  pricing: ['Bắt đầu miễn phí.', 'Nâng cấp khi sẵn sàng.'],
  final: 'Biến Bonia thành lễ\u00a0tân chuyên\u00a0nghiệp ngay hôm\u00a0nay',
  // the founder's own number (2026-12-10), the same one the live support page lists as "Điện thoại / Zalo"
  help: { text: 'Cần hướng dẫn cài đặt hoặc hỗ trợ?', cta: 'Nhắn Zalo', number: '0909 291 268', href: 'https://zalo.me/0909291268' },
  // the status card in the hero: what the owner sees while the dots play the call
  card: {
    idle: { status: 'Đang trực', title: 'Bonia đang trực', text: 'Nghe thay khi bạn bận hoặc không kịp nghe máy.' },
    ring: { status: 'Cuộc gọi đến', title: `${CALL.caller.name} đang gọi`, text: `${CALL.caller.number} · Bạn chưa bắt máy`, next: 'Bonia bắt máy thay bạn' },
    live: { title: 'Bonia đang nghe máy' },
    note: { status: 'Đang tổng hợp', statusDone: 'Đã tổng hợp', title: 'Bonia tổng hợp cuộc gọi', rows: [['Ai gọi', CALL.caller.name], ['Cần gì', 'Đặt lịch gội đầu, 15:00 ngày mai'], ['Gọi lại', 'Cần xác nhận']] },
    done: { status: 'Vừa xong' },
    chat: { title: 'Minh Anh nhắn tin', status: 'Zalo OA' },
    said: {
      greet: { who: 'Bonia', text: CALL.turns[0].text }, msg: { who: CALL.caller.name, text: CALL.turns[1].text },
      ask: { who: 'Minh Anh', text: 'Bên mình mở cửa đến mấy giờ ạ?' }, answer: { who: 'Bonia', text: 'Dạ, bên em mở cửa đến 21:00 ạ.' },
    },
  },
  // the footer: everything the live site's footers carry today, minus the two products that are hidden for now
  foot: {
    company: 'Công ty TNHH Duy Nhiên Investment',
    address: '120 N2 Mega Village, Đường Võ Chí Công, phường Long Trường, TP.HCM',
    taxId: 'MST: 0319376631',
    cols: [
      { label: 'Bonia', links: [...NAV, { label: 'Về chúng tôi', href: '/about' }] },
      { label: 'Hỗ trợ', links: [
        { label: 'Bonia cho cá nhân', href: '/retail' },
        { label: 'Hỗ trợ', href: LINKS.support },
        { label: 'Số chính thức', href: '/so-chinh-thuc.html' },
        { label: 'Chính sách bảo mật', href: LINKS.privacy },
        { label: 'Điều khoản sử dụng', href: LINKS.terms },
      ] },
      { label: 'Tải ứng dụng', links: [
        { label: 'App Store', href: LINKS.appStore, ext: true },
        { label: 'Google Play', href: LINKS.playStore, ext: true },
      ] },
    ],
    copyright: '© 2025–2027 Bonia. Mọi quyền được bảo lưu.',
    founders: 'Nguyễn Duy & Bùi Hoàng Ngọc Dũng',
  },
}

const I = (d, extra = '') => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`
const ICONS = {
  voice: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>',
  prices: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0z"/><circle cx="8" cy="8" r="1.4"/>',
  today: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
  summary: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  live: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6.5" rx="1.6"/><rect x="17" y="14" width="4" height="6.5" rx="1.6"/>',
  handset: '<path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
  call: '<path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/><path d="M15 4.5h5v5M20 4.5l-5.5 5.5"/>',
  sim: '<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><rect x="9" y="11" width="6" height="6" rx="1"/>',
  pbx: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h2M11 9h2M15 9h2M7 13h2M11 13h2M15 13h2"/>',
  device: '<rect x="4" y="4" width="16" height="11" rx="1.6"/><path d="M9 20h6M12 15v5"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
}
const meter = (n = 5, cls = '') => `<span class="meter ${cls}" aria-hidden="true">${'<i></i>'.repeat(n)}</span>`
const mark = (s = 30) => `<img src="${BRAND.logo}" width="${s}" height="${s}" alt="">`
const chip = `<p class="chip g"><span class="dot"></span>${HERO.status}</p>`
const F = Object.fromEntries(FEATURES.map((f) => [f.key, f]))

// ---- top bar (05's floating glass pill) ------------------------------------------------------------------
const nav = `
<nav class="nav" id="nav" aria-label="Chính">
  <a class="brand" href="#top">${mark(30)}<span>Bonia</span></a>
  <div class="nav__links" id="nav-links"><span class="nav__pill" aria-hidden="true"></span>${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</div>
  <a class="nav__cta" href="#tai">Tải ứng dụng</a>
</nav>`

// ---- hero: the dot field plays one call; the glass card shows the owner's side of the same call -------------
const C = T.card
const notifInner = `
  <div class="n-top">${mark(22)}<span class="n-app">${CALL.summary.app}</span><span class="n-biz">${CALL.business}</span><span class="n-time">vừa xong</span></div>
  <p class="n-title">${CALL.summary.title}</p>
  <p class="n-body">${CALL.summary.body}</p>
  <div class="n-actions"><span class="n-btn n-btn--main">${CALL.summary.actions[0]}</span><span class="n-btn">${CALL.summary.actions[1]}</span></div>`
const callCard = `
  <div class="g-card c-notif callcard" id="callcard" data-state="idle">
    <div class="n-top">${mark(22)}<span class="n-app">${CALL.summary.app}</span><span class="n-biz">${CALL.business}</span>
      <span class="cc-status">${meter(4, 'meter--live')}<i class="cc-led"></i><span id="cc-status">${C.idle.status}</span></span>
    </div>
    <div class="cc-body">
      <div class="cc-view" data-v="idle"><p class="n-title">${C.idle.title}</p><p class="n-body">${C.idle.text}</p><div class="cc-standby">${'<i></i>'.repeat(30)}</div></div>
      <div class="cc-view" data-v="ring"><p class="n-title">${C.ring.title}</p><p class="n-body">${C.ring.text}</p><div class="cc-wait"><span class="cc-bar"><i></i></span><span>${C.ring.next}</span></div></div>
      <div class="cc-view" data-v="live"><p class="n-title">${C.live.title}</p>
        <p class="n-body cc-said" id="cc-l1"><b>${C.said.greet.who}</b><span></span></p>
        <p class="n-body cc-said cc-said--caller" id="cc-l2"><b>${C.said.msg.who}</b><span></span></p>
      </div>
      <div class="cc-view" data-v="chat"><p class="n-title">${C.chat.title}</p>
        <p class="n-body cc-said cc-said--caller" id="cc-l3"><b>${C.said.ask.who}</b><span></span></p>
        <p class="n-body cc-said" id="cc-l4"><b>${C.said.answer.who}</b><span></span></p>
      </div>
      <div class="cc-view" data-v="note"><p class="n-title">${C.note.title}</p>
        <div class="cc-rows">${C.note.rows.map(([k, v]) => `<p class="cc-row"><b>${k}</b><i></i><span>${v}</span></p>`).join('')}</div>
      </div>
      <div class="cc-view" data-v="done"><p class="n-title">${CALL.summary.title}</p><p class="n-body">${CALL.summary.body}</p><div class="n-actions"><span class="n-btn n-btn--main">${CALL.summary.actions[0]}</span><span class="n-btn">${CALL.summary.actions[1]}</span></div></div>
    </div>
  </div>`
const hero = `
<section class="hero" id="top">
  <div class="hero__wall"><canvas class="wall" id="wall" aria-hidden="true"></canvas></div>
  <div class="hero__caption g" id="caption" aria-hidden="true">
    <span class="cap__text"><span class="cap__in"></span></span><span class="cap__dots">${PROGRAM.map(() => '<i></i>').join('')}</span>
  </div>
  <div class="hero__copy" id="hero-copy">
    <p class="chip g"><span class="dot"></span>${T.chip}</p>
    <h1 class="headline">${T.title.map((l) => `<span class="hl"><span class="hl__in">${l}</span></span>`).join('')}</h1>
    <p class="sub">${T.sub}</p>
    ${storeBadges()}
    <p class="note"><span>${HERO.cta}</span><span class="sep">·</span><span>Không phí cài đặt</span></p>
    <a class="hero__try" href="#thu">Nhắn tin hoặc gọi thử Bonia<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></a>
  </div>
  <aside class="hero__aside" id="hero-aside" aria-hidden="true">${callCard}</aside>
</section>`

// ---- "Thử Bonia": the visitor plays the customer, Bonia the receptionist, and the owner's phone shows what the owner gets ----------
// tryout.js runs it. It opens as the spa's, with lines to press: nothing is empty, and one press gets an answer.
const Y = T.trial
const first = SECTORS.find((s) => s.id === Y.first)
const step = (n) => `<p class="try__step" data-n="${n}"><b>${n}</b>${Y.steps[n - 1]}</p>`
export const factsOf = (s) => s.info.split('\n## ').map((part) => { const [h, ...rows] = part.replace(/^## /, '').split('\n'); return `<div><h3>${h}</h3>${rows.map((r) => `<p>${r.replace(/^- /, '')}</p>`).join('')}</div>` }).join('')
const trial = `
<section class="sec" id="thu">
  <div class="glow glow--c"></div><div class="grain grain--b"></div>
  <header class="sec__head"><span class="kicker">${Y.kicker}</span><h2>${Y.h2.join('<br>')}</h2><p class="lead">${Y.lead}<span class="try__orcall"> ${Y.orCall} <a href="${TRY.phone.href}">${TRY.phone.text}</a>.</span></p></header>
  <div class="try" id="try">
    ${step(1)}
    <div class="try__sectors" id="try-sectors" role="group" aria-label="${Y.steps[0]}">${SECTORS.map((s) => `<button type="button" class="try__chip" data-id="${s.id}" aria-pressed="${s === first}">${s.chip}</button>`).join('')}<button type="button" class="try__more" id="try-more">${Y.more}</button></div>
    <div class="try__grid">
      <div class="try__col" id="try-talk">
        ${step(2)}
        <div class="g-card try__chat">
          <div class="try__head">${mark(30)}<p><b id="try-shop">${first.shop}</b><span>${Y.state}</span></p><button type="button" class="try__again" id="try-again" hidden>${Y.again}</button></div>
          <ul class="try__log" id="try-log" aria-live="polite"><li class="try__you">${Y.you(first.shop)}</li><li class="try__her">${Y.hello(first.shop)}</li></ul>
          <div class="try__asks"><p id="try-press">${Y.press}</p><div id="try-asks">${[...first.asks, first.book].map((q) => `<button type="button">${q}</button>`).join('')}</div></div>
          <form class="try__form" id="try-form" onsubmit="return false"><input id="try-input" type="text" maxlength="600" autocomplete="off" enterkeyhint="send" aria-label="${Y.input}" placeholder="${Y.input}"><button type="submit">${Y.send}</button></form>
        </div>
      </div>
      <div class="try__col">
        ${step(3)}
        <div class="try__owner" id="try-owner">
          <p class="try__who">${Y.owner.who}</p>
          <p class="try__clock" id="try-clock" aria-hidden="true">9:41</p>
          <div class="try__idle"><p>${Y.owner.idle}</p><button type="button" id="try-book">${Y.owner.cta}</button></div>
          <div class="try__note" id="try-told" aria-live="polite" hidden><div class="n-top">${mark(22)}<span class="n-app">Bonia</span><span class="n-biz" id="try-told-shop">${first.shop}</span><span class="n-time">${Y.owner.time}</span></div><p class="n-body"></p></div>
        </div>
        <div class="g-card try__call">
          <p class="try__title">${I(ICONS.handset)}${Y.call.title}</p>
          <a class="try__number" id="try-number" href="${TRY.phone.href}">${TRY.phone.text}</a>
          <p>${Y.call.text}</p>
          <p class="try__small">${Y.call.note}</p>
        </div>
      </div>
    </div>
    <details class="g-card try__info"><summary>${Y.info} <b id="try-info-shop">${first.shop}</b></summary><div class="try__facts" id="try-facts">${factsOf(first)}</div></details>
    <p class="fine try__privacy">${Y.privacy}</p>
  </div>
</section>`

// ---- features: 05's phone and glass boxes ------------------------------------------------------------------
const heroVoices = ['huyen', 'giang', 'ngoc', 'toan', 'lam', 'thu'].map((id) => VOICES.find((v) => v.id === id))
const priceRows = [['Gội đầu dưỡng sinh', '120.000đ'], ['Massage cổ vai gáy', '180.000đ'], ['Chăm sóc da mặt', '250.000đ']]
const demo = (key, slot, d, head, inner) => `
  <div class="slot s-${slot}" data-d="${d}"><div class="drift"><div class="g-card demo">
    <div class="g-head">${I(ICONS[key])}<span>${F[key].title}</span>${head}</div>
    ${inner}
    <p class="demo__line">${T.demo[key]}</p>
  </div></div></div>`
const demoVoice = demo('voice', 'voice', -26, meter(7, 'meter--live'),
  `<div class="voices">${heroVoices.map((v) => `<span class="vchip${v.id === 'huyen' ? ' is-on' : ''}">${v.name}</span>`).join('')}</div>`)
const demoPrices = demo('prices', 'prices', 40, `<em>${CALL.business}</em>`,
  `<ul class="prices">${priceRows.map(([a, b]) => `<li><span>${a}</span><i></i><b>${b}</b></li>`).join('')}</ul>`)
const demoToday = demo('today', 'today', 30, '',
  `<p class="today-line">Hôm nay giảm 10% cho khách đặt trước 10h</p>
   <div class="switch-row"><span class="switch is-on" aria-hidden="true"><i></i></span><span>Đến hết hôm nay</span></div>`)
const demoNotif = `
  <div class="slot s-notif" data-d="52"><div class="drift"><div class="g-card demo c-notif feat-notif">
    <div class="g-head">${I(ICONS.summary)}<span>${F.summary.title}</span></div>
    <div class="n-in">${notifInner}</div>
    <p class="demo__line">${T.demo.summary}</p>
  </div></div></div>`

const statusBar = `<div class="sbar"><span>${CALL.time}</span><span class="island"></span><span class="sicons"><svg viewBox="0 0 18 12" width="17" height="11"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity=".35"/></svg><svg viewBox="0 0 26 12" width="24" height="11"><rect x=".5" y=".5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="15" height="8" rx="2"/><rect x="23" y="4" width="2" height="4" rx="1" opacity=".45"/></svg></span></div>`
const others = [DAY_LOG.find((d) => d.who === 'Shipper'), DAY_LOG.find((d) => d.who === 'Số lạ')]
const phone = `
  <div class="phone-float" aria-hidden="true"><div class="phone" id="phone">
    <div class="phone__screen">
      ${statusBar}
      <section class="scr scr-a is-on" data-s="a">
        <p class="a-label">Cuộc gọi đến</p>
        <p class="a-name">${CALL.caller.name}</p>
        <p class="a-num">${CALL.caller.number}</p>
        <div class="ring"><i></i><i></i><i></i><span>L</span></div>
        <p class="a-hint">${mark(18)}<span>Bonia sẵn sàng bắt máy</span></p>
        <div class="a-btns">
          <span class="a-btn a-btn--self"><b>${I(ICONS.handset)}</b><span>Tự bắt máy</span></span>
          <span class="a-btn a-btn--bonia"><b>${mark(28)}</b><span>Để Bonia nghe</span></span>
        </div>
      </section>
      <section class="scr scr-b" data-s="b">
        <div class="b-head">
          ${mark(28)}
          <div class="b-who"><p>Bonia đang nghe máy</p><span>${CALL.caller.name} · ${CALL.caller.number}</span></div>
          <div class="b-live">${meter(5, 'meter--live')}<span class="b-timer">00:00</span></div>
        </div>
        <div class="chat"><div class="chat__in" id="chat"></div></div>
        <div class="b-foot"><span class="b-listen">${I(ICONS.live)}<span>Nghe trực tiếp</span></span><span class="b-take">Nhận máy</span></div>
      </section>
      <section class="scr scr-c" data-s="c">
        <p class="c-title">Cuộc gọi</p>
        <p class="c-day">Hôm nay</p>
        <div class="c-item c-item--new">
          <span class="av">L</span>
          <div><p><b>${CALL.caller.name}</b><time>${CALL.time}</time></p><span>${CALL.summary.body}</span><em class="tag">Cần gọi lại</em></div>
        </div>
        ${others.map((d, i) => `<div class="c-item"><span class="av av--soft">${d.who[0]}</span><div><p><b>${d.who}</b><time>${i ? 'Hôm qua' : d.time}</time></p><span>${d.note}</span><em class="tag tag--soft">${d.tag}</em></div></div>`).join('')}
      </section>
    </div>
  </div></div>`

// what a screen reader gets in place of the animated phone: the same call, once, as plain text
const srCall = `
  <div class="sr-only">
    <p>Ví dụ một cuộc gọi Bonia nghe thay bạn tại ${CALL.business}:</p>
    <ul>${CALL.turns.map((t) => `<li>${t.who === 'bonia' ? 'Bonia' : CALL.caller.name}: ${t.text}</li>`).join('')}</ul>
    <p>Sau cuộc gọi, bạn nhận thông báo: ${CALL.summary.title}. ${CALL.summary.body}</p>
  </div>`

const features = `
<section class="sec" id="tinh-nang">
  <div class="glow glow--a"></div><div class="glow glow--b"></div><div class="grain grain--a"></div>
  <header class="sec__head"><span class="kicker">${T.feat.kicker}</span><h2 class="h2--wide beats">${T.feat.beats.map((b, i, all) => `<span>${b}${i < all.length - 1 ? '<i aria-hidden="true">–</i>' : ''}</span>`).join(' ')}</h2><p class="lead">${T.feat.lead}</p></header>
  ${srCall}
  <div class="stage" id="stage">
    ${phone}
    ${demoVoice}${demoPrices}${demoToday}${demoNotif}
  </div>
</section>`

// ---- messages: one conversation and the list it stands in, as the app shows them -------------------------------
const M = T.msg
const via = (v) => `<em class="via via--${v === 'WhatsApp' ? 'wa' : 'zalo'}">${v}</em>`
const messages = `
<section class="sec" id="tin-nhan">
  <div class="glow glow--c"></div><div class="grain grain--b"></div>
  <header class="sec__head"><span class="kicker">${M.kicker}</span><h2>${M.h2}</h2><p class="lead lead--wide">${M.lead}</p></header>
  <div class="msg">
    <div class="g-card msg__talk">
      <div class="msg__head"><b>${CHAT.who}</b>${via(CHAT.via)}<span class="msg__state"><span class="dot"></span>${CHAT.state}</span></div>
      <p class="msg__day">${CHAT.day}</p>
      <ul class="talk">${CHAT.turns.map((t) => `<li class="talk__${t.who}"><span class="sr-only">${t.who === 'bonia' ? 'Bonia' : CHAT.who}: </span>${t.text}</li>`).join('')}</ul>
    </div>
    <div class="msg__side">
      <div class="g-card msg__list">
        <p class="msg__title">${M.inbox}</p>
        <ul>${CHAT.list.map((c) => `<li><p><b>${c.who}</b>${via(c.via)}<time>${c.time}</time></p><span>${c.tag ? `<em class="tag">${c.tag}</em>` : ''}${c.text}</span></li>`).join('')}</ul>
      </div>
      <ul class="msg__points">${M.points.map(([a, b]) => `<li>${I('<path d="M5 12.5l4.2 4L19 7"/>')}<p><b>${a}</b><span>${b}</span></p></li>`).join('')}</ul>
    </div>
  </div>
</section>`

// ---- the existing hotline: one switch, nothing else to buy ---------------------------------------------------
const L = T.line
const noneIcons = ['prices', 'sim', 'pbx', 'device', 'person']
const wire = (cls = '') => `<li class="wire ${cls}" aria-hidden="true"><i></i></li>`
const hotline = `
<section class="sec" id="cach-hoat-dong">
  <div class="glow glow--c"></div><div class="grain grain--b"></div>
  <header class="sec__head"><span class="kicker">${L.kicker}</span><h2>${L.h2}</h2><p class="lead lead--wide">${L.lead}</p></header>
  <div class="line">
    <div class="g-card line__flow">
      <ol class="flow">
        <li class="node"><span class="node__ico">${I(ICONS.call)}</span><b>${L.nodes[0].t}</b><small>${L.nodes[0].s}</small></li>
        ${wire()}
        <li class="node node--you">
          <span class="node__num">09•• ••• •••</span><b>${L.nodes[1].t}</b><small>${L.nodes[1].s}</small>
          <div class="switch-row"><span class="switch is-on" aria-hidden="true"><i></i></span><span>${L.switchLabel}</span></div>
        </li>
        ${wire()}
        <li class="node"><span class="node__ico node__ico--bonia">${mark(30)}</span><b>${L.nodes[2].t}</b><small>${L.nodes[2].s}</small></li>
        ${wire('wire--mint')}
        <li class="node"><span class="node__ico">${I(ICONS.summary)}</span><b>${L.nodes[3].t}</b><small>${L.nodes[3].s}</small></li>
      </ol>
      <p class="flow__foot"><span class="dot"></span><span><b>${L.footBold}</b> ${L.foot}</span></p>
    </div>
    <div class="line__none">
      <p class="none__title"><span class="none__x" aria-hidden="true"></span>${L.noneLabel}</p>
      <ul class="none">${L.none.map((x, i) => `<li class="none__item"><span class="none__ico">${I(ICONS[noneIcons[i]])}</span><s>${x}</s></li>`).join('')}</ul>
    </div>
  </div>
</section>`

// ---- prices, questions, final (05's glass boxes) -------------------------------------------------------------
const pricing = `
<section class="sec" id="bang-gia">
  <div class="glow glow--d"></div>
  <header class="sec__head"><span class="kicker">${PRICING.title}</span><h2 class="h2--wide">${T.pricing.join('<br>')}</h2></header>
  <div class="plans">
    ${PRICING.plans.map((p) => `
      <article class="g-card plan${p.featured ? ' plan--pro' : ''}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <h3>${p.name}</h3>
        ${p.who ? `<p class="who">${p.who}</p>` : ''}
        <p class="price"><b>${p.price}</b><span>${p.per}</span></p>
        <p class="mins">${p.minutes}</p>
        <ul>${p.points.map((x) => `<li>${I('<path d="M5 12.5l4.2 4L19 7"/>')}${x}</li>`).join('')}</ul>
        <a class="btn${p.featured ? ' btn--ink' : ''}" href="#tai">${p.cta}</a>
      </article>`).join('')}
  </div>
  <p class="fine">${PRICING.fine}</p>
</section>`

const faq = `
<section class="sec" id="cau-hoi">
  <div class="grain grain--c"></div>
  <header class="sec__head"><span class="kicker">Câu hỏi</span><h2>Câu hỏi thường gặp</h2></header>
  <div class="g-card faq">
    ${FAQ.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f.q}<span class="plus" aria-hidden="true"></span></summary><p>${f.a}</p></details>`).join('')}
  </div>
</section>`

// the last call to action and the footer share one dot field, so the field runs on under the footer
const FT = T.foot
const end = `
<div class="end" id="end">
  <div class="end__light" aria-hidden="true"></div>
  <canvas class="end__wall" id="end-wall" aria-hidden="true"></canvas>
  <section class="final" id="tai">
    ${chip}
    <h2 id="final-h">${T.final}</h2>
    <p class="final__lines">${FINAL.lines.join(' ')}</p>
    ${storeBadges()}
    <a class="final__help g" href="${T.help.href}" target="_blank" rel="noopener">
      <span class="final__help-q">${T.help.text}</span><b>${T.help.cta} <span>${T.help.number}</span></b>
    </a>
  </section>
  <footer class="foot">
    <div class="g-card foot__grid">
      <div class="foot__co">
        <a class="brand" href="#top">${mark(28)}<span>Bonia</span></a>
        <p class="foot__name">${FT.company}</p>
        <p>${FT.address}</p>
        <p class="foot__mst">${FT.taxId}</p>
      </div>
      ${FT.cols.map((c) => `
      <nav class="foot__col" aria-label="${c.label}">
        <p class="foot__label">${c.label}</p>
        ${c.links.map((l) => `<a href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ''}>${l.label}</a>`).join('')}
      </nav>`).join('')}
    </div>
    <div class="foot__base"><small>${FT.copyright}</small><small>Sáng lập bởi <a href="/about">${FT.founders}</a></small></div>
  </footer>
</div>`

export const pageHTML = nav + `<main>${hero}${trial}${features}${messages}${hotline}${pricing}${faq}</main>` + end
