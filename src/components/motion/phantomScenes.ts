import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export const scenes = [
  { id: 'top', ink: '#0c0e10', camera: [10, 0, 1, 0], light: 1 },
  { id: 'problem', ink: '#8bd4e3', camera: [-42, -5, 1.85, -7], light: .7 },
  { id: 'workspace', ink: '#14181c', camera: [17, 14, 1.38, 15], light: .37 },
  { id: 'mcp', ink: '#ecedef', camera: [-20, -19, 1.42, -15], light: .23 },
  { id: 'download', ink: '#8bd4e3', camera: [-25, 8, 1.55, -8], light: .44 },
  { id: 'footer', ink: '#0c0e10', camera: [11, 27, 1.32, 23], light: .15 },
] as const

export function worldTimeline(world: HTMLElement, compact: boolean) {
  const timeline = gsap.timeline({ paused: true, defaults: { duration: 1, ease: 'sine.inOut' } })
  const layers = Array.from(world.querySelectorAll('.phantom-world__plane'))
  const depth = [.38, .74, 1.16]
  const amount = compact ? .54 : 1

  scenes.forEach(({ ink, camera: [x, y, scale, rotation], light }, index) => {
    if (index > 0) timeline.to(world, { backgroundColor: ink }, index - 1)
    layers.forEach((layer, layerIndex) => {
      const rate = depth[layerIndex] * amount
      const pose = {
        xPercent: x * rate + (compact ? 11 : 0), yPercent: y * rate,
        scale: 1 + (scale - 1) * rate, rotation: rotation * rate,
        opacity: light * (compact ? .76 : 1),
      }
      if (index === 0) timeline.set(layer, pose, 0)
      else timeline.to(layer, pose, index - 1)
    })
  })
  const terrain = document.querySelectorAll('.landscape-depth')
  terrain.forEach((plane, index) => {
    const parallax = (index + 1) * (compact ? 1.4 : 3.7)
    timeline.fromTo(plane, { yPercent: parallax, xPercent: parallax * .25 },
      { yPercent: 0, xPercent: 0, immediateRender: false }, 3)
    timeline.to(plane, { yPercent: -parallax * .37, scale: 1.035 + index * .022 }, 4)
  })
  timeline.to('.workspace__receipt', {
    xPercent: compact ? 3 : 15, yPercent: compact ? 4 : -12, duration: .42,
  }, 2.58)
  timeline.fromTo('.problem__edge--outer', { x: 0 }, {
    x: compact ? -70 : -118, duration: .6, ease: 'none',
  }, 1.24)
  timeline.fromTo('.problem__edge--middle', { x: 0 }, {
    x: compact ? -42 : -75, duration: .6, ease: 'none',
  }, 1.24)
  timeline.fromTo('.problem__edge--inner', { x: 0 }, {
    x: compact ? -18 : -36, duration: .6, ease: 'none',
  }, 1.24)
  timeline.fromTo('.problem__highlights,.problem__terrain', { opacity: .36 }, {
    opacity: 1, duration: .27, ease: 'none',
  }, 1.48)
  timeline.fromTo('.problem__bug', { opacity: .3, scale: .88 }, {
    opacity: 1, scale: 1, transformOrigin: '1218px 346px', duration: .22, ease: 'none',
  }, 1.69)
  timeline.fromTo('.problem__cavity', { scale: 1 }, {
    scale: compact ? 2.1 : 2.45, xPercent: compact ? -26 : -31,
    transformOrigin: '100% 42%', duration: .3, ease: 'none',
  }, 1.83)
  timeline.fromTo('.mcp__bridge', { opacity: .25, yPercent: -14 },
    { opacity: .8, yPercent: 0, duration: .48, immediateRender: false }, 3.52)
  timeline.fromTo('.footer__baseline', { scaleX: .57, opacity: .12 },
    { scaleX: 1, opacity: .59, duration: .62, immediateRender: false }, 4.38)
  return timeline
}

export function connectDesktopScroll() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)').matches) return
  const lenis = new Lenis({ autoRaf: false, smoothWheel: true, lerp: .13 })
  let running = false
  let firstFrame = true

  const tick = (time: number) => {
    lenis.raf(time * 1000)
    if (firstFrame) {
      firstFrame = false
      return
    }
    if (lenis.isScrolling === 'smooth') return
    gsap.ticker.remove(tick)
    running = false
  }
  const wake = () => {
    if (running) return
    running = true
    firstFrame = true
    lenis.raf(gsap.ticker.time * 1000)
    gsap.ticker.add(tick)
  }
  const stop = () => {
    gsap.ticker.remove(tick)
    running = false
    lenis.stop()
    lenis.start()
  }
  lenis.on('virtual-scroll', wake)
  lenis.on('scroll', ScrollTrigger.update)
  document.addEventListener('visibilitychange', stop)
  return () => {
    document.removeEventListener('visibilitychange', stop)
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
