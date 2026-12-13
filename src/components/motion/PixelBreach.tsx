import { useEffect, useRef } from 'react'
import './PixelBreach.css'

const SESSION_KEY = 'havoc-pixel-breach-played'

type PixelBreachProps = {
  onComplete: () => void
}

type Cell = {
  x: number
  y: number
  size: number
  delay: number
  driftX: number
  driftY: number
}

function readSessionFlag() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === 'true'
  } catch {
    return false
  }
}

function writeSessionFlag() {
  try {
    sessionStorage.setItem(SESSION_KEY, 'true')
  } catch {
    // Storage is optional; the animation can still complete.
  }
}

export function PixelBreach({ onComplete }: PixelBreachProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let frame = 0
    let hold = 0
    let disposed = false
    let completed = false

    const complete = () => {
      if (completed) return
      completed = true
      writeSessionFlag()
      onComplete()
    }

    try {
      if (readSessionFlag()) {
        complete()
        return
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        complete()
        return
      }

      const canvas = canvasRef.current
      if (!canvas) {
        complete()
        return
      }

      const context = canvas.getContext('2d')
      if (!context) {
        complete()
        return
      }

      let width = window.innerWidth
      let height = window.innerHeight
      const title = document.createElement('canvas')
      const ink = title.getContext('2d')
      let titleX = 0
      let titleY = 0
      let fragmenting = false
      let cells: Cell[] = []

      const buildCells = () => {
        const raster = Math.min(1, 1440 / Math.max(width, height))
        canvas.width = Math.round(width * raster)
        canvas.height = Math.round(height * raster)
        context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`

        const cellSize = width < 768 ? 32 : 40
        cells = []
        for (let y = 0; y < height + cellSize; y += cellSize) {
          for (let x = 0; x < width + cellSize; x += cellSize) {
            const distance = Math.abs(x - width * 0.42) + Math.abs(y - height * 0.5)
            const irregularity = ((x * 13 + y * 7) % 101) * 2.1
            cells.push({
              x,
              y,
              size: cellSize,
              delay: Math.min(920, 310 + distance * 0.30 + irregularity),
              driftX: (x < width * 0.42 ? -1 : 1) * 16,
              driftY: (y < height * 0.5 ? -1 : 1) * 10,
            })
          }
        }
      }

      const cacheTitle = () => {
        if (!ink) return
        const fontSize = Math.min(352, Math.max(64, width * .18))
        ink.font = `900 ${fontSize}px Fraunces, Georgia, serif`
        title.width = Math.ceil(ink.measureText('HAVOC').width + 12)
        title.height = Math.ceil(fontSize * 1.25)
        titleX = Math.round((width - title.width) / 2)
        titleY = Math.round((height - title.height) / 2)
        ink.font = `900 ${fontSize}px Fraunces, Georgia, serif`
        ink.fillStyle = '#0c0e10'
        ink.textAlign = 'center'
        ink.textBaseline = 'middle'
        ink.fillText('HAVOC', title.width / 2, title.height / 2)
      }

      const resize = () => {
        width = window.innerWidth
        height = window.innerHeight
        buildCells()
        if (fragmenting) cacheTitle()
        else {
          context.fillStyle = '#8BD4E3'
          context.fillRect(0, 0, width, height)
        }
      }

      buildCells()
      window.addEventListener('resize', resize)

      const start = performance.now()
      const duration = 1320

      const draw = (now: number) => {
        if (disposed) return

        const elapsed = now - start
        if (elapsed > 0 && !fragmenting) {
          cacheTitle()
          fragmenting = true
          canvas.dataset.fragmenting = ''
        }
        context.clearRect(0, 0, width, height)
        context.fillStyle = '#8BD4E3'
        if (!fragmenting) {
          context.fillRect(0, 0, width, height)
        } else for (const cell of cells) {
          const progress = Math.max(0, (elapsed - cell.delay) / 390)
          if (progress >= 1) continue

          const x = cell.x + cell.driftX * progress
          const y = cell.y + cell.driftY * progress
          const scale = 1 - progress * .45
          context.fillRect(x, y, cell.size * scale, cell.size * scale)
          const left = Math.max(cell.x, titleX)
          const top = Math.max(cell.y, titleY)
          const right = Math.min(cell.x + cell.size, titleX + title.width)
          const bottom = Math.min(cell.y + cell.size, titleY + title.height)
          if (ink && left < right && top < bottom) {
            context.drawImage(title, left - titleX, top - titleY, right - left, bottom - top,
              x + (left - cell.x) * scale, y + (top - cell.y) * scale,
              (right - left) * scale, (bottom - top) * scale)
          }
        }

        if (elapsed === 0) {
          hold = window.setTimeout(() => { frame = requestAnimationFrame(draw) }, 300)
        } else if (elapsed < duration) {
          frame = requestAnimationFrame(draw)
        } else {
          window.removeEventListener('resize', resize)
          complete()
        }
      }

      draw(start)

      return () => {
        disposed = true
        window.clearTimeout(hold)
        cancelAnimationFrame(frame)
        window.removeEventListener('resize', resize)
      }
    } catch {
      complete()
    }
  }, [onComplete])

  return (
    <div className="pixel-breach" role="presentation" aria-hidden="true">
      <canvas ref={canvasRef} className="pixel-breach__canvas" />
      <span className="pixel-breach__wordmark">HAVOC</span>
    </div>
  )
}
