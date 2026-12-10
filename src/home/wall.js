// "Lễ tân AI": the dot field. A fine halftone screen: staggered rows of small dots whose SIZE carries the
// value (so shapes have soft edges, like print). In the hero it plays one call from start to finish:
// the time (Bonia is on duty) → a call comes in → Bonia picks up with a greeting → the caller's message →
// Bonia writes it up (the mint dot runs along lines of dots, then draws a tick) → reported.
// The one mint dot is the "online" light, the pen, and the full stop at the end of every phrase.
// The same field, with no words, sits behind the last section and only answers the pointer.
import * as THREE from 'three'
import { vietnamTime, runWhileVisible, reducedMotion } from './ui.js'
import { PROGRAM, WRITE_START, WRITE_END } from './program.js'

const WIPE = 0.95 // seconds for the left → right wipe to cross the wall
const ROWK = 0.866 // row pitch / column pitch (staggered rows)
const TAU = Math.PI * 2
const hex = (h) => new THREE.Vector3(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255)
// a telephone handset (Feather "phone", MIT), in a 24 × 24 box
const HANDSET = 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'

const VERT = /* glsl */`
attribute vec3 iPos;
attribute vec4 iData; // value, diameter (world), alpha, kind (0 dot, 1 navy-capable, 2 mint)
varying vec2 vUv; varying float vV; varying float vA; varying float vKind;
void main() {
  vUv = uv; vV = iData.x; vA = iData.z; vKind = iData.w;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  mv.xy += position.xy * iData.y;
  gl_Position = projectionMatrix * mv;
}`
const FRAG = /* glsl */`
precision highp float;
uniform vec3 cOff, cPale, cSky, cBlue, cNavy, cMint, cMintDeep;
uniform float uTime;
varying vec2 vUv; varying float vV; varying float vA; varying float vKind;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float d = length(p);
  float aa = fwidth(d) * 1.2;
  vec3 col; float a;
  if (vKind > 1.5) {
    float r = 0.36;
    float disc = 1.0 - smoothstep(r - aa, r + aa, d);
    float pulse = 0.75 + 0.25 * sin(uTime * 2.6);
    float halo = exp(-pow(max(d - r, 0.0) * 3.4, 2.0)) * 0.4 * pulse * (1.0 - smoothstep(0.9, 1.0, d));
    col = mix(cMint, cMintDeep, smoothstep(0.1, r, length(p - vec2(-0.09, 0.09))) * 0.45);
    col = mix(col, vec3(1.0), 0.35 * (1.0 - smoothstep(0.0, 0.18, length(p - vec2(-0.12, 0.12)))));
    a = disc + (1.0 - disc) * halo;
  } else {
    a = 1.0 - smoothstep(1.0 - aa, 1.0, d);
    float v = clamp(vV, 0.0, 1.0);
    col = mix(cOff, cPale, smoothstep(0.0, 0.2, v));
    col = mix(col, cSky, smoothstep(0.16, 0.46, v));
    col = mix(col, cBlue, smoothstep(0.4, 0.84, v)); // lit dots reach the full blue early, so shapes read solid
    col = mix(col, cNavy, step(0.5, vKind) * smoothstep(0.72, 0.98, v));
  }
  gl_FragColor = vec4(col, a * vA);
}`

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

/**
 * @param {object} o
 * @param {object[]} [o.program]   the steps to play (PROGRAM or CALM)
 * @param {boolean}  [o.flat]      a flat field (no bend, no tilt): screen pixels map straight onto dots
 * @param {object}   [o.pointer]   how strongly the dots answer the pointer: { v, s, z, r, wander }
 * @param {Function} [o.getMintRest] for a field with no words: where the mint dot sits, in canvas pixels
 * @param {Function} [o.onFrame]   (step index, seconds into the step, step) on every frame
 * @param {boolean}  [o.stillOnTouch] with no pointer to answer (touch screens) draw the field once and stop
 */
export function createWall({
  canvas, host, getQuietRects, getStageRect, getMintRest, onPhase, onFrame, startAt = 0,
  program = PROGRAM, flat = false, pointer = {}, phoneFade = true, silkGain = 1, ground = 0, stillOnTouch = false,
}) {
  // ground: 0 = the faintest unlit dots, 1 = clearly printed ones (bigger, more solid, quiet zones hold back less)
  const G_SIZE = 0.2 + 0.13 * ground, G_ALPHA = 0.78 + 0.22 * ground, Q_VAL = 0.92 - 0.1 * ground, Q_ALPHA = 0.8 - 0.14 * ground
  const PT = { v: 0.2, s: 0.3, z: 0.4, r: 170, wander: false, ...pointer }
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch (e) { host.classList.add('no-webgl'); return null }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  const DIST = 10
  camera.position.set(0, 0, DIST)
  const group = new THREE.Group()
  scene.add(group)

  const material = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthTest: false, depthWrite: false,
    uniforms: {
      cOff: { value: hex(ground > 0.5 ? '#7F90AA' : '#A7B3C3') }, cPale: { value: hex('#B5D2E6') }, cSky: { value: hex('#4E9BD3') },
      cBlue: { value: hex('#184A9C') }, cNavy: { value: hex('#14105A') }, cMint: { value: hex('#65FF90') },
      cMintDeep: { value: hex('#17B85A') }, uTime: { value: 0 },
    },
  })

  // ---- grid state -------------------------------------------------------------------------------
  let W = 1, H = 1, phone = false, dense = false, cols = 0, rows = 0, N = 0, cellW = 1, cellPx = 1
  let mesh = null, iPos, iData
  let gx, gy, bx, by, bz, sx, sy, quiet, kind, val, vel, delay, tgtA, tgtB, zA, zB, phA, phB
  let stage = { c0: 0, r0: 0, c1: 1, r1: 1 } // pattern stage in grid coordinates
  let cache = {}
  let mintRest = null
  const mint = { c: 0, r: 0, vc: 0, vr: 0, init: false }

  // grid coordinate (column may be fractional, rows are staggered) → local wall position (bent unless flat)
  const R_BEND = () => (phone ? 9 : 12)
  function wallPos(c, r, out) {
    const x = (c - (cols - 1) / 2) * cellW
    out.y = ((rows - 1) / 2 - r) * cellW * ROWK
    if (flat) { out.x = x; out.z = 0; return out }
    const R = R_BEND()
    const th = x / R
    out.x = R * Math.sin(th); out.z = R * Math.cos(th) - R
    return out
  }
  // canvas pixels → grid coordinate (exact on a flat field)
  const gridAt = (x, y) => ({ c: (x - W / 2) / cellPx + (cols - 1) / 2, r: (y - H / 2) / (cellPx * ROWK) + (rows - 1) / 2 })

  function build() {
    W = Math.max(1, canvas.clientWidth); H = Math.max(1, canvas.clientHeight)
    phone = W <= 760
    dense = phone || H < 600
    renderer.setSize(W, H, false)
    camera.aspect = W / H
    camera.position.set(0, 0, DIST); camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
    if (flat) group.rotation.set(0, 0, 0)
    else group.rotation.set(phone ? -0.04 : -0.06, phone ? 0 : -0.07, 0)
    group.updateMatrixWorld(true)
    camera.updateMatrixWorld(true)

    const visH = 2 * DIST * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const visW = visH * camera.aspect
    cellPx = phone ? W / 86 : Math.min(8, Math.max(dense ? 4.4 : 5.8, W / 235))
    cellW = visW * cellPx / W
    let over = flat ? 1.02 : 1.1
    const v3 = new THREE.Vector3()
    for (let attempt = 0; attempt < 6; attempt++) {
      cols = Math.ceil(W * over / cellPx) | 1
      rows = Math.ceil(H * over / (cellPx * ROWK)) | 1
      const proj = (c, r) => { wallPos(c, r, v3); v3.applyMatrix4(group.matrixWorld).project(camera); return [(v3.x * 0.5 + 0.5) * W, (-v3.y * 0.5 + 0.5) * H] }
      let ok = true
      for (let r = 0; r < rows && ok; r += 3) { if (proj(0, r)[0] > -cellPx || proj(cols - 1, r)[0] < W + cellPx) ok = false }
      for (let c = 0; c < cols && ok; c += 3) { if (proj(c, 0)[1] > -cellPx || proj(c, rows - 1)[1] < H + cellPx) ok = false }
      if (ok) break
      over *= 1.06
    }
    N = cols * rows
    const F = (n = N) => new Float32Array(n)
    gx = F(); gy = F(); bx = F(); by = F(); bz = F(); sx = F(); sy = F(); quiet = F(); kind = F()
    val = F(); vel = F(); delay = F(); tgtA = F(); tgtB = F(); zA = F(); zB = F(); phA = F(); phB = F()
    for (let r = 0, i = 0; r < rows; r++) for (let c = 0; c < cols; c++, i++) {
      const cc = c + (r & 1 ? 0.5 : 0)
      gx[i] = cc; gy[i] = r
      wallPos(cc, r, v3); bx[i] = v3.x; by[i] = v3.y; bz[i] = v3.z
      v3.applyMatrix4(group.matrixWorld).project(camera)
      sx[i] = (v3.x * 0.5 + 0.5) * W; sy[i] = (-v3.y * 0.5 + 0.5) * H
      kind[i] = hash(i * 0.731 + 4.2) < 0.035 ? 1 : 0
      // two slow crossing waves: the "silk" that keeps the unlit ground alive
      phA[i] = cc * 0.105 + r * 0.052; phB[i] = cc * 0.031 - r * 0.047
      delay[i] = Math.min(1, Math.max(0, sx[i] / W)) * WIPE + hash(i * 1.37) * 0.06
    }
    measureLayout()

    if (mesh) { group.remove(mesh); mesh.geometry.dispose() }
    const plane = new THREE.PlaneGeometry(1, 1)
    const geo = new THREE.InstancedBufferGeometry()
    geo.index = plane.index
    geo.setAttribute('position', plane.getAttribute('position'))
    geo.setAttribute('uv', plane.getAttribute('uv'))
    iPos = new THREE.InstancedBufferAttribute(new Float32Array((N + 1) * 3), 3).setUsage(THREE.DynamicDrawUsage)
    iData = new THREE.InstancedBufferAttribute(new Float32Array((N + 1) * 4), 4).setUsage(THREE.DynamicDrawUsage)
    geo.setAttribute('iPos', iPos); geo.setAttribute('iData', iData)
    geo.instanceCount = N + 1
    mesh = new THREE.Mesh(geo, material)
    mesh.frustumCulled = false
    group.add(mesh)
    snap = true; mint.init = false
  }

  function measureLayout() {
    computeQuiet(); computeStage(); cache = {}
    mintRest = getMintRest ? getMintRest() : null
  }

  // quiet zones: the field goes faint and small under and around text; glass boxes ask for only a little
  // quiet (k < 1) so the dots stay visible, blurred, through the glass
  function computeQuiet() {
    const rects = getQuietRects ? getQuietRects() : []
    const FD = phone ? 60 : 170
    for (let i = 0; i < N; i++) {
      let q = 0
      const x = sx[i], y = sy[i]
      for (const r of rects) {
        const dx = Math.max(r.x0 - x, 0, x - r.x1), dy = Math.max(r.y0 - y, 0, y - r.y1)
        const d = Math.hypot(dx, dy)
        const qq = (r.k ?? 1) * (1 - smooth(0, r.f ?? FD, d))
        if (qq > q) q = qq
      }
      if (phone && phoneFade) q = Math.max(q, smooth(H * 0.8, H * 1.0, y) * 0.96)
      quiet[i] = q
    }
  }

  // screen-space rect → grid rect (pattern stage)
  function computeStage() {
    const s = getStageRect ? getStageRect(W, H, phone) : { x0: 0.35, y0: 0.15, x1: 0.95, y1: 0.55 }
    const midRow = Math.floor(rows / 2)
    let c0 = 0, c1 = cols - 1, r0 = 0, r1 = rows - 1
    for (let c = 0; c < cols; c++) { if (sx[midRow * cols + c] >= s.x0 * W) { c0 = c; break } }
    for (let c = cols - 1; c >= 0; c--) { if (sx[midRow * cols + c] <= s.x1 * W) { c1 = c; break } }
    const sc = Math.round((c0 + c1) / 2)
    for (let r = 0; r < rows; r++) { if (sy[r * cols + sc] >= s.y0 * H) { r0 = r; break } }
    for (let r = rows - 1; r >= 0; r--) { if (sy[r * cols + sc] <= s.y1 * H) { r1 = r; break } }
    stage = { c0, r0, c1, r1, align: s.align || 'center' }
  }

  // ---- shapes: drawn into a canvas, then read back as dot sizes ------------------------------------
  // the canvas is isotropic (SS px per column pitch both ways); each dot samples the ink around its centre
  const SS = 4
  const tcv = document.createElement('canvas')
  const tctx = tcv.getContext('2d', { willReadFrequently: true })
  function freshCanvas() {
    tcv.width = cols * SS; tcv.height = Math.ceil(rows * ROWK * SS)
    tctx.clearRect(0, 0, tcv.width, tcv.height)
    tctx.fillStyle = '#fff'; tctx.strokeStyle = '#fff'
    return {
      X0: stage.c0 * SS, Y0: stage.r0 * ROWK * SS,
      sw: (stage.c1 - stage.c0 + 1) * SS, sh: (stage.r1 - stage.r0 + 1) * ROWK * SS,
    }
  }
  function readInk() {
    const img = tctx.getImageData(0, 0, tcv.width, tcv.height).data
    const out = new Float32Array(N)
    const stride = tcv.width * 4, CH = tcv.height
    for (let i = 0; i < N; i++) {
      const r = gy[i]
      if (gx[i] < stage.c0 - 3 || gx[i] > stage.c1 + 4 || r < stage.r0 - 4 || r > stage.r1 + 4) continue
      const cx = Math.round((gx[i] + 0.5) * SS), cy = Math.round((r + 0.5) * ROWK * SS)
      let s = 0, n = 0
      for (let yy = cy - 2; yy <= cy + 1; yy++) { // a 4 × 4 block around the dot centre
        if (yy < 0 || yy >= CH) continue
        for (let xx = cx - 2; xx <= cx + 1; xx++) {
          if (xx < 0 || xx >= tcv.width) continue
          s += img[yy * stride + xx * 4 + 3]; n++
        }
      }
      out[i] = n ? smooth(0.1, 0.72, s / (n * 255)) : 0
    }
    return out
  }

  // words in the real font; returns the dot values and where the mint full stop goes
  function textPattern(lines, slot) {
    const text = lines.join('\n')
    const key = slot || 't:' + text
    if (cache[key] && cache[key].text === text) return cache[key]
    const { X0, Y0, sw, sh } = freshCanvas()
    const font = (px) => `700 ${px}px Archivo, "Arial Black", sans-serif`
    try { tctx.fontStretch = 'semi-expanded' } catch (e) { /* older canvases */ }
    const measure = (px) => {
      tctx.font = font(px)
      try { tctx.letterSpacing = `${px * 0.02}px` } catch (e) { /* */ }
      return lines.map((raw) => {
        const tick = raw[0] === '✓'
        const s = tick ? raw.slice(1).trim() : raw
        const m = s ? tctx.measureText(s) : null
        const tw = tick ? px * 0.8 : 0, tg = tick && s ? px * 0.3 : 0
        return {
          s, tick, tw, tg,
          l: m ? m.actualBoundingBoxLeft : 0,
          w: (m ? m.actualBoundingBoxLeft + m.actualBoundingBoxRight : 0) + tw + tg,
          a: Math.max(m ? m.actualBoundingBoxAscent : 0, tick ? px * 0.74 : 0),
          d: m ? m.actualBoundingBoxDescent : 0,
        }
      })
    }
    const total = (ms, gap) => ms.reduce((h, m) => h + m.a + m.d, 0) + gap * (ms.length - 1)
    let ms = measure(100)
    const k = Math.min(sw / Math.max(...ms.map((m) => m.w)), sh / total(ms, 18)) * 0.97
    // short words would otherwise fill the whole stage: cap the type size
    const px = Math.min(100 * k, sh * (phone ? 0.46 : 0.6))
    ms = measure(px)
    const gap = px * 0.18
    let y = Y0 + (sh - total(ms, gap)) / 2
    tctx.textBaseline = 'alphabetic'
    let last = null
    for (const m of ms) {
      let x = X0 + (sw - m.w) / 2
      if (stage.align === 'right') x = X0 + sw - m.w
      if (stage.align === 'left') x = X0
      const base = y + m.a
      if (m.tick) {
        const cap = px * 0.72
        tctx.lineWidth = px * 0.17; tctx.lineCap = 'round'; tctx.lineJoin = 'round'
        tctx.beginPath()
        tctx.moveTo(x + m.tw * 0.1, base - cap * 0.44); tctx.lineTo(x + m.tw * 0.38, base - cap * 0.1); tctx.lineTo(x + m.tw * 0.92, base - cap * 0.92)
        tctx.stroke()
      }
      if (m.s) tctx.fillText(m.s, x + m.tw + m.tg + m.l, base)
      last = { right: x + m.w, base }
      y += m.a + m.d + gap
    }
    const res = { text, v: readInk(), mint: { c: (last.right + px * 0.1) / SS - 0.5 + (phone ? 1.2 : 1.6), r: (last.base - px * 0.06) / (ROWK * SS) - 0.5 } }
    cache[key] = res
    return res
  }

  // the handset, centred on the stage (positions in column-pitch units)
  function handsetPattern() {
    if (cache.handset) return cache.handset
    const { X0, Y0, sw, sh } = freshCanvas()
    const size = Math.min(sh * (phone ? 0.5 : 0.66), sw * 0.3)
    const cx = X0 + sw / 2, cy = Y0 + sh / 2
    tctx.save()
    tctx.translate(cx - size / 2, cy - size / 2); tctx.scale(size / 24, size / 24)
    tctx.fill(new Path2D(HANDSET))
    tctx.restore()
    cache.handset = { v: readInk(), x: cx / SS, y: cy / SS, R: size / SS / 2, span: sw / SS }
    return cache.handset
  }

  // ---- the patterns: each fills target[] (0..1) and lift[] for local time tl, returns the mint target ---
  // rings running out from the mint dot: once ("reported") or as a slow heartbeat ("on duty")
  function rings(T, Z, m, since, beat) {
    if (since <= 0) return
    const tb = beat ? since % 2.1 : since
    const rr = tb * (phone ? 30 : (beat ? 42 : 60))
    const e1 = Math.exp(-tb * (beat ? 1.5 : 1.1)) * (beat ? 0.8 : 1), e2 = beat ? 0 : Math.exp(-tb * 1.6) * 0.6
    if (e1 < 0.02) return
    const mx = m.c + 0.5, my = (m.r + 0.5) * ROWK
    for (let i = 0; i < N; i++) {
      const rd = Math.hypot(gx[i] + 0.5 - mx, (gy[i] + 0.5) * ROWK - my)
      const ring = Math.exp(-Math.pow((rd - rr) / 3.2, 2)) * e1 + (e2 ? Math.exp(-Math.pow((rd - rr * 0.62) / 2.4, 2)) * e2 : 0)
      if (ring > 0.01) { T[i] = Math.max(T[i], ring * 0.5); Z[i] = ring * 0.4 }
    }
  }
  function patText(lines, tl, T, Z, fx, slot) {
    const p = textPattern(lines, slot)
    T.set(p.v); Z.fill(0)
    if (fx && !frozen) rings(T, Z, p.mint, tl - (WIPE + 0.25), fx === 'beat')
    return p.mint
  }
  // a call comes in: the handset, and arcs of waves closing in on it from both sides
  function patRing(tl, T, Z) {
    const p = handsetPattern()
    const lam = phone ? 6 : 7.5, speed = phone ? 8 : 11
    const far = p.R * 1.3 + p.span * (phone ? 0.5 : 0.42)
    // the ring of a phone: two bursts, a breath, two bursts
    const cad = tl % 1.7
    const loud = 0.55 + 0.45 * (cad < 0.45 || (cad > 0.6 && cad < 1.05) ? 1 : 0)
    const shake = 0.86 + 0.14 * Math.sin(tl * 32) * (loud > 0.9 ? 1 : 0)
    for (let i = 0; i < N; i++) {
      const dx = gx[i] + 0.5 - p.x, dy = (gy[i] + 0.5) * ROWK - p.y
      const d = Math.hypot(dx, dy)
      let v = p.v[i] * shake
      if (d > p.R * 1.15 && d < far) {
        const side = (dx * dx) / (d * d) // 1 beside the handset, 0 above and below it
        const band = Math.pow(0.5 + 0.5 * Math.sin(((d + tl * speed) / lam) * TAU), 3) // rings travel inward
        const w = Math.pow(side, 1.6) * smooth(p.R * 1.15, p.R * 1.6, d) * (1 - smooth(far * 0.5, far, d))
        v = Math.max(v, band * w * 0.92 * (0.7 + 0.3 * loud))
      }
      T[i] = v; Z[i] = v * 0.06
    }
    return { c: p.x + p.R * 0.78 - 0.5, r: (p.y - p.R * 0.8) / ROWK - 0.5 }
  }

  const PEN = 30 // how tightly the mint dot follows when it is the pen (1/s)
  // Bonia writes the call up: lines of "words" (runs of dots) appear behind the mint dot, which is the pen
  function notePattern() {
    if (cache.note) return cache.note
    const sw = stage.c1 - stage.c0 + 1, sh = (stage.r1 - stage.r0 + 1) * ROWK // in column pitches
    const n = phone ? 4 : 5
    const bh = Math.min(sh * 0.74, sw * 0.5), bw = Math.min(sw * (phone ? 0.94 : 0.8), bh * 3.1)
    const x0 = stage.c0 + (sw - bw) / 2, y0 = stage.r0 * ROWK + (sh - bh) / 2
    const pitch = bh / n, ht = Math.max(0.95, Math.min(2.3, pitch * 0.17)) // half the thickness of a line
    const lens = phone ? [0.6, 1, 0.86, 0.5] : [0.56, 1, 0.9, 0.96, 0.44]
    let seed = 3
    const lines = []
    for (let k = 0; k < n; k++) {
      const len = bw * lens[k], words = []
      let x = 0
      while (x < len - ht * 2) {
        const wl = Math.max(ht * 2.6, (0.07 + 0.15 * hash(seed++ * 3.1)) * bw)
        const b = Math.min(len, x + wl)
        if (len - b < ht * 3.4) { words.push([x, len]); break } // no orphan stub at the end of a line
        words.push([x, b])
        x = b + ht * 2.1
      }
      lines.push({ y: y0 + (k + 0.5) * pitch, len, words, bright: k === 0 ? 1 : 0.8 })
    }
    cache.note = { lines, x0, ht, bw }
    return cache.note
  }
  function patWrite(tl, T, Z) {
    const p = notePattern()
    T.fill(0); Z.fill(0)
    const { lines, x0, ht } = p
    const total = lines.reduce((a, L) => a + L.len, 0)
    const speed = total / (WRITE_END - WRITE_START) // column pitches per second: every line is written at the same pace
    const lead = 0.4 + speed / PEN // the pen's dot trails its target a little: aim that much ahead
    const ink = speed * 0.1 // dots take a moment to swell: ask for them that much ahead of the pen
    let t0 = WRITE_START, head = null
    for (const L of lines) {
      const pen = (tl - t0) * speed
      const prog = pen <= 0 ? 0 : Math.min(L.len, pen + ink)
      t0 += L.len / speed
      if (pen <= 0) { if (!head) head = { c: x0 - 0.5, r: L.y / ROWK - 0.5, pen: true }; continue }
      if (pen < L.len) head = { c: x0 + pen - 0.5 + lead, r: L.y / ROWK - 0.5, pen: true }
      const ra = Math.max(0, Math.floor((L.y - ht - 1) / ROWK)), rb = Math.min(rows - 1, Math.ceil((L.y + ht + 1) / ROWK))
      const ca = Math.max(0, Math.floor(x0 - 1)), cb = Math.min(cols - 1, Math.ceil(x0 + prog + 1))
      for (let r = ra; r <= rb; r++) for (let c = ca; c <= cb; c++) {
        const i = r * cols + c
        const x = gx[i] + 0.5 - x0, dy = (gy[i] + 0.5) * ROWK - L.y
        if (x > prog) continue
        let v = 0
        for (const [a, b] of L.words) {
          if (a > prog) break
          const e = Math.min(b, prog) // a word is a capsule: the pen has drawn it as far as `e`
          const cx = Math.max(a + ht, Math.min(Math.max(a + ht, e - ht), x))
          const vv = 1 - smooth(ht - 0.55, ht + 0.45, Math.hypot(x - cx, dy))
          if (vv > v) v = vv
        }
        if (v <= 0) continue
        const fresh = 1 - smooth(0, 9, pen + ink - x) // the newest dots glow, then settle
        T[i] = Math.min(1, v * (L.bright + fresh * 0.3)); Z[i] = v * fresh * 0.2
      }
    }
    // when the last line is done the pen rests at its end
    const last = lines[lines.length - 1]
    return head || { c: x0 + last.len + 1.1, r: last.y / ROWK - 0.5, pen: true }
  }

  // done writing: the mint dot draws one tick and lands at its tip; a ripple runs out from it
  const DRAW = 0.85, TICK_START = 0.5
  function tickGeom() {
    if (cache.tick) return cache.tick
    const sw = stage.c1 - stage.c0 + 1, sh = (stage.r1 - stage.r0 + 1) * ROWK
    const s = Math.min(sh * (phone ? 0.62 : 0.78), sw * 0.5)
    const cx = stage.c0 + sw / 2, cy = stage.r0 * ROWK + sh / 2 + 0.03 * s
    const P = [[cx - 0.46 * s, cy + 0.02 * s], [cx - 0.14 * s, cy + 0.36 * s], [cx + 0.46 * s, cy - 0.42 * s]]
    const L1 = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), L2 = Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1])
    cache.tick = { P, L1, L2, hw: Math.max(1.5, s * 0.07), s }
    return cache.tick
  }
  function patTick(tl, T, Z) {
    const { P, L1, L2, hw, s } = tickGeom()
    T.fill(0); Z.fill(0)
    const u = Math.min(1, Math.max(0, (tl - TICK_START) / DRAW))
    const prog = (frozen ? 1 : 1 - Math.pow(1 - u, 3)) * (L1 + L2)
    let ex, ey
    if (prog <= L1) { const f = prog / L1; ex = P[0][0] + (P[1][0] - P[0][0]) * f; ey = P[0][1] + (P[1][1] - P[0][1]) * f }
    else { const f = (prog - L1) / L2; ex = P[1][0] + (P[2][0] - P[1][0]) * f; ey = P[1][1] + (P[2][1] - P[1][1]) * f }
    const segs = prog <= L1 ? [[P[0], [ex, ey]]] : [[P[0], P[1]], [P[1], [ex, ey]]]
    const pad = hw + 2
    const ra = Math.max(0, Math.floor((P[2][1] - pad) / ROWK)), rb = Math.min(rows - 1, Math.ceil((P[1][1] + pad) / ROWK))
    const ca = Math.max(0, Math.floor(P[0][0] - pad)), cb = Math.min(cols - 1, Math.ceil(P[2][0] + pad))
    if (prog > 0) for (let r = ra; r <= rb; r++) for (let c = ca; c <= cb; c++) {
      const i = r * cols + c
      const x = gx[i] + 0.5, y = (gy[i] + 0.5) * ROWK
      let d = 1e9
      for (const [a, b] of segs) {
        const vx = b[0] - a[0], vy = b[1] - a[1]
        const l2 = vx * vx + vy * vy || 1e-6
        const t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / l2))
        const dd = Math.hypot(x - a[0] - vx * t, y - a[1] - vy * t)
        if (dd < d) d = dd
      }
      const v = 1 - smooth(hw - 0.6, hw + 0.5, d)
      if (v > 0) { T[i] = v; Z[i] = v * 0.05 }
    }
    const tip = { c: P[2][0] + s * 0.05 + 1.2, r: (P[2][1] - s * 0.04) / ROWK - 0.5 }
    const landed = tl - TICK_START - DRAW
    if (landed > 0 && !frozen) rings(T, Z, tip, landed, false)
    return landed > -0.08 ? tip : { c: ex - 0.5, r: ey / ROWK - 0.5, pen: true }
  }

  const linesOf = (s) => (dense && s.phone ? s.phone : s.text)
  // the time is read once a second, not once a frame
  const clock = { at: -1, text: '' }
  function clockText() {
    const sec = Math.floor(performance.now() / 1000)
    if (sec !== clock.at) { clock.at = sec; clock.text = vietnamTime().hhmm }
    return clock.text
  }
  function fillPattern(s, tl, T, Z) {
    switch (s.id) {
      case 'time': return patText([clockText()], tl, T, Z, 'beat', 'clock')
      case 'ring': return patRing(tl, T, Z)
      case 'text': return patText(linesOf(s), tl, T, Z, s.ripple ? 'once' : null)
      case 'write': return patWrite(frozen ? 99 : tl, T, Z)
      case 'tick': return patTick(tl, T, Z)
    }
    T.fill(0); Z.fill(0)
    return mintRest ? gridAt(mintRest.x, mintRest.y) : null
  }

  // ---- pointer -----------------------------------------------------------------------------------
  const ptr = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: 0, ta: 0, inside: false }
  const hoverCapable = window.matchMedia('(hover: hover)').matches
  host.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return
    const r = canvas.getBoundingClientRect()
    ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top; ptr.ta = 1; ptr.inside = true
    if (ptr.x < -999) { ptr.x = ptr.tx; ptr.y = ptr.ty }
  })
  host.addEventListener('pointerleave', () => { ptr.ta = 0; ptr.inside = false })

  // ---- programme + frame -------------------------------------------------------------------------
  let phase = 0, phaseStart = 0, prev = -1, prevStart = 0
  let snap = true, frozen = false // frozen: one still frame (reduced motion), no step change, no rings

  function setPhase(k, t) {
    prev = phase; prevStart = phaseStart
    phase = k; phaseStart = t
    onPhase && onPhase(k, program[k])
  }

  function frame(t, dt) {
    if (!mesh) return
    material.uniforms.uTime.value = t
    if (!frozen && t - phaseStart > program[phase].dur) setPhase((phase + 1) % program.length, t)
    const tl = t - phaseStart
    const inWipe = prev >= 0 && tl < WIPE + 0.12
    const mt = fillPattern(program[phase], tl, tgtB, zB)
    if (inWipe) fillPattern(program[prev], t - prevStart, tgtA, zA)
    onFrame && onFrame(phase, tl, program[phase])

    if (mt) {
      if (!mint.init) { mint.c = mt.c; mint.r = mt.r; mint.vc = mint.vr = 0; mint.init = true }
      const h = Math.min(dt, 1 / 30)
      if (mt.pen) { // writing: the dot keeps to the pen tip, and flicks back at the end of a line
        const f = 1 - Math.exp(-h * PEN)
        mint.c += (mt.c - mint.c) * f; mint.r += (mt.r - mint.r) * f; mint.vc = mint.vr = 0
      } else {
        const k = 70, cdamp = 16
        mint.vc += ((mt.c - mint.c) * k - mint.vc * cdamp) * h
        mint.vr += ((mt.r - mint.r) * k - mint.vr * cdamp) * h
        mint.c += mint.vc * h; mint.r += mint.vr * h
      }
    }

    // pointer (damped); with no pointer (phones, or a field that asks for it) a slow swell wanders instead
    const wander = !hoverCapable || phone || (PT.wander && !ptr.inside)
    if (wander) {
      ptr.tx = W * (0.5 + 0.36 * Math.sin(t * 0.23)); ptr.ty = H * (0.42 + 0.26 * Math.sin(t * 0.31 + 1.2))
      ptr.ta = 0.6
      if (ptr.x < -999) { ptr.x = ptr.tx; ptr.y = ptr.ty }
    }
    ptr.x += (ptr.tx - ptr.x) * Math.min(1, dt * (wander ? 2 : 7))
    ptr.y += (ptr.ty - ptr.y) * Math.min(1, dt * (wander ? 2 : 7))
    ptr.active += (ptr.ta - ptr.active) * Math.min(1, dt * 4)
    const PR = phone ? Math.min(PT.r, 90) : PT.r
    const PR2 = PR * PR

    const k = 130, damp = 21 // close to critically damped: values glide in, no bounce
    const h = snap ? 0 : Math.min(dt, 1 / 30)
    const P = iPos.array, D = iData.array
    const sA = t * 0.74, sB = t * 0.46
    for (let i = 0; i < N; i++) {
      const switched = !inWipe || tl >= delay[i]
      const tg = switched ? tgtB[i] : tgtA[i]
      const zt = switched ? zB[i] : zA[i]
      if (snap) { val[i] = tg; vel[i] = 0 } else {
        vel[i] += ((tg - val[i]) * k - vel[i] * damp) * h
        val[i] += vel[i] * h
      }
      let wave = 0 // a soft crest riding the wipe front
      if (inWipe) { const dtw = (tl - delay[i]) / 0.18; wave = Math.exp(-dtw * dtw) }
      const silk = (0.05 + 0.19 * (0.5 + 0.5 * Math.sin(phA[i] - sA)) * (0.5 + 0.5 * Math.sin(phB[i] + sB))) * silkGain
      let bulge = 0
      if (ptr.active > 0.01) {
        const dx = sx[i] - ptr.x, dy = sy[i] - ptr.y, d2 = dx * dx + dy * dy
        if (d2 < PR2 * 4) bulge = Math.exp(-d2 / PR2) * ptr.active
      }
      const q = quiet[i]
      let v = val[i] + silk + bulge * PT.v + wave * 0.16
      v = Math.min(1, Math.max(0, v)) * (1 - Q_VAL * q)
      // halftone: the diameter carries the value (about 0.2 → 0.77 of the pitch), so there is always air between dots
      const size = cellW * (G_SIZE + (0.77 - G_SIZE) * v) * (1 - 0.4 * q) * (1 + PT.s * bulge + 0.18 * wave)
      const z = bz[i] + (zt + wave * 0.22 + bulge * PT.z) * (1 - q)
      const j = i * 3, m = i * 4
      P[j] = bx[i]; P[j + 1] = by[i]; P[j + 2] = z
      D[m] = v; D[m + 1] = size; D[m + 2] = (G_ALPHA + (1 - G_ALPHA) * Math.min(1, v * 3)) * (1 - Q_ALPHA * q); D[m + 3] = kind[i]
    }
    // the one mint dot
    {
      const c = Math.max(1, Math.min(cols - 2, mint.c)), r = Math.max(1, Math.min(rows - 2, mint.r))
      const v3 = wallPos(c, r, { x: 0, y: 0, z: 0 })
      const j = N * 3, m = N * 4
      P[j] = v3.x; P[j + 1] = v3.y; P[j + 2] = v3.z + (flat ? 0 : 0.1)
      D[m] = 1; D[m + 1] = cellW * (phone ? 4.6 : 4.2); D[m + 2] = mint.init ? 1 : 0; D[m + 3] = 2
    }
    snap = false
    iPos.needsUpdate = true; iData.needsUpdate = true

    // a breath of parallax with the pointer (not on a flat field: its dots must stay under the page's text)
    if (!flat) {
      const on = hoverCapable && !phone && ptr.inside
      const px = on ? (ptr.x / W - 0.5) : 0, py = on ? (ptr.y / H - 0.5) : 0
      camera.position.x += (px * 0.3 - camera.position.x) * Math.min(1, dt * 2)
      camera.position.y += (-py * 0.18 - camera.position.y) * Math.min(1, dt * 2)
      camera.lookAt(0, 0, 0)
    }
    renderer.render(scene, camera)
  }

  build()
  let stop = null
  const still = (k) => {
    frozen = true; phase = k; phaseStart = 0; prev = -1; onPhase && onPhase(k, program[k]); snap = true; mint.init = false
    // a field that would follow the pointer keeps one soft swell, placed beside the text
    if (PT.wander) { ptr.x = ptr.tx = W * 0.8; ptr.y = ptr.ty = Math.min(H * 0.3, 320); ptr.active = ptr.ta = 0.6 }
    frame(2.2, 0)
  }
  const ro = new ResizeObserver(() => {
    const w = canvas.clientWidth, hh = canvas.clientHeight
    if (Math.abs(w - W) < 2 && Math.abs(hh - H) < 2) return
    build(); if (!stop) { snap = true; frame(phaseStart + 2.2, 0) }
  })
  ro.observe(canvas)

  // the browser may drop the WebGL context (memory pressure, a backgrounded tab on a phone): show the printed
  // CSS dots meanwhile; three.js rebuilds its state when the context comes back
  canvas.addEventListener('webglcontextlost', () => host.classList.add('no-webgl'))
  canvas.addEventListener('webglcontextrestored', () => { host.classList.remove('no-webgl'); snap = true; if (frozen) still(phase) })

  const api = {
    // call when the page's text has moved (fonts loaded, layout changed)
    refreshQuiet() { measureLayout(); mint.init = false; if (frozen) still(phase) },
  }

  if (reducedMotion() || (stillOnTouch && !hoverCapable)) {
    // one good still frame: the last step (the hero ends on "Đã báo lại")
    const last = program.length - 1
    still(last)
    document.fonts?.ready.then(() => { measureLayout(); still(last) })
    window.addEventListener('resize', () => requestAnimationFrame(() => still(last)))
    return api
  }
  phase = Math.max(0, Math.min(program.length - 1, startAt | 0))
  onPhase && onPhase(phase, program[phase])
  stop = runWhileVisible(host, frame)
  return api
}
