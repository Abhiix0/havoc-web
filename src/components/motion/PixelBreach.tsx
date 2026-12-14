import { useEffect, useRef } from 'react'
import './PixelBreach.css'

const sessionKey = 'havoc-pixel-breach-played'
const duration = 1320

type Point = [number, number]
type Shard = {
  path: Path2D
  box: [number, number, number, number]
  center: Point
  delay: number
  drift: Point
  angle: number
}

function hasPlayed() {
  try { return sessionStorage.getItem(sessionKey) === 'true' }
  catch { return false }
}

function fracture(width: number, height: number) {
  const columns = width < 720 ? 5 : 9
  const rows = 7
  const unitX = width / columns
  const unitY = height / rows
  const nodes: Point[][] = Array.from({ length: rows + 1 }, (_, y) =>
    Array.from({ length: columns + 1 }, (_, x) => [
      unitX * (x + (x > 0 && x < columns ? Math.sin(x * 8.23 + y * 2.1) * .28 : 0)),
      unitY * (y + (y > 0 && y < rows ? Math.cos(y * 7.17 + x * 1.8) * .27 : 0)),
    ]),
  )
  const shards: Shard[] = []
  function cut(a: Point, b: Point, c: Point) {
    const path = new Path2D()
    path.moveTo(...a); path.lineTo(...b); path.lineTo(...c); path.closePath()
    const left = Math.min(a[0], b[0], c[0])
    const top = Math.min(a[1], b[1], c[1])
    const center: Point = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]
    const distance = Math.hypot(center[0] / width - .55, center[1] / height - .52)
    const sign = center[0] / width > .48 ? 1 : -1
    shards.push({
      path, box: [left, top, Math.max(a[0], b[0], c[0]) - left, Math.max(a[1], b[1], c[1]) - top],
      center, delay: 300 + distance * 470,
      drift: [sign * (75 + distance * 195), (center[1] / height - .5) * 151],
      angle: sign * (.14 + distance * .35),
    })
  }
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const [a, b, c, d] = [nodes[y][x], nodes[y][x + 1], nodes[y + 1][x], nodes[y + 1][x + 1]]
      if ((x + y) % 2) { cut(a, b, c); cut(b, c, d) }
      else { cut(a, b, d); cut(a, c, d) }
    }
  }
  return shards
}

export function PixelBreach({ onComplete }: { onComplete: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const complete = () => {
      try { sessionStorage.setItem(sessionKey, 'true') } catch { /* Storage is optional. */ }
      onComplete()
    }
    if (hasPlayed() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      complete()
      return
    }
    const target = canvas.current
    let context: CanvasRenderingContext2D | null = null
    try { context = target?.getContext('2d') ?? null } catch { /* Graceful fallback. */ }
    if (!target || !context || typeof Path2D === 'undefined') {
      complete()
      return
    }
    const ink = context
    const buffer = document.createElement('canvas')
    const plate = buffer.getContext('2d')
    if (!plate) {
      complete()
      return
    }
    let width = 1, height = 1, ratio = 1
    let shards: Shard[] = []
    let frame = 0
    let running = false
    const prepare = () => {
      width = Math.max(1, innerWidth)
      height = Math.max(1, innerHeight)
      ratio = Math.min(1, 1200 / Math.max(width, height))
      target.width = buffer.width = Math.ceil(width * ratio)
      target.height = buffer.height = Math.ceil(height * ratio)
      ink.setTransform(ratio, 0, 0, ratio, 0, 0)
      plate.setTransform(ratio, 0, 0, ratio, 0, 0)
      plate.fillStyle = '#8bd4e3'
      plate.fillRect(0, 0, width, height)
      plate.fillStyle = '#0c0e10'
      plate.textAlign = 'center'
      plate.textBaseline = 'middle'
      const font = Math.min(352, Math.max(64, width * .18))
      plate.font = `900 ${font}px Fraunces, Georgia, serif`
      if ('letterSpacing' in plate) plate.letterSpacing = `${font * -.06}px`
      plate.fillText('HAVOC', width / 2, height / 2, width * .9)
      shards = fracture(width, height)
    }
    const start = performance.now()
    const draw = (now: number) => {
      const elapsed = now - start
      if (!running) {
        prepare()
        running = true
        target.dataset.fragmenting = ''
      }
      if (elapsed >= duration) {
        complete()
        return
      }
      ink.clearRect(0, 0, width, height)
      for (const { path, box: [x, y, w, h], center: [cx, cy], delay, drift, angle } of shards) {
        const raw = Math.max(0, (elapsed - delay) / 545)
        if (raw >= 1) continue
        const p = raw * raw
        const scale = 1 - .68 * p
        ink.save()
        ink.translate(cx + drift[0] * p, cy + drift[1] * p)
        ink.rotate(angle * p)
        ink.scale(scale, scale)
        ink.translate(-cx, -cy)
        ink.clip(path)
        ink.drawImage(buffer, x * ratio, y * ratio, w * ratio, h * ratio, x, y, w, h)
        ink.restore()
        if (raw < .42) {
          ink.save()
          ink.globalAlpha = Math.min(.32, (elapsed - 130) / 360) * (1 - raw * 2)
          ink.strokeStyle = '#304b55'
          ink.stroke(path)
          ink.restore()
        }
      }
      frame = requestAnimationFrame(draw)
    }
    const resize = () => { if (running) prepare() }
    window.addEventListener('resize', resize)
    const hold = window.setTimeout(() => { frame = requestAnimationFrame(draw) }, 175)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(hold)
      window.removeEventListener('resize', resize)
    }
  }, [onComplete])

  return (
    <div className="pixel-breach" role="presentation" aria-hidden="true">
      <canvas ref={canvas} className="pixel-breach__canvas" />
      <span className="pixel-breach__wordmark">HAVOC</span>
    </div>
  )
}
