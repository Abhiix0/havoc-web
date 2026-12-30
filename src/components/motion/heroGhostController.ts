import gsap from 'gsap'

export type GhostControllerOptions = {
  container: HTMLElement
  artwork: SVGSVGElement
  body: SVGGElement
  eyes: SVGGElement
  eyelids: SVGGElement
  rays: SVGGElement
  hand: SVGGElement
  reducedMotion: boolean
}

export type GhostController = {
  playBlink: () => gsap.core.Timeline | null
  setHovered: (hovered: boolean) => void
  triggerPeek: () => void
  destroy: () => void
}

export function createHeroGhostController({
  container,
  artwork,
  body,
  eyes,
  eyelids,
  rays,
  hand,
  reducedMotion,
}: GhostControllerOptions): GhostController {
  const isFinePointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: fine)').matches

  let cachedRect: DOMRect | null = null
  let currentX = 0
  let currentY = 0
  let targetX = 0
  let targetY = 0
  let rafId: number | null = null
  let isHovered = false
  let isPeeking = false
  let destroyed = false
  let blinkTimer: number | null = null
  let activePeek: gsap.core.Timeline | null = null
  let activeBlink: gsap.core.Timeline | null = null

  const MAX_DX = 4.6
  const MAX_DY = 3.4
  const LERP = 0.16
  const EPSILON = 0.04

  function stopRaf() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
      rafId = null
    }
  }

  function stepEyes() {
    if (destroyed) {
      rafId = null
      return
    }
    currentX += (targetX - currentX) * LERP
    currentY += (targetY - currentY) * LERP

    const settled =
      Math.abs(targetX - currentX) < EPSILON && Math.abs(targetY - currentY) < EPSILON

    if (settled) {
      currentX = targetX
      currentY = targetY
    }

    eyes.style.transform = `translate(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px)`

    if (!settled) {
      rafId = window.requestAnimationFrame(stepEyes)
    } else {
      rafId = null
    }
  }

  function ensureRaf() {
    if (rafId === null && !reducedMotion && !destroyed) {
      rafId = window.requestAnimationFrame(stepEyes)
    }
  }

  function updateRect() {
    cachedRect = artwork.getBoundingClientRect()
  }

  function handlePointerEnter() {
    if (!isFinePointer || reducedMotion) return
    updateRect()
  }

  function handlePointerMove(event: PointerEvent) {
    if (!isFinePointer || reducedMotion || isPeeking) return
    if (!cachedRect) updateRect()
    if (!cachedRect || cachedRect.width === 0 || cachedRect.height === 0) return

    const nx = ((event.clientX - cachedRect.left) / cachedRect.width - 0.48) * 2
    const ny = ((event.clientY - cachedRect.top) / cachedRect.height - 0.52) * 2
    targetX = Math.max(-MAX_DX, Math.min(MAX_DX, nx * MAX_DX))
    targetY = Math.max(-MAX_DY, Math.min(MAX_DY, ny * MAX_DY))
    ensureRaf()
  }

  function handlePointerLeave() {
    cachedRect = null
    targetX = 0
    targetY = 0
    ensureRaf()
    setHovered(false)
  }

  function handleResize() {
    cachedRect = null
  }

  function playBlink(): gsap.core.Timeline | null {
    if (reducedMotion || destroyed || isPeeking) return null
    activeBlink?.kill()
    const tl = gsap.timeline({
      onComplete: () => {
        if (activeBlink === tl) activeBlink = null
      },
    })
    tl.to(eyelids, {
      scaleY: 1,
      duration: 0.08,
      ease: 'power2.in',
      transformOrigin: 'center center',
    }).to(eyelids, {
      scaleY: 0,
      duration: 0.11,
      ease: 'power2.out',
      transformOrigin: 'center center',
    })
    activeBlink = tl
    return tl
  }

  function scheduleBlink() {
    if (reducedMotion || destroyed) return
    if (blinkTimer !== null) window.clearTimeout(blinkTimer)
    const delay = 4200 + Math.random() * 2400
    blinkTimer = window.setTimeout(() => {
      if (destroyed || document.hidden) {
        scheduleBlink()
        return
      }
      playBlink()
      scheduleBlink()
    }, delay)
  }

  function setHovered(hovered: boolean) {
    if (reducedMotion || destroyed || isPeeking || isHovered === hovered) return
    isHovered = hovered
    gsap.to(body, {
      x: hovered ? -6 : 0,
      y: hovered ? -8 : 0,
      rotation: hovered ? -2.2 : 0,
      transformOrigin: '50% 85%',
      duration: hovered ? 0.28 : 0.34,
      ease: 'power3.out',
      overwrite: 'auto',
    })
    gsap.to(rays, {
      scale: hovered ? 1.12 : 1,
      x: hovered ? -3 : 0,
      y: hovered ? -4 : 0,
      transformOrigin: 'bottom right',
      duration: hovered ? 0.24 : 0.3,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  function triggerPeek() {
    if (reducedMotion || destroyed || isPeeking) return
    isPeeking = true
    isHovered = false
    activePeek?.kill()

    // Reset eyes cleanly during peek
    targetX = 0
    targetY = 0
    ensureRaf()

    const tl = gsap.timeline({
      onComplete: () => {
        isPeeking = false
        activePeek = null
      },
    })

    // Hand tightens slightly on the rim while body ducks down into the breach
    tl.to(rays, {
      scale: 0.65,
      opacity: 0,
      duration: 0.14,
      ease: 'power2.in',
      transformOrigin: 'bottom right',
    }, 0)
    tl.to(body, {
      x: 24,
      y: 78,
      rotation: 6,
      duration: 0.2,
      ease: 'power2.in',
      transformOrigin: '50% 85%',
    }, 0.02)
    tl.to(hand, {
      x: -2,
      duration: 0.14,
      ease: 'power2.out',
      yoyo: true,
      repeat: 1,
    }, 0.08)
    // Pop back out into resting pose with crisp blink
    tl.to(body, {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 0.34,
      ease: 'power3.out',
      transformOrigin: '50% 85%',
    }, 0.28)
    tl.to(rays, {
      scale: 1,
      opacity: 1,
      duration: 0.22,
      ease: 'power2.out',
      transformOrigin: 'bottom right',
    }, 0.44)

    activePeek = tl
  }

  function handleVisibilityChange() {
    if (document.hidden && blinkTimer !== null) {
      window.clearTimeout(blinkTimer)
      blinkTimer = null
    } else if (!document.hidden && !reducedMotion && !destroyed) {
      scheduleBlink()
    }
  }

  // Initialize eyelids closed state (hidden)
  gsap.set(eyelids, { scaleY: 0, transformOrigin: 'center center' })

  if (!reducedMotion && isFinePointer) {
    container.addEventListener('pointerenter', handlePointerEnter)
    container.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerleave', handlePointerLeave)
    window.addEventListener('resize', handleResize, { passive: true })
  }

  if (!reducedMotion) {
    document.addEventListener('visibilitychange', handleVisibilityChange)
    scheduleBlink()
  }

  return {
    playBlink,
    setHovered,
    triggerPeek,
    destroy() {
      destroyed = true
      stopRaf()
      if (blinkTimer !== null) {
        window.clearTimeout(blinkTimer)
        blinkTimer = null
      }
      activePeek?.kill()
      activeBlink?.kill()
      container.removeEventListener('pointerenter', handlePointerEnter)
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    },
  }
}
