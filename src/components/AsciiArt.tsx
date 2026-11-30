import { useEffect, useRef } from "react"

type DrawFn = (ctx: CanvasRenderingContext2D, width: number, height: number) => void

interface AsciiArtProps {
  src?: string
  draw?: DrawFn
  cell?: number
  // smaller cell used on high-density screens, where tiny glyphs stay crisp
  denseCell?: number
  // smaller cell below the desktop layout, where the art is only as wide as the screen
  compactCell?: number
  // stronger-contrast picture for those narrow screens
  compactSrc?: string
  zoom?: number
  fit?: "cover" | "contain"
  focusX?: number
  focusY?: number
  low?: number
  high?: number
  gamma?: number
  intensity?: number
  label?: string
  className?: string
  style?: React.CSSProperties
}

const DIM = ".,:;'`-~"
const MID = "abcdefghijklmnopqrstuvwxyz"
const BRIGHT = "ABCDEFGHKMNRSWXZ0123456789#%&@$"

// copper -> gold -> cream, by brightness
const RAMP: [number, number, number][] = [
  [104, 60, 29],
  [175, 107, 59],
  [218, 157, 110],
  [242, 201, 131],
  [255, 241, 209],
]
const BUCKETS = 48
const COLORS = Array.from({ length: BUCKETS }, (_, b) => {
  const x = Math.min(0.9999, b / (BUCKETS - 1)) * (RAMP.length - 1)
  const i = Math.floor(x)
  const f = x - i
  const [r1, g1, b1] = RAMP[i]
  const [r2, g2, b2] = RAMP[i + 1]
  return `rgb(${Math.round(r1 + (r2 - r1) * f)},${Math.round(g1 + (g2 - g1) * f)},${Math.round(b1 + (b2 - b1) * f)})`
})

const EMPTY = 0.06
// applied to every picture: how much brighter, and how far lights and darks are pushed apart
const EXPOSURE = 1.11
const CONTRAST = 0.2
// phones have 3x screens: anything lower is stretched and blurs the small letters
const MAX_DPR = 3
// keeps large canvases within what mobile Safari can hold
const MAX_CANVAS_PIXELS = 8_000_000
const FLICKER_MS = 140
// light: small and faint, fading to nothing at its rim
const LIGHT_RADIUS = 90
const LIGHT_GAIN = 0.18
// lens: pushes letters apart and enlarges them, most at the pointer tip. It must stay
// inside the light radius, and a power above ~1.5 would fold letters over each other.
const LENS_RADIUS = 62
const LENS_POWER = 0.65
const LENS_GLYPH = 0.85
// how fast a letter inside the lens reaches its size, per frame
const GROW_EASE = 0.4

function pickChar(v: number) {
  const set = v < 0.32 ? DIM : v < 0.62 ? MID : BRIGHT
  return set[Math.floor(Math.random() * set.length)]
}

const imageCache = new Map<string, Promise<HTMLImageElement>>()
function loadImage(src: string) {
  let p = imageCache.get(src)
  if (!p) {
    p = new Promise((resolve, reject) => {
      const img = new Image()
      img.decoding = "async"
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = src
    })
    imageCache.set(src, p)
  }
  return p
}

// cell rectangle: [firstCol, firstRow, lastCol, lastRow]
type Box = [number, number, number, number]
function union(a: Box | null, b: Box | null): Box | null {
  if (!a || !b) return a ?? b
  return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]
}
function contains(box: Box, c: number, r: number) {
  return c >= box[0] && c <= box[2] && r >= box[1] && r <= box[3]
}

// One clock, one animation frame and one pointer listener shared by all the art.
interface Subscriber {
  tick: () => void
  // draws one frame of the pointer effect; true while something is still animating
  frame: () => boolean
}
const subscribers = new Set<Subscriber>()
const pointer = { x: -1e4, y: -1e4, arrow: true }
let clockFrame = 0
let lastTick = 0
let pointerFrame = 0

function clock(now: number) {
  if (now - lastTick >= FLICKER_MS) {
    lastTick = now
    subscribers.forEach((s) => s.tick())
  }
  clockFrame = subscribers.size ? requestAnimationFrame(clock) : 0
}

// whether the cursor is the plain arrow here (not the hand, the text I-beam, etc.)
function showsArrow(x: number, y: number) {
  const el = document.elementFromPoint(x, y)
  if (!el) return true
  const { cursor } = getComputedStyle(el)
  if (cursor !== "auto") return cursor === "default"
  if (el.matches("input, textarea, [contenteditable='true']")) return false
  // with "auto" the browser switches to the I-beam over the letters of selectable text
  const range = document.createRange()
  return ![...el.childNodes].some((node) => {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) return false
    range.selectNodeContents(node)
    return [...range.getClientRects()].some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom)
  })
}

function schedulePointer() {
  if (pointerFrame) return
  pointerFrame = requestAnimationFrame(() => {
    pointerFrame = 0
    pointer.arrow = showsArrow(pointer.x, pointer.y)
    let again = false
    subscribers.forEach((s) => {
      if (s.frame()) again = true
    })
    if (again) schedulePointer()
  })
}

function onPointerMove(e: PointerEvent) {
  if (e.pointerType !== "mouse") return
  pointer.x = e.clientX
  pointer.y = e.clientY
  schedulePointer()
}

function onPointerLeave() {
  pointer.x = -1e4
  pointer.y = -1e4
  schedulePointer()
}

function subscribe(s: Subscriber, flicker: boolean) {
  if (subscribers.size === 0) {
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onPointerLeave)
    window.addEventListener("scroll", schedulePointer, { passive: true })
  }
  subscribers.add(s)
  if (flicker && !clockFrame) clockFrame = requestAnimationFrame(clock)
  return () => {
    subscribers.delete(s)
    if (subscribers.size === 0) {
      window.removeEventListener("pointermove", onPointerMove)
      document.documentElement.removeEventListener("pointerleave", onPointerLeave)
      window.removeEventListener("scroll", schedulePointer)
      cancelAnimationFrame(clockFrame)
      clockFrame = 0
    }
  }
}

export default function AsciiArt({
  src,
  draw,
  cell: baseCell = 8,
  denseCell,
  compactCell,
  compactSrc,
  zoom = 1,
  fit = "cover",
  focusX = 0.5,
  focusY = 0.5,
  low = 0.15,
  high = 0.95,
  gamma = 1,
  intensity = 1,
  label,
  className = "",
  style,
}: AsciiArtProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const finePointer = window.matchMedia("(pointer: fine)").matches
    const compact = compactCell && window.matchMedia("(max-width: 1023px)").matches
    const cell = compact ? compactCell : denseCell && window.devicePixelRatio >= 2 ? denseCell : baseCell
    const cellW = cell * 0.62
    const cellH = cell
    // tiny letters need more contrast and full strength for the figures to read
    const contrast = compact ? gamma * 1.6 : gamma
    const strength = compact ? 1 : Math.min(1, intensity * EXPOSURE)
    const font = `600 ${cell}px "Geist Mono", ui-monospace, monospace`
    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let values = new Float32Array(0)
    let chars: string[] = []
    let image: HTMLImageElement | null = null
    let ready = false
    let visible = false
    let frame = 0
    let disposed = false
    let started = false
    let unsubscribe: (() => void) | null = null
    let dpr = 1
    // pointer in local px
    let gx = -1e4
    let gy = -1e4
    let grow = new Float32Array(0) // current lens expansion of each letter
    let lit: Box | null = null // cells under the light
    let moving = false
    let lensOn = true

    const sample = () => {
      const rect = wrap.getBoundingClientRect()
      width = rect.width
      height = rect.height
      if (width < 2 || height < 2) return false
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR, Math.sqrt(MAX_CANVAS_PIXELS / (width * height)))
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.max(1, Math.floor(width / cellW))
      rows = Math.max(1, Math.floor(height / cellH))

      const off = document.createElement("canvas")
      off.width = cols
      off.height = rows
      const octx = off.getContext("2d", { willReadFrequently: true })
      if (!octx) return false
      octx.fillStyle = "#000"
      octx.fillRect(0, 0, cols, rows)
      octx.imageSmoothingQuality = "high"

      if (image) {
        // cells aren't square: fit the image in screen space, then squash it onto the grid
        const scale =
          fit === "cover"
            ? Math.max(width / image.width, height / image.height) * zoom
            : Math.min(width / image.width, height / image.height) * zoom
        const dw = image.width * scale
        const dh = image.height * scale
        const dx = (width - dw) * focusX
        const dy = (height - dh) * focusY
        octx.drawImage(image, (dx / width) * cols, (dy / height) * rows, (dw / width) * cols, (dh / height) * rows)
      } else if (draw) {
        octx.save()
        octx.scale(cols / width, rows / height)
        draw(octx, width, height)
        octx.restore()
      }

      const data = octx.getImageData(0, 0, cols, rows).data
      values = new Float32Array(cols * rows)
      chars = new Array(cols * rows)
      for (let i = 0; i < cols * rows; i++) {
        const lum = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255
        const base = Math.pow(Math.min(1, Math.max(0, (lum - low) / (high - low))), contrast)
        const curved = base + CONTRAST * (base * base * (3 - 2 * base) - base)
        const v = Math.min(1, curved * EXPOSURE)
        values[i] = v
        chars[i] = v > EMPTY ? pickChar(v) : ""
      }
      grow = new Float32Array(cols * rows)
      return true
    }

    const lightAt = (i: number) => {
      const dx = (i % cols) * cellW + cellW / 2 - gx
      const dy = Math.floor(i / cols) * cellH + cellH / 2 - gy
      const u = (dx * dx + dy * dy) / (LIGHT_RADIUS * LIGHT_RADIUS)
      if (u >= 1) return 0
      const k = 1 - u
      return k * k * k
    }

    const paintCell = (i: number) => {
      const v = values[i]
      if (v <= EMPTY) return
      const light = lightAt(i)
      // scales with the letter's own brightness, so the picture keeps its contrast under the light
      const lv = Math.min(1, v * (1 + LIGHT_GAIN * light))
      const bucket = Math.round(lv * (BUCKETS - 1))
      let alpha = (0.32 + 0.68 * (bucket / (BUCKETS - 1))) * (strength + (1 - strength) * 0.6 * light)
      ctx.fillStyle = COLORS[bucket]
      const x = (i % cols) * cellW
      const y = Math.floor(i / cols) * cellH
      const e = grow[i]
      if (e === 0) {
        ctx.globalAlpha = Math.min(1, alpha)
        ctx.fillText(chars[i], x, y)
        return
      }
      const dx = x + cellW / 2 - gx
      const dy = y + cellH / 2 - gy
      const k = Math.max(0, 1 - (dx * dx + dy * dy) / (LENS_RADIUS * LENS_RADIUS))
      const target = k * k * k
      const w = target > 0 ? Math.min(1, e / target) : 0
      const scale = 1 + LENS_POWER * LENS_GLYPH * e
      // keep light per area even: enlarged letters carry more ink and packed ones add up
      const area = (1 + LENS_POWER * w * k * k * (7 * k - 6)) * (1 + LENS_POWER * e)
      alpha *= Math.min(1.1, area / (scale * scale))
      ctx.globalAlpha = Math.min(1, alpha)
      // sizes in fixed steps, so the browser reuses rasterized glyphs instead of redrawing each one
      const s = dpr * (Math.round(scale * 12) / 12)
      ctx.setTransform(s, 0, 0, s, dpr * (gx + dx * (1 + LENS_POWER * e)), dpr * (gy + dy * (1 + LENS_POWER * e)))
      ctx.fillText(chars[i], -cellW / 2, -cellH / 2)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const prepare = () => {
      ctx.font = font
      ctx.textBaseline = "top"
    }

    const paintAll = () => {
      ctx.clearRect(0, 0, width, height)
      prepare()
      for (let i = 0; i < values.length; i++) paintCell(i)
    }

    const paintBox = ([c0, r0, c1, r1]: Box) => {
      const x = c0 * cellW
      const y = r0 * cellH
      const w = (c1 - c0 + 1) * cellW
      const h = (r1 - r0 + 1) * cellH
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, y, w, h)
      ctx.clip()
      ctx.clearRect(x, y, w, h)
      prepare()
      const enlarged: number[] = []
      // one extra ring, so glyphs wider than their cell are redrawn whole
      for (let r = Math.max(0, r0 - 1); r <= Math.min(rows - 1, r1 + 1); r++) {
        for (let c = Math.max(0, c0 - 1); c <= Math.min(cols - 1, c1 + 1); c++) {
          const i = r * cols + c
          if (grow[i] > 0.2) enlarged.push(i)
          else paintCell(i)
        }
      }
      // enlarged letters go on top
      enlarged.forEach(paintCell)
      ctx.restore()
    }

    const lightBox = (): Box | null => {
      const c0 = Math.max(0, Math.floor((gx - LIGHT_RADIUS) / cellW))
      const r0 = Math.max(0, Math.floor((gy - LIGHT_RADIUS) / cellH))
      const c1 = Math.min(cols - 1, Math.ceil((gx + LIGHT_RADIUS) / cellW))
      const r1 = Math.min(rows - 1, Math.ceil((gy + LIGHT_RADIUS) / cellH))
      if (c0 > c1 || r0 > r1) return null
      return [c0, r0, c1, r1]
    }

    // letters inside the lens ease toward their size; letters outside snap straight home
    const updateLens = ([c0, r0, c1, r1]: Box) => {
      let busy = false
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const i = r * cols + c
          const dx = c * cellW + cellW / 2 - gx
          const dy = r * cellH + cellH / 2 - gy
          const k = 1 - (dx * dx + dy * dy) / (LENS_RADIUS * LENS_RADIUS)
          if (!lensOn || k <= 0 || values[i] <= EMPTY) {
            grow[i] = 0
            continue
          }
          const target = k * k * k
          grow[i] += (target - grow[i]) * (reduceMotion ? 1 : GROW_EASE)
          if (Math.abs(target - grow[i]) > 0.01) busy = true
          else grow[i] = target
        }
      }
      return busy
    }

    const onFrame = () => {
      if (!ready || !visible || !finePointer) return false
      const rect = canvas.getBoundingClientRect()
      const x = pointer.x - rect.left
      const y = pointer.y - rect.top
      if (x === gx && y === gy && lensOn === pointer.arrow && !moving) return false
      gx = x
      gy = y
      lensOn = pointer.arrow
      const next = lightBox()
      const dirty = union(lit, next)
      lit = next
      if (!dirty) return false
      moving = updateLens(dirty)
      paintBox(dirty)
      return moving
    }

    const onTick = () => {
      if (!ready || !visible || reduceMotion) return
      prepare()
      const n = Math.max(1, Math.floor(values.length * 0.015))
      let repaint = false
      for (let k = 0; k < n; k++) {
        const i = Math.floor(Math.random() * values.length)
        if (values[i] <= EMPTY) continue
        chars[i] = pickChar(values[i])
        if (lit && contains(lit, i % cols, Math.floor(i / cols))) {
          repaint = true
          continue
        }
        ctx.clearRect((i % cols) * cellW, Math.floor(i / cols) * cellH, cellW + 0.5, cellH)
        paintCell(i)
      }
      if (repaint && lit && !moving) paintBox(lit)
    }

    const rebuild = () => {
      if (!started) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (disposed) return
        ready = sample()
        if (ready) {
          lit = null
          moving = false
          paintAll()
        }
      })
    }

    const start = async () => {
      started = true
      try {
        await document.fonts.load(font)
      } catch {
        /* falls back to the system monospace */
      }
      const source = (compact && compactSrc) || src
      if (source) {
        try {
          image = await loadImage(source)
        } catch {
          return
        }
      }
      if (disposed) return
      unsubscribe = subscribe({ tick: onTick, frame: onFrame }, !reduceMotion)
      rebuild()
    }

    const resizeObserver = new ResizeObserver(rebuild)
    resizeObserver.observe(wrap)
    // start loading a little before the art scrolls into view
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) start()
      },
      { rootMargin: "600px 0px" },
    )
    near.observe(wrap)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(wrap)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      unsubscribe?.()
      resizeObserver.disconnect()
      near.disconnect()
      io.disconnect()
    }
  }, [src, draw, baseCell, denseCell, compactCell, compactSrc, zoom, fit, focusX, focusY, low, high, gamma, intensity])

  return (
    <div
      ref={wrapRef}
      // the art is a picture: selecting text around it shouldn't paint a block over it
      className={`select-none ${className}`}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {/* zero size until drawn: the default 300px would overflow narrow wrappers */}
      <canvas ref={canvasRef} width={0} height={0} className="block" />
    </div>
  )
}
