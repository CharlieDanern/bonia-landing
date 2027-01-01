import { defineConfig, createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { pageHTML } from './src/home/markup.js'
import { facts } from './src/home/facts.js'

// The homepage (index.html) is plain HTML built by src/home/markup.js. This writes that HTML into the page at
// build time, so the whole page is there before its script runs: for the first paint on a slow phone, and for
// readers that do not run JavaScript (link previews, some crawlers). src/home/main.js then only adds behaviour.
const HOME_SLOT = '<!--home:prerender-->'
const prerenderHome = () => ({
  name: 'bonia-prerender-home',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => (html.includes(HOME_SLOT)
      ? html.replace(HOME_SLOT, () => pageHTML).replace('<!--home:facts-->', () => `<script type="application/ld+json">${JSON.stringify(facts).replace(/</g, '\\u003c')}</script>`)
      : html),
  },
})

// /retail (Bonia for private persons) is React: its first picture is written into retail.html too, so that it can be read
// without JavaScript (many AI crawlers run none). src/retail/main.jsx takes it over in the browser.
const RETAIL_SLOT = '<!--retail:prerender-->'
const prerenderRetail = () => ({
  name: 'bonia-prerender-retail',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: async (html) => {
      if (!html.includes(RETAIL_SLOT)) return html
      const vite = await createServer({ configFile: false, plugins: [react()], server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { disabled: true } })
      try {
        const { default: Retail } = await vite.ssrLoadModule('/src/retail/Retail.jsx')
        const { createElement } = await import('react'), { renderToString } = await import('react-dom/server')
        return html.replace(RETAIL_SLOT, () => renderToString(createElement(Retail)))
      } finally { await vite.close() }
    },
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), prerenderHome(), prerenderRetail()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      // Entries: the homepage (index, bonia.vn/; since 2026-12-10 one page selling
      // Bonia Pro, plain HTML + three.js, no React), the consumer
      // call-screening landing (retail, /retail), its install guide (huong-dan,
      // /huong-dan, linked from nowhere on the site), the partner-acquisition
      // deck (business) and the receptionist landing (reception). Separate
      // documents so each page ships only its own code: the landings never ship
      // GSAP or the deck engine, which only /business uses.
      input: {
        main: resolve(__dirname, 'index.html'),
        retail: resolve(__dirname, 'retail.html'),
        huongdan: resolve(__dirname, 'huong-dan.html'),
        business: resolve(__dirname, 'business.html'),
        reception: resolve(__dirname, 'reception.html'),
      },
    },
  },
})
