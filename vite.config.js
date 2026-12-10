import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { pageHTML } from './src/home/markup.js'

// The homepage (index.html) is plain HTML built by src/home/markup.js. This writes that HTML into the page at
// build time, so the whole page is there before its script runs: for the first paint on a slow phone, and for
// readers that do not run JavaScript (link previews, some crawlers). src/home/main.js then only adds behaviour.
const HOME_SLOT = '<!--home:prerender-->'
const prerenderHome = () => ({
  name: 'bonia-prerender-home',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => (html.includes(HOME_SLOT) ? html.replace(HOME_SLOT, () => pageHTML) : html),
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), prerenderHome()],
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
