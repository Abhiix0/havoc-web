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
      const cellSize = width < 768 ? 24 : 32
      let cells: Cell[] = []

      const buildCells = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
        canvas.width = Math.floor(width * dpr)
        canvas.height = Math.floor(height * dpr)
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        context.setTransform(dpr, 0, 0, dpr, 0, 0)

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

      const resize = () => {
        width = window.innerWidth
        height = window.innerHeight
        buildCells()
      }

      buildCells()
      window.addEventListener('resize', resize)

      const start = performance.now()
      const duration = 1450

      const draw = (now: number) => {
        if (disposed) return

        const elapsed = now - start
        context.clearRect(0, 0, width, height)
        for (const cell of cells) {
          const age = elapsed - cell.delay
          if (age < 0) {
            context.fillStyle = '#8BD4E3'
            context.fillRect(cell.x, cell.y, cell.size, cell.size)
            continue
          }

          const progress = Math.min(1, age / 520)
          if (progress < 1) {
            context.fillStyle = '#8BD4E3'
            context.fillRect(
              cell.x + cell.driftX * progress,
              cell.y + cell.driftY * progress,
              cell.size * (1 - progress * 0.35),
              cell.size * (1 - progress * 0.35),
            )
          }
        }

        if (elapsed < 560) {
          context.globalAlpha = 1 - Math.max(0, elapsed - 320) / 240
          context.fillStyle = '#0C0E10'
          context.font = `900 ${Math.max(64, width * 0.18)}px Fraunces, Georgia, serif`
          context.textAlign = 'center'
          context.textBaseline = 'middle'
          context.fillText('HAVOC', width / 2, height / 2)
          context.globalAlpha = 1
        }

        if (elapsed < duration) {
          frame = requestAnimationFrame(draw)
        } else {
          window.removeEventListener('resize', resize)
          complete()
        }
      }

      frame = requestAnimationFrame(draw)

      return () => {
        disposed = true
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
    </div>
  )
}
