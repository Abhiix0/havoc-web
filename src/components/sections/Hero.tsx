import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from '../motion/useReducedMotion'
import { createHeroGhostController, type GhostController } from '../motion/heroGhostController'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const artworkRef = useRef<SVGSVGElement>(null)
  const scrollLayerRef = useRef<SVGGElement>(null)
  const handoffGhostRef = useRef<SVGGElement>(null)
  const handoffTileRef = useRef<SVGGElement>(null)
  const glacierLayerRef = useRef<SVGGElement>(null)
  const tileGroupRef = useRef<SVGGElement>(null)
  const ghostBodyRef = useRef<SVGGElement>(null)
  const ghostEyesRef = useRef<SVGGElement>(null)
  const ghostEyelidsRef = useRef<SVGGElement>(null)
  const ghostRaysRef = useRef<SVGGElement>(null)
  const ghostHandRef = useRef<SVGGElement>(null)
  const handoffSeamRef = useRef<SVGPathElement>(null)
  const controllerRef = useRef<GhostController | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const section = sectionRef.current
    const media = mediaRef.current
    const artwork = artworkRef.current
    const tile = tileGroupRef.current
    const body = ghostBodyRef.current
    const eyes = ghostEyesRef.current
    const eyelids = ghostEyelidsRef.current
    const rays = ghostRaysRef.current
    const hand = ghostHandRef.current

    if (!section || !media || !artwork || !tile || !body || !eyes || !eyelids || !rays || !hand) return

    const controller = createHeroGhostController({
      container: media,
      artwork,
      tile,
      body,
      eyes,
      eyelids,
      rays,
      hand,
      reducedMotion,
    })
    controllerRef.current = controller

    if (reducedMotion) {
      gsap.set(tile, {
        x: 126,
        y: 18,
        rotation: 5,
        svgOrigin: '440 330',
      })
      return () => {
        controller.destroy()
        controllerRef.current = null
      }
    }

    const ctx = gsap.context(() => {
      // Coordinated ~1.65s ghost-driven breach discovery timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // State 01 setup: tile starts flush inside the stepped wall, ghost concealed behind it
      gsap.set(tile, { x: 0, y: 0, rotation: 0, svgOrigin: '440 330' })

      // 0–350ms: First headline line reveals ("Your code works.")
      tl.fromTo(
        '.hero__line:first-child .hero__line-inner',
        { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.35, clearProps: 'transform,opacity' },
        0,
      )

      // 180–550ms: Second headline line reveals ("But is it ready?")
      tl.fromTo(
        '.hero__line--accent .hero__line-inner',
        { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.37, clearProps: 'transform,opacity' },
        0.18,
      )

      // 250–700ms: Supporting copy & CTA group settle
      tl.fromTo(
        '.hero__support, .hero__actions',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, clearProps: 'transform,opacity' },
        0.25,
      )

      // 200–850ms: Glacier architectural structure assembles (appearing intact)
      tl.fromTo(
        '.hero-glacier-group, .hero-layer-tile',
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.56, stagger: 0.08, clearProps: 'opacity' },
        0.2,
      )
      tl.set('.hero-glacier-group', { clearProps: 'transform' }, 0.85)

      // Precision crosshairs & arc settle quietly
      tl.fromTo(
        '.hero-layer-guides',
        { opacity: 0 },
        { opacity: 1, duration: 0.42, clearProps: 'opacity' },
        0.38,
      )

      // 620–950ms (State 02 — The anomaly): As "But is it ready?" completes, Vermilion fault appears
      tl.fromTo(
        '.hero-fracture-stroke',
        { strokeDashoffset: 1, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 0.34, ease: 'power2.out' },
        0.62,
      )

      // 780–940ms: Concealed tile nudges outward under hidden pressure before the breach
      tl.to(
        tile,
        { x: 14, y: 3, rotation: 0.9, duration: 0.16, ease: 'power2.inOut', svgOrigin: '440 330' },
        0.78,
      )

      // 900–1,220ms (State 03 — The breach): Hand grips tile edge and pushes it open
      tl.fromTo(
        hand,
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.24, ease: 'power2.out', clearProps: 'opacity,transform' },
        0.88,
      )
      tl.to(
        tile,
        { x: 126, y: 18, rotation: 5, duration: 0.34, ease: 'power3.out', svgOrigin: '440 330' },
        0.92,
      )

      // 1,000–1,450ms: Ghost emerges through the exposed breach opening
      tl.fromTo(
        body,
        { y: 82, x: 16, opacity: 0 },
        { y: 0, x: 0, opacity: 1, duration: 0.45, ease: 'power3.out', clearProps: 'opacity' },
        1.0,
      )

      // 1,400–1,650ms (State 04 — Discovery): Ghost blinks and Vermilion expression marks appear
      tl.add(() => {
        controller.playBlink()
      }, 1.4)
      tl.fromTo(
        '.hero-ray',
        { scale: 0.4, opacity: 0, transformOrigin: 'bottom right' },
        { scale: 1, opacity: 1, duration: 0.22, stagger: 0.05, ease: 'power2.out', clearProps: 'opacity' },
        1.42,
      )

      // One scoped, reversible ScrollTrigger for breach-to-evidence handoff into Workspace
      if (scrollLayerRef.current && handoffSeamRef.current) {
        const handoffTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'bottom bottom',
            end: 'bottom top+=110',
            scrub: 0.45,
          },
        })
        handoffTl.to(scrollLayerRef.current, { y: 20, ease: 'none' }, 0)
        if (handoffGhostRef.current) {
          handoffTl.to(
            handoffGhostRef.current,
            { y: 24, x: 8, opacity: 0.35, ease: 'none' },
            0,
          )
        }
        if (handoffTileRef.current) {
          handoffTl.to(
            handoffTileRef.current,
            { x: -34, y: -4, rotation: -1.6, svgOrigin: '566 348', ease: 'none' },
            0,
          )
        }
        if (glacierLayerRef.current) {
          handoffTl.to(
            glacierLayerRef.current,
            { y: 12, opacity: 0.82, ease: 'none' },
            0,
          )
        }
        handoffTl.fromTo(
          handoffSeamRef.current,
          { strokeDashoffset: 0.65 },
          { strokeDashoffset: 0, ease: 'none' },
          0,
        )
      }
    }, section)

    return () => {
      ctx.revert()
      controller.destroy()
      controllerRef.current = null
    }
  }, [reducedMotion])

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
              <span>Get HAVOC</span>
              <svg className="btn__arrow btn__arrow--down" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M8 2.5v8.2m0 0L4.7 7.4M8 10.7l3.3-3.3M3 13.5h10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a className="btn btn--secondary" href="#workspace">
              <span>Explore product</span>
              <svg className="btn__arrow btn__arrow--right" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M3 8h9.5m0 0L8.8 4.3M12.5 8l-3.7 3.7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="hero__media" ref={mediaRef}>
          <div className="hero__stage">
            <svg
              ref={artworkRef}
              className="hero-art"
              viewBox="0 0 780 570"
              role="img"
              aria-label="HAVOC ghost mascot emerging from a stepped glacier-blue breach accented with vermilion fracture marks"
            >
              <defs>
                {/* Clips lower ghost body cleanly inside the dark breach opening while allowing head to emerge upward */}
                <clipPath id="breach-emergence-clip">
                  <path d="M250 110 H552 V418 L328 386 L250 374 Z" />
                </clipPath>
              </defs>

              <g ref={scrollLayerRef} className="hero-art__scroll-layer">
                {/* 1. BackgroundGeometry: Technical crosshairs and arc */}
                <g className="hero-layer-guides" aria-hidden="true">
                  <path
                    d="M446 218 A162 162 0 0 1 638 82"
                    fill="none"
                    stroke="#F2EBE3"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <line x1="636" y1="48" x2="636" y2="206" stroke="#F2EBE3" strokeOpacity="0.72" strokeWidth="1.4" />
                  <line x1="576" y1="114" x2="700" y2="114" stroke="#F2EBE3" strokeOpacity="0.72" strokeWidth="1.4" />
                  <line x1="184" y1="336" x2="348" y2="336" stroke="#F2EBE3" strokeOpacity="0.75" strokeWidth="1.4" />
                  <line x1="230" y1="296" x2="230" y2="376" stroke="#F2EBE3" strokeOpacity="0.75" strokeWidth="1.4" />
                </g>

                {/* 2. FixedGlacierSurface: 3 stepped architectural groups */}
                <g ref={glacierLayerRef} className="hero-layer-glacier">
                  {/* Group 1: Lower-left stepped base */}
                  <g className="hero-glacier-group hero-glacier-base">
                    <path
                      fill="#8BD4E3"
                      d="M42 570 L52 530 L96 530 L106 492 L152 492 L162 454 L208 454 L218 416 L264 416 L274 378 L340 378 L340 570 Z"
                    />
                    <polygon points="212,482 328,448 318,488 202,522" fill="#0C0E10" />
                  </g>

                  {/* Group 2: Mid wall hosting the concealed breach opening */}
                  <g className="hero-glacier-group hero-glacier-mid">
                    <path
                      fill="#8BD4E3"
                      d="M320 570 L320 338 L370 338 L380 298 L430 298 L440 258 L490 258 L500 218 L570 218 L570 570 Z"
                    />
                  </g>

                  {/* Group 3: Upper-right crown + vent cutout */}
                  <g className="hero-glacier-group hero-glacier-crown">
                    <path
                      fill="#8BD4E3"
                      d="M550 570 L550 180 L602 180 L612 138 L664 138 L674 96 L722 96 L732 54 L780 54 L780 570 Z"
                    />
                    <polygon points="560,210 644,186 636,220 552,244" fill="#0C0E10" />
                  </g>
                </g>

                {/* 3. BreachOpening: Dark architectural cavity + restrained Vermilion inner bevel */}
                <g className="hero-layer-breach">
                  <path
                    d="M348 338 L370 338 L380 298 L430 298 L440 258 L490 258 L500 240 L534 246 L518 412 L334 386 Z"
                    fill="#0C0E10"
                  />
                  <path
                    d="M348 338 L334 386 L354 389"
                    fill="none"
                    stroke="#E4543C"
                    strokeWidth="4.5"
                    strokeOpacity="0.9"
                    strokeLinejoin="miter"
                  />
                </g>

                {/* 4. VermilionFault: Jagged fracture along the breach rim */}
                <g className="hero-layer-fracture" aria-hidden="true">
                  <path
                    className="hero-fracture-stroke"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset="0"
                    d="M300 398 L314 358 L342 362 L356 306 L372 288"
                    fill="none"
                    stroke="#E4543C"
                    strokeWidth="12"
                    strokeLinejoin="miter"
                    strokeLinecap="butt"
                  />
                </g>

                {/* 5. GhostBody + GhostEyes: Clipped cleanly inside the breach opening */}
                <g clipPath="url(#breach-emergence-clip)">
                  <g ref={handoffGhostRef} className="hero-handoff-ghost">
                    <g ref={ghostBodyRef} className="hero-layer-ghost">
                    <path
                      d="M368 202c-22 20-18 56-10 86 7 26 16 62 28 96 6 16 25 32 42 18 16-14 23-30 42-22 16 6 26-6 42-22 18-16 26-30 23-52-3-28-30-50-48-74-18-24-40-50-72-50-18 0-34 6-47 20Z"
                      fill="#F2EBE3"
                      stroke="#0C0E10"
                      strokeWidth="10"
                      strokeLinejoin="round"
                    />

                    {/* Eyes with dampened pointer tracking + eyelids for blink */}
                    <g ref={ghostEyesRef} className="hero-ghost__eyes">
                      <ellipse
                        cx="388"
                        cy="256"
                        rx="9.5"
                        ry="18.5"
                        transform="rotate(-22 388 256)"
                        fill="#0C0E10"
                      />
                      <ellipse
                        cx="428"
                        cy="242"
                        rx="9.5"
                        ry="18.5"
                        transform="rotate(-22 428 242)"
                        fill="#0C0E10"
                      />
                      <g ref={ghostEyelidsRef} className="hero-ghost__eyelids">
                        <ellipse
                          cx="388"
                          cy="256"
                          rx="11"
                          ry="19.5"
                          transform="rotate(-22 388 256)"
                          fill="#F2EBE3"
                        />
                        <ellipse
                          cx="428"
                          cy="242"
                          rx="11"
                          ry="19.5"
                          transform="rotate(-22 428 242)"
                          fill="#F2EBE3"
                        />
                      </g>
                    </g>
                    </g>
                  </g>
                </g>

                {/* 6. ForegroundEdge: Crisp void rim along bottom breach lip */}
                <line
                  className="hero-layer-foreground-edge"
                  x1="324"
                  y1="388"
                  x2="528"
                  y2="419"
                  stroke="#0C0E10"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* 7. MovableGlacierTile + GhostHand: Stepped architectural tile pushed outward by the Ghost */}
                <g ref={handoffTileRef} className="hero-handoff-tile">
                  <g ref={tileGroupRef} className="hero-layer-tile">
                  {/* Restrained Vermilion underlayer edge on the torn left/bottom side */}
                  <path
                    className="hero-tile__underlayer"
                    d="M348 338 L334 386 L462 404"
                    fill="none"
                    stroke="#E4543C"
                    strokeWidth="6"
                    strokeLinejoin="miter"
                  />
                  {/* Main Glacier Blue architectural tile matching stepped wall geometry */}
                  <path
                    className="hero-tile__surface"
                    d="M348 338 L370 338 L380 298 L430 298 L440 258 L490 258 L500 240 L534 246 L518 412 L334 386 Z"
                    fill="#8BD4E3"
                    stroke="#0C0E10"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  {/* Subtle precision seam accent on tile face */}
                  <line
                    x1="380"
                    y1="298"
                    x2="372"
                    y2="342"
                    stroke="#0C0E10"
                    strokeOpacity="0.24"
                    strokeWidth="2"
                  />

                  {/* GhostHand anchored directly to the movable tile's left stepped edge */}
                  <g
                    ref={ghostHandRef}
                    className="hero-layer-hand"
                    fill="#F2EBE3"
                    stroke="#0C0E10"
                    strokeWidth="7.5"
                    strokeLinejoin="round"
                  >
                    <ellipse cx="388" cy="274" rx="19" ry="11" transform="rotate(-12 388 274)" />
                    <ellipse cx="393" cy="294" rx="20" ry="11" transform="rotate(-6 393 294)" />
                    <ellipse cx="388" cy="314" rx="18" ry="10.5" transform="rotate(4 388 314)" />
                  </g>
                  </g>
                </g>

                {/* 8. ExpressionMarks: Vermilion discovery marks */}
                <g ref={ghostRaysRef} className="hero-layer-rays" stroke="#E4543C" strokeWidth="7.5" strokeLinecap="round">
                  <line className="hero-ray" x1="340" y1="168" x2="318" y2="148" />
                  <line className="hero-ray" x1="366" y1="148" x2="354" y2="118" />
                  <line className="hero-ray" x1="396" y1="148" x2="402" y2="120" />
                </g>
              </g>
            </svg>

            {/* Scoped interactive button covering the Ghost + movable tile */}
            <button
              type="button"
              className="hero__ghost-hit"
              aria-label="Play HAVOC ghost peek"
              onMouseEnter={() => controllerRef.current?.setHovered(true)}
              onMouseLeave={() => controllerRef.current?.setHovered(false)}
              onFocus={() => controllerRef.current?.setHovered(true)}
              onBlur={() => controllerRef.current?.setHovered(false)}
              onClick={() => controllerRef.current?.triggerPeek()}
            />
            <div
              className="hero__tile-hit"
              aria-hidden="true"
              onMouseEnter={() => controllerRef.current?.setTileHovered(true)}
              onMouseLeave={() => controllerRef.current?.setTileHovered(false)}
              onClick={() => controllerRef.current?.triggerPeek()}
            />
          </div>
        </div>
      </div>

      {/* Responsive stepped fracture handoff into Workspace */}
      <div className="hero__handoff" aria-hidden="true">
        <svg viewBox="0 0 1440 28" preserveAspectRatio="none">
          <path d="M0 28H1440V0H1236V12H1180V22H0Z" fill="#0C0E10" />
          <path
            ref={handoffSeamRef}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="0"
            d="M1080 22H1180V12H1236V0H1312"
            fill="none"
            stroke="#E4543C"
            strokeWidth="3"
          />
        </svg>
      </div>
    </section>
  )
}
