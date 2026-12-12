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

export function PixelBreach({ onComplete }: PixelBreachProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let frame = 0
    let disposed = false

    try {
      if (sessionStorage.getItem(SESSION_KEY) === 'true') {
        onComplete()
        return
      }

      sessionStorage.setItem(SESSION_KEY, 'true')

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onComplete()
        return
      }

      const canvas = canvasRef.current
      if (!canvas) {
        onComplete()
        return
      }

      const context = canvas.getContext('2d')
      if (!context) {
        onComplete()
        return
      }

      let width = window.innerWidth
      let height = window.innerHeight
      const cellSize = width < 768 ? 24 : 32
      let cells: Cell[] = []

      const buildCells = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = Math.floor(width * dpr)
        canvas.height = Math.floor(height * dpr)
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        context.setTransform(dpr, 0, 0, dpr, 0, 0)

        cells = []
        for (let y = 0; y < height + cellSize; y += cellSize) {
          for (let x = 0; x < width + cellSize; x += cellSize) {
            const distance = Math.abs(x - width * 0.42) + Math.abs(y - height * 0.5)
            const irregularity = Math.random() * 620
            cells.push({
              x,
              y,
              size: cellSize,
              delay: Math.min(900, distance * 0.36 + irregularity),
              driftX: (Math.random() - 0.5) * 30,
              driftY: (Math.random() - 0.5) * 42,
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
        context.fillStyle = '#8BD4E3'
        context.fillRect(0, 0, width, height)

        context.fillStyle = '#ECEDEF'
        context.font = `700 ${Math.max(42, Math.min(110, width * 0.08))}px Fraunces, Georgia, serif`
        context.textAlign = 'center'
        context.textBaseline = 'middle'
        context.fillText('HAVOC', width / 2, height / 2)

        for (const cell of cells) {
          const age = elapsed - cell.delay
          if (age < 0) {
            context.fillStyle = '#8BD4E3'
            context.fillRect(cell.x, cell.y, cell.size, cell.size)
            continue
          }

          const progress = Math.min(1, age / 380)
          if (progress >= 1) continue

          context.fillStyle = `rgba(236, 237, 239, ${1 - progress})`
          context.fillRect(
            cell.x + cell.driftX * progress,
            cell.y + cell.driftY * progress,
            cell.size,
            cell.size,
          )
        }

        if (elapsed < duration) {
          frame = requestAnimationFrame(draw)
        } else {
          window.removeEventListener('resize', resize)
          onComplete()
        }
      }

      frame = requestAnimationFrame(draw)

      return () => {
        disposed = true
        cancelAnimationFrame(frame)
        window.removeEventListener('resize', resize)
      }
    } catch {
      onComplete()
    }
  }, [onComplete])

  return (
    <div className="pixel-breach" role="presentation" aria-hidden="true">
      <canvas ref={canvasRef} className="pixel-breach__canvas" />
    </div>
  )
}
