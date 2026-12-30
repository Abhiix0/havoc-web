import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import gsap from 'gsap'
import { usePrefersReducedMotion } from '../motion/useReducedMotion'
import './Hero.css'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const artworkRef = useRef<SVGSVGElement>(null)
  const eyesRef = useRef<SVGGElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [ghostHovered, setGhostHovered] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        '.hero__line-inner',
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.09, clearProps: 'transform,opacity' },
        0,
      )
      tl.fromTo(
        '.hero__support, .hero__actions',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, clearProps: 'transform,opacity' },
        0.15,
      )
      tl.fromTo(
        '.hero-art__step',
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.04, clearProps: 'transform,opacity' },
        0.18,
      )
      tl.fromTo(
        '.hero-art__fracture',
        { opacity: 0, scaleY: 0.6, transformOrigin: 'bottom left' },
        { opacity: 1, scaleY: 1, duration: 0.35, clearProps: 'transform,opacity' },
        0.45,
      )
      tl.fromTo(
        '.hero-art__ghost',
        { opacity: 0, x: -24, y: 18 },
        { opacity: 1, x: 0, y: 0, duration: 0.5, clearProps: 'transform,opacity' },
        0.55,
      )
      tl.fromTo(
        '.hero-art__rays',
        { opacity: 0, scale: 0.7, transformOrigin: 'bottom right' },
        { opacity: 1, scale: 1, duration: 0.3, clearProps: 'transform,opacity' },
        0.78,
      )
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (reducedMotion || !artworkRef.current || !eyesRef.current) return
    const rect = artworkRef.current.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width - 0.52) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.56) * 2
    const dx = Math.max(-4.5, Math.min(4.5, nx * 4.5))
    const dy = Math.max(-3.5, Math.min(3.5, ny * 3.5))
    eyesRef.current.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`
  }

  function handlePointerLeave() {
    setGhostHovered(false)
    if (eyesRef.current) {
      eyesRef.current.style.transform = 'translate(0px, 0px)'
    }
  }

  return (
    <section
      ref={sectionRef}
      className="hero"
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-heading"
    >
      <div className="hero__inner container">
        <div className="hero__content">
          <h1 id="hero-heading" className="hero__headline">
            <span className="hero__line">
              <span className="hero__line-inner">Your code works.</span>
            </span>
            <span className="hero__line hero__line--accent">
              <span className="hero__line-inner">But is it ready?</span>
            </span>
          </h1>
          <p className="hero__support">Production readiness. Backed by evidence.</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#download">
              Get HAVOC
            </a>
            <a className="btn btn--secondary" href="#workspace">
              Explore product
            </a>
          </div>
        </div>

        <div
          className={`hero__media${ghostHovered ? ' hero__media--hovered' : ''}`}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <svg
            ref={artworkRef}
            className="hero-art"
            viewBox="0 0 760 560"
            role="img"
            aria-label="HAVOC ghost mascot emerging from a stepped glacier-blue breach accented with vermilion fracture marks"
          >
            {/* Precision dashed arc and crosshairs */}
            <g className="hero-art__guides" aria-hidden="true">
              <path
                d="M510 218 A150 150 0 0 1 655 96"
                fill="none"
                stroke="#F2EBE3"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <line x1="652" y1="68" x2="652" y2="210" stroke="#F2EBE3" strokeOpacity="0.72" strokeWidth="1.4" />
              <line x1="600" y1="126" x2="706" y2="126" stroke="#F2EBE3" strokeOpacity="0.72" strokeWidth="1.4" />
              <line x1="252" y1="342" x2="410" y2="342" stroke="#F2EBE3" strokeOpacity="0.75" strokeWidth="1.4" />
              <line x1="292" y1="306" x2="292" y2="378" stroke="#F2EBE3" strokeOpacity="0.75" strokeWidth="1.4" />
            </g>

            {/* Stepped glacier-blue architectural monolith */}
            <g className="hero-art__glacier">
              <path
                className="hero-art__step"
                fill="#8BD4E3"
                d="M110 560 L118 524 L158 524 L166 490 L208 490 L218 456 L258 456 L266 420 L310 420 L318 384 L362 384 L370 348 L416 348 L424 310 L470 310 L478 272 L526 272 L534 232 L582 232 L592 190 L638 190 L648 148 L692 148 L702 104 L742 104 L750 62 L760 62 L760 560 Z"
              />
              {/* Dark geometric cutout vents matching brand graphic */}
              <polygon
                className="hero-art__step"
                points="286,478 398,448 390,486 276,518"
                fill="#0C0E10"
              />
              <polygon
                className="hero-art__step"
                points="566,220 644,196 636,228 558,252"
                fill="#0C0E10"
              />
            </g>

            {/* Vermilion fracture accent seam */}
            <path
              className="hero-art__fracture"
              d="M358 394 L372 356 L402 362 L408 338 L420 296 L432 296 L418 360 L388 370 L376 402 Z"
              fill="#E4543C"
            />

            {/* Dark breach portal cut out of glacier wall */}
            <polygon
              className="hero-art__portal"
              points="402,258 594,282 572,424 388,396"
              fill="#0C0E10"
            />

            {/* Expressive Ghost mascot emerging from breach */}
            <g
              className="hero-art__ghost"
              onPointerEnter={() => setGhostHovered(true)}
              onPointerLeave={() => setGhostHovered(false)}
            >
              {/* Vermilion exclamation marks */}
              <g className="hero-art__rays" stroke="#E4543C" strokeWidth="7" strokeLinecap="round">
                <line x1="398" y1="186" x2="380" y2="168" />
                <line x1="422" y1="168" x2="412" y2="142" />
                <line x1="448" y1="168" x2="452" y2="144" />
              </g>

              {/* Ghost silhouette */}
              <path
                d="M424 220c-19 18-17 50-10 78 6 24 14 55 24 85 5 14 22 28 36 16 14-12 20-26 36-20 14 5 22-5 36-18 16-14 22-26 20-44-2-24-26-44-42-64-16-20-34-44-62-44-16 0-28 4-38 11Z"
                fill="#F2EBE3"
                stroke="#0C0E10"
                strokeWidth="9"
                strokeLinejoin="round"
              />

              {/* Ghost eyes with subtle desktop pointer tracking */}
              <g ref={eyesRef} className="hero-ghost__eyes">
                <ellipse
                  cx="438"
                  cy="266"
                  rx="8.5"
                  ry="16.5"
                  transform="rotate(-22 438 266)"
                  fill="#0C0E10"
                />
                <ellipse
                  cx="474"
                  cy="254"
                  rx="8.5"
                  ry="16.5"
                  transform="rotate(-22 474 254)"
                  fill="#0C0E10"
                />
              </g>

              {/* Gripping hand holding the breach edge */}
              <g fill="#F2EBE3" stroke="#0C0E10" strokeWidth="7" strokeLinejoin="round">
                <ellipse cx="566" cy="300" rx="18" ry="10.5" transform="rotate(-12 566 300)" />
                <ellipse cx="570" cy="318" rx="19" ry="10.5" transform="rotate(-6 570 318)" />
                <ellipse cx="566" cy="336" rx="17" ry="10" transform="rotate(4 566 336)" />
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* Stepped fracture handoff into Workspace */}
      <div className="hero__seam" aria-hidden="true">
        <svg viewBox="0 0 1440 24" preserveAspectRatio="none">
          <path d="M0 24H1440V0H1260V12H1210V20H0Z" fill="#0C0E10" />
          <path d="M1140 20H1210V12H1260V0H1310" fill="none" stroke="#E4543C" strokeWidth="2.5" />
        </svg>
      </div>
    </section>
  )
}
