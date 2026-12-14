import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from 'motion/react'
import { profile } from '../data/content'
import PortraitFallback from './PortraitFallback'

/**
 * Halftone dot portrait. The cut-out photo is sampled on a grid and every
 * visible pixel becomes a glowing dot: brighter pixel = bigger dot, colour
 * goes from deep red (#2F6BFF) to warm orange-cream.
 */

const VERT = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform vec2  uMouse;
uniform float uMouseOn;
uniform float uPR;
uniform float uRadius;
attribute float aSize;
attribute vec4  aColor;
attribute vec3  aSeed;
varying vec4 vColor;
void main() {
  float delay = aSeed.x * 0.5;
  float t = clamp((uIntro - delay) / 0.5, 0.0, 1.0);
  float e = 1.0 - pow(1.0 - t, 3.0);
  vec3 start = position + vec3((aSeed.y - 0.5) * 700.0, (aSeed.z - 0.5) * 700.0, 0.0);
  vec3 p = mix(start, position, e);

  // slow, coherent breathing (same phase for neighbours, so the dot grid stays clean)
  p.x += sin(uTime * 0.7 + position.y * 0.012) * 1.0;
  p.y += cos(uTime * 0.6 + position.x * 0.012) * 1.0;

  // mouse push-away (the smoothed uniforms make it spring back softly)
  vec2 d = p.xy - uMouse;
  float dist = length(d);
  float push = smoothstep(uRadius, 0.0, dist) * uMouseOn;
  p.xy += normalize(d + vec2(0.0001)) * push * uRadius * 0.4;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * uPR;
  vColor = vec4(aColor.rgb, aColor.a * e);
}
`

const FRAG = /* glsl */ `
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  float a = smoothstep(0.5, 0.36, d); // crisp, almost solid dots
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
}
`

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export default function Portrait() {
  const hostRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host || reduce) return

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' })
    } catch {
      setFallback(true)
      return
    }
    const gl = renderer
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    gl.setClearColor(0x000000, 0)
    const canvas = gl.domElement
    canvas.style.display = 'block'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1000, 1000)
    camera.position.z = 10

    const uniforms = {
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uMouse: { value: new THREE.Vector2(9999, 9999) },
      uMouseOn: { value: 0 },
      uPR: { value: gl.getPixelRatio() },
      uRadius: { value: 80 },
    }
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    })

    let points: THREE.Points | null = null
    let imgData: ImageData | null = null
    let introStart = 0
    let raf = 0
    let running = false
    let visible = true
    let disposed = false

    const target = new THREE.Vector2(9999, 9999)
    let mouseOnTarget = 0

    const build = () => {
      if (!imgData) return
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      gl.setSize(w, h, false)
      uniforms.uPR.value = gl.getPixelRatio()
      camera.left = -w / 2
      camera.right = w / 2
      camera.top = h / 2
      camera.bottom = -h / 2
      camera.updateProjectionMatrix()

      if (points) {
        scene.remove(points)
        points.geometry.dispose()
        points = null
      }

      const cols = imgData.width
      const rows = imgData.height
      const cell = Math.min(w / cols, h / rows)
      uniforms.uRadius.value = Math.max(50, w * 0.17)

      const pos: number[] = []
      const size: number[] = []
      const col: number[] = []
      const seed: number[] = []
      const data = imgData.data
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 4
          const alpha = data[i + 3] / 255
          if (alpha < 0.2) continue
          const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255
          // keep real contrast (eyes, beard, collar stay readable) but never let dark areas vanish
          const stretched = Math.min(1, Math.max(0, (lum - 0.03) / 0.75))
          const b = Math.pow(stretched, 0.75)
          // soft fade at the left, right and bottom edges so the shoulders dissolve instead of being cut
          const ex = Math.min(c / cols, 1 - c / cols)
          const ey = (rows - r) / rows
          const mask = smooth(0, 0.14, ex) * smooth(0, 0.1, ey)
          pos.push((c + 0.5 - cols / 2) * cell, (rows / 2 - (r + 0.5)) * cell, 0)
          size.push(cell * (0.42 + 0.58 * b) * (0.4 + 0.6 * mask))
          // deep blue -> electric blue -> light sky-blue highlights
          let cr: number, cg: number, cb: number
          if (b < 0.6) {
            const t = b / 0.6
            cr = 0.06 + (0.18 - 0.06) * t
            cg = 0.14 + (0.42 - 0.14) * t
            cb = 0.55 + (1.0 - 0.55) * t
          } else {
            const t = (b - 0.6) / 0.4
            cr = 0.18 + (0.7 - 0.18) * t
            cg = 0.42 + (0.86 - 0.42) * t
            cb = 1.0
          }
          col.push(cr, cg, cb, alpha * 0.96 * mask)
          seed.push(Math.random(), Math.random(), Math.random())
        }
      }

      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
      geo.setAttribute('aSize', new THREE.Float32BufferAttribute(size, 1))
      geo.setAttribute('aColor', new THREE.Float32BufferAttribute(col, 4))
      geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 3))
      points = new THREE.Points(geo, material)
      points.frustumCulled = false
      scene.add(points)
      if (!introStart) introStart = performance.now()
      gl.render(scene, camera)
    }

    const tick = (now: number) => {
      if (!running) return
      raf = requestAnimationFrame(tick)
      if (!points) return
      const t = (now - introStart) / 1000
      uniforms.uTime.value = t
      uniforms.uIntro.value = Math.min(t / 1.8, 1.2)
      uniforms.uMouse.value.lerp(target, 0.18)
      uniforms.uMouseOn.value += (mouseOnTarget - uniforms.uMouseOn.value) * 0.08
      gl.render(scene, camera)
    }
    const start = () => {
      if (running || disposed) return
      running = true
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    // --- load + sample the photo
    const img = new Image()
    img.onload = () => {
      if (disposed) return
      const cols = window.innerWidth < 640 ? 100 : 170 // denser grid = sharper face
      const rows = Math.round((cols * img.naturalHeight) / img.naturalWidth)
      const off = document.createElement('canvas')
      off.width = cols
      off.height = rows
      const ctx = off.getContext('2d', { willReadFrequently: true })
      if (!ctx) {
        setFallback(true)
        return
      }
      ctx.imageSmoothingEnabled = true
      ctx.drawImage(img, 0, 0, cols, rows)
      imgData = ctx.getImageData(0, 0, cols, rows)
      build()
      if (visible) start()
    }
    img.onerror = () => setFallback(true)
    img.src = profile.photo

    // --- interactions
    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const inside = x > -50 && x < rect.width + 50 && y > -50 && y < rect.height + 50
      target.set(x - rect.width / 2, rect.height / 2 - y)
      if (inside && uniforms.uMouseOn.value < 0.02) uniforms.uMouse.value.copy(target)
      mouseOnTarget = inside ? 1 : 0
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && imgData) start()
        else stop()
      },
      { threshold: 0.02 },
    )
    io.observe(host)

    let resizeRaf = 0
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf)
      resizeRaf = requestAnimationFrame(build)
    })
    ro.observe(host)

    return () => {
      disposed = true
      stop()
      cancelAnimationFrame(resizeRaf)
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
      ro.disconnect()
      if (points) {
        scene.remove(points)
        points.geometry.dispose()
      }
      material.dispose()
      gl.dispose()
      if (canvas.parentNode === host) host.removeChild(canvas)
    }
  }, [reduce])

  if (reduce || fallback) return <PortraitFallback />
  return <div ref={hostRef} role="img" aria-label={`Dotted portrait of ${profile.name}`} className="absolute inset-0" />
}
