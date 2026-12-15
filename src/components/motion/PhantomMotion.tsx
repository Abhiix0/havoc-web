import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { heroEntrance } from './heroEntrance'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin'
import { connectDesktopScroll, scenes, worldTimeline } from './phantomScenes'

import { GhostCharacter, GhostForegroundHands } from './GhostCharacter'
import { clamp, mix, poses, routes, windowProgress } from './ghostRoutes'

export function PhantomMotion() {
  const layer = useRef<HTMLDivElement>(null)
  const foreground = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = layer.current
    const hands = foreground.current
    if (!root || !hands) return
    const anchorElements = Array.from(document.querySelectorAll<HTMLElement>('[data-ghost-pose]'))
    if (!anchorElements.length) return
    const sections = scenes.map(({ id }) => document.getElementById(id))
    const world = document.querySelector<HTMLElement>('[data-phantom-world]')
    if (!world) return
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, MorphSVGPlugin)
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      let points: { x: number; y: number; width: number; stop: number; pose: string }[] = []
      const svg = root.querySelector('svg')
      let paths: ReturnType<typeof MotionPathPlugin.stringToRawPath>[] = []
      let sceneStops: number[] = []
      let stage = worldTimeline(world, innerWidth < 900)
      const body = svg?.querySelector<SVGPathElement>('.journey-body')
      const morph = body ? gsap.to(body, {
        morphSVG: 'M18 167C43 149 52 69 82 43 108 19 148 18 174 44 195 69 185 139 218 167 199 171 182 168 171 159 158 171 142 170 129 159 114 172 98 170 82 159 63 173 40 174 18 167Z',
        paused: true,
        ease: 'none',
      }) : null
      const mediaQuery = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)')
      let disconnect = connectDesktopScroll()
      const syncInput = () => {
        disconnect?.()
        disconnect = connectDesktopScroll()
      }
      mediaQuery.addEventListener('change', syncInput)
      const releaseHero = heroEntrance()
      const light = '#ecedef'
      const dark = '#0c0e10'
      const bodyColor = gsap.utils.interpolate(light, dark)
      let viewport = innerWidth
      let lastScroll = -1
      let lastSample = ''
      const measure = () => {
        if ((viewport < 900) !== (innerWidth < 900)) {
          stage.revert()
          stage = worldTimeline(world, innerWidth < 900)
        }
        viewport = innerWidth
        lastScroll = -1
        lastSample = ''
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
        sceneStops = sections.map((section, index) => index === 0 ? 0 : index === sections.length - 1 ? max :
          Math.min(max, Math.max(0, (section?.getBoundingClientRect().top ?? 0) + scroll - innerHeight * .24)))
        const compact = viewport < 900 ? .38 : 1
        paths = routes.map((route, index) => {
          const from = points[index]
          const to = points[index + 1]
          const dy = to.y - from.y
          const skirtHeadline = viewport < 900 && from.pose === 'symbol'
          const exit = skirtHeadline ? viewport * .29 : route.exit * compact
          const entry = skirtHeadline ? viewport * .26 : route.entry * compact
          return MotionPathPlugin.cacheRawPathMeasurements(MotionPathPlugin.stringToRawPath(
            `M${from.x},${from.y} C${from.x + exit},${from.y + dy * .24 - route.lift * compact} ${to.x + entry},${to.y - dy * .24 + route.lift * compact * .27} ${to.x},${to.y}`,
          ))
        })
      }
      const render = (scroll: number) => {
        if (scroll === lastScroll || points.length !== poses.length) return
        lastScroll = scroll
        const boundary = sceneStops.findIndex((stop) => stop > scroll)
        const sceneIndex = boundary < 0 ? scenes.length - 2 : Math.max(0, boundary - 1)
        const sceneProgress = clamp((scroll - sceneStops[sceneIndex]) /
          Math.max(1, sceneStops[sceneIndex + 1] - sceneStops[sceneIndex]))
        stage.time(sceneIndex + sceneProgress)
        const scene = scenes[sceneIndex + (sceneProgress > .5 ? 1 : 0)].id
        if (world.dataset.scene !== scene) world.dataset.scene = scene
        const next = points.findIndex((point) => point.stop > scroll)
        const index = next < 0 ? routes.length - 1 : Math.max(0, next - 1)
        const from = points[index]
        const to = points[index + 1]
        const route = routes[index]
        const compact = viewport < 900 ? .38 : 1
        const progress = clamp((scroll - from.stop) / Math.max(1, to.stop - from.stop))
        const arrival = sections[progress > .55 ? index + 1 : index]
        if (arrival && !arrival.hasAttribute('data-ghost-arrival')) arrival.setAttribute('data-ghost-arrival', '')
        const travel = windowProgress(progress, route.release, 1 - route.settle)
        const shape = windowProgress(progress, route.change[0], route.change[1])
        let scaleProgress = travel
        if (from.pose === 'detective') scaleProgress = windowProgress(progress, .08, .7)
        if (from.pose === 'symbol' && viewport < 900) scaleProgress = windowProgress(progress, .40, .84)
        const sample = `${index}:${travel}:${shape}:${scaleProgress}`
        if (sample === lastSample) return
        lastSample = sample
        const width = mix(from.width, to.width, scaleProgress)
        const point = MotionPathPlugin.getPositionOnPath(paths[index], travel)
        const x = Math.min(viewport - width, Math.max(0, point.x))
        const y = point.y
        const float = Math.sin(Math.PI * travel)
        const angle = float * route.angle * compact - 4 * (index === 0 ? shape : index === 1 ? 1 - shape : 0)
        const transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(${width / 260}) scaleY(${1 + float * .045})`
        const pose = shape < .5 ? from.pose : to.pose
        root.style.transform = transform
        const channel = (name: typeof poses[number]) =>
          (from.pose === name ? 1 - shape : 0) + (to.pose === name ? shape : 0)
        const symbol = channel('symbol')
        morph?.progress(symbol)
        const farewell = channel('farewell')
        const scarf = channel('heroic') + farewell
        const grip = Math.max(channel('curious'), farewell)
        const wink = windowProgress(farewell, .82, 1)
        if (svg) {
          if (svg.dataset.pose !== pose) svg.dataset.pose = pose
          svg.style.setProperty('--ghost-body', bodyColor(symbol))
          svg.style.setProperty('--ghost-eye', bodyColor(1 - symbol))
          svg.style.setProperty('--ghost-doubt', String(channel('skeptical')))
          svg.style.setProperty('--ghost-lens', String(channel('detective')))
          svg.style.setProperty('--ghost-scarf', String(scarf))
          svg.style.setProperty('--ghost-tail-turn', `${(1 - scarf) * 26}deg`)
          svg.style.setProperty('--ghost-wink', String(wink))
          svg.style.setProperty('--ghost-hand-opacity', String((1 - symbol) * (1 - farewell)))
          svg.style.setProperty('--ghost-hand-drop', `${(1 - grip) * float * 13}px`)
          svg.style.setProperty('--ghost-mask', `${grip * 27}%`)
        }
        hands.hidden = farewell === 0
        if (!hands.hidden) {
          hands.style.transform = transform
          hands.style.opacity = String(farewell)
        }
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
        mediaQuery.removeEventListener('change', syncInput)
        disconnect?.()
        releaseHero?.()
        stage.revert()
        morph?.revert()
        delete world.dataset.scene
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
