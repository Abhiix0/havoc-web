import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

type Pose = 'curious' | 'skeptical' | 'detective' | 'symbol' | 'heroic' | 'farewell'

export function GhostAnchor({ pose, className = '' }: { pose: Pose; className?: string }) {
  return (
    <span aria-hidden="true" className={`ghost-anchor ${className}`} data-ghost-pose={pose}>
      <Character pose={pose} />
    </span>
  )
}

function Character({ pose }: { pose?: Pose }) {
  return (
    <svg aria-hidden="true" className="journey-ghost" data-pose={pose} viewBox="0 0 260 190">
      <g className="journey-scarf journey-scarf-tail">
        <path d="M145 93c37 13 52-32 99-14-21 3-20 28-49 34-15 3-33-3-50-12Z" />
      </g>
      <path className="journey-body" d="M18 167c42-24 39-84 72-120 25-28 65-29 86-3 22 27 10 93 42 123-20 4-35-6-44-13-9 14-30 17-45 3-13 14-33 14-47 0-15 16-41 21-64 10Z" />
      <g className="journey-eyes">
        <ellipse cx="125" cy="73" rx="8" ry="14" transform="rotate(19 125 73)" />
        <ellipse className="journey-right-eye" cx="151" cy="77" rx="8" ry="14" transform="rotate(19 151 77)" />
      </g>
      <path className="journey-wink" d="m143 77 8-4 8 5" />
      <path className="journey-brows" d="m116 58 17 5m12 2 15-2" />
      <path className="journey-mouth" d="M126 91q8 9 18 0" />
      <path className="journey-frown" d="M126 97q7-7 13 0" />
      <g className="journey-lens" transform="rotate(26 192 72)">
        <path d="M192 78v45" />
        <circle cx="192" cy="61" r="23" />
        <circle cx="192" cy="61" r="16" />
      </g>
      <g className="journey-scarf">
        <path d="M61 113c36 7 68-25 120-22l3 16c-56 2-76 37-128 25Z" />
      </g>
      <g className="journey-hands">
        <ellipse cx="60" cy="137" rx="19" ry="13" transform="rotate(-13 60 137)" />
        <ellipse cx="174" cy="134" rx="17" ry="12" transform="rotate(16 174 134)" />
      </g>
    </svg>
  )
}

export function GhostJourney() {
  const layer = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = layer.current
    if (!root) return
    const anchorElements = Array.from(document.querySelectorAll<HTMLElement>('[data-ghost-pose]'))
    if (!anchorElements.length) return
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      let points: { x: number; y: number; width: number; stop: number; pose: string }[] = []
      const moveX = gsap.quickSetter(root, 'x', 'px')
      const moveY = gsap.quickSetter(root, 'y', 'px')
      const scale = gsap.quickSetter(root, 'scale')
      const rotate = gsap.quickSetter(root, 'rotation', 'deg')
      const ease = gsap.parseEase('power2.inOut')
      const svg = root.querySelector('svg')
      const measure = () => {
        const scroll = window.scrollY
        const max = ScrollTrigger.maxScroll(window)
        points = anchorElements.map((anchor, index) => {
          const rect = anchor.getBoundingClientRect()
          const y = rect.top + scroll
          return {
            x: rect.left, y, width: rect.width,
            stop: index === 0 ? 0 : Math.min(max, Math.max(0, y - innerHeight * 0.33)),
            pose: anchor.dataset.ghostPose ?? '',
          }
        })
      }
      const render = (scroll: number) => {
        const next = points.findIndex((point) => point.stop > scroll)
        const from = points[next < 0 ? points.length - 1 : Math.max(0, next - 1)]
        const to = points[next < 0 ? points.length - 1 : next]
        const progress = Math.min(1, Math.max(0, (scroll - from.stop) / Math.max(1, to.stop - from.stop)))
        const t = ease(gsap.utils.clamp(0, 1, (progress - 0.08) / 0.84))
        const arc = Math.sin(t * Math.PI)
        const x = gsap.utils.interpolate(from.x, to.x, t)
        const width = gsap.utils.interpolate(from.width, to.width, t)
        moveX(Math.min(innerWidth - width, x + arc * Math.min(64, innerWidth * 0.06)))
        moveY(gsap.utils.interpolate(from.y, to.y, t) - arc * Math.min(85, innerWidth * 0.08))
        scale(width / 260)
        const pose = t < 0.5 ? from.pose : to.pose
        rotate(arc * (innerWidth < 768 ? 4 : 12) - (pose === 'skeptical' ? 4 * (1 - arc) : 0))
        if (svg && svg.dataset.pose !== pose) svg.dataset.pose = pose
      }
      const trigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onRefresh: (self) => { measure(); render(self.scroll()) },
        onUpdate: (self) => { render(self.scroll()) },
      })
      const observer = new ResizeObserver(() => ScrollTrigger.refresh(true))
      observer.observe(document.body)
      let mounted = true
      void document.fonts?.ready.then(() => {
        if (mounted) ScrollTrigger.refresh()
      })
      root.dataset.active = ''
      return () => {
        mounted = false
        observer.disconnect()
        trigger.kill()
        delete root.dataset.active
      }
    })
    return () => media.revert()
  }, [])

  return (
    <div className="ghost-stage" aria-hidden="true">
      <div className="ghost-journey" ref={layer}><Character /></div>
    </div>
  )
}
