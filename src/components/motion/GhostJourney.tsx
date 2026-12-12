import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { GhostCharacter, GhostForegroundHands } from './GhostCharacter'

export function GhostJourney() {
  const layer = useRef<HTMLDivElement>(null)
  const foreground = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = layer.current
    const hands = foreground.current
    if (!root || !hands) return
    const anchorElements = Array.from(document.querySelectorAll<HTMLElement>('[data-ghost-pose]'))
    if (!anchorElements.length) return
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      let points: { x: number; y: number; width: number; stop: number; pose: string }[] = []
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
        const width = gsap.utils.interpolate(from.width, to.width, t)
        const x = Math.min(innerWidth - width, gsap.utils.interpolate(from.x, to.x, t) + arc * Math.min(64, innerWidth * 0.06))
        const y = gsap.utils.interpolate(from.y, to.y, t) - arc * Math.min(85, innerWidth * 0.08)
        const pose = t < 0.5 ? from.pose : to.pose
        const angle = arc * (innerWidth < 768 ? 4 : 12) - (pose === 'skeptical' ? 4 * (1 - arc) : 0)
        const transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(${width / 260})`
        root.style.transform = transform
        if (svg && svg.dataset.pose !== pose) svg.dataset.pose = pose
        hands.hidden = pose !== 'farewell'
        if (!hands.hidden) hands.style.transform = transform
      }
      const trigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onRefresh: (self) => { measure(); render(self.scroll()) },
        onUpdate: (self) => { render(self.scroll()) },
      })
      let previousSize = document.body.getBoundingClientRect()
      const observer = new ResizeObserver(([entry]) => {
        const size = entry.contentRect
        if (size.width === previousSize.width && size.height === previousSize.height) return
        previousSize = size
        ScrollTrigger.refresh(true)
      })
      observer.observe(document.body)
      let mounted = true
      if (document.fonts?.status === 'loading') {
        void document.fonts.ready.then(() => {
          if (mounted) ScrollTrigger.refresh(true)
        })
      }
      root.dataset.active = ''
      return () => {
        mounted = false
        observer.disconnect()
        trigger.kill()
        delete root.dataset.active
        hands.hidden = true
      }
    })
    return () => media.revert()
  }, [])

  return (
    <div className="ghost-stage" aria-hidden="true">
      <div className="ghost-journey" ref={layer}><GhostCharacter /></div>
      <div className="ghost-journey__hands" ref={foreground} hidden><GhostForegroundHands /></div>
    </div>
  )
}
