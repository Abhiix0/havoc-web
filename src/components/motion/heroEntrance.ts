import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'

export function heroEntrance() {
  const hero = document.getElementById('top')
  const heading = hero?.querySelector('h1')
  const object = hero?.querySelector('.hero__spatial')
  if (!hero || !heading || !object) return
  gsap.registerPlugin(SplitText)
  const context = gsap.context(() => {
    if (window.scrollY < 80) {
      const words = SplitText.create(heading, { type: 'lines', mask: 'lines', linesClass: 'hero-line' })
      gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => words.revert() })
        .from(words.lines, { yPercent: 142, duration: .54, stagger: .09 }, 0)
        .from('.hero__support', { y: 11, opacity: .24, duration: .33, clearProps: 'opacity,transform' }, .24)
        .from(object, { x: 23, y: 34, rotationY: -22, duration: .65, clearProps: 'transform' }, .07)
    }
  }, hero)
  const query = matchMedia('(hover:hover) and (pointer:fine) and (min-width:980px)')
  const tiltX = gsap.quickTo(object, 'rotationX', { duration: .43, ease: 'power2.out' })
  const tiltY = gsap.quickTo(object, 'rotationY', { duration: .43, ease: 'power2.out' })
  const move = (event: PointerEvent) => {
    if (!query.matches || event.pointerType === 'touch') return
    tiltX((.5 - event.clientY / innerHeight) * 5)
    tiltY(-11 + (event.clientX / innerWidth - .5) * 7)
  }
  const reset = () => {
    if (!query.matches) return
    tiltX(0)
    tiltY(-11)
  }
  hero.addEventListener('pointermove', move, { passive: true })
  hero.addEventListener('pointerleave', reset)
  return () => {
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerleave', reset)
    tiltX.tween.kill()
    tiltY.tween.kill()
    context.revert()
    gsap.set(object, { clearProps: 'transform' })
  }
}
