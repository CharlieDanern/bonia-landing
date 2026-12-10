// Google Analytics 4 for bonia.vn's public pages (founder 2026-12-10, property "bonia.vn").
// One file, loaded by every public page with <script async src="/analytics.js"></script>.
// The logged-in tools (/reception/app, /admin, /app) do not load it: their sessions are work, not visits.
//
// What it counts: page views (GA's own), and three taps, each as its own event so they can be read and
// starred in GA without any extra setup:
//   app_store_click    a link to apps.apple.com
//   google_play_click  a link to play.google.com
//   zalo_click         a link to zalo.me (the founder's support number on the homepage)
// Each carries `link_location`: the id of the section the link sits in (the homepage: "top" = hero,
// "tai" = last section), or "footer" / "nav" / "page".
//
// Advertising features are off (no Google signals, no ad personalisation): this counts visits, it does not
// build ad audiences. It runs only on the real domains, so localhost and preview copies send nothing.
(function () {
  var ID = 'G-HW92ZMPL1E'
  var HOSTS = ['bonia.vn', 'www.bonia.vn', 'bonia.net', 'www.bonia.net']
  if (HOSTS.indexOf(location.hostname) === -1) return

  window.dataLayer = window.dataLayer || []
  function gtag() { window.dataLayer.push(arguments) } // GA reads the `arguments` object itself: keep this form
  window.gtag = gtag
  // Order matters (tested 2026-12-10): the tag sends the first page view as soon as it reads the 'js' command,
  // whether or not a 'config' follows. So "analytics only, no advertising use" is stated BEFORE 'js'; stated after
  // it, the first hit of every visit goes out without it.
  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  gtag('set', 'allow_google_signals', false)
  gtag('set', 'allow_ad_personalization_signals', false)
  gtag('js', new Date())
  gtag('config', ID)

  var s = document.createElement('script')
  s.async = true
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID
  document.head.appendChild(s)

  var TAPS = { 'apps.apple.com': 'app_store_click', 'play.google.com': 'google_play_click', 'zalo.me': 'zalo_click' }
  // capture phase: a page's own click handlers cannot hide the tap from this one
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null
    if (!a) return
    var host
    try { host = new URL(a.href, location.href).hostname } catch (err) { return }
    var name = TAPS[host]
    if (!name) return
    var sec = a.closest('section[id], footer, nav, header')
    gtag('event', name, { link_location: sec ? sec.id || sec.tagName.toLowerCase() : 'page' })
  }, true)
})()
