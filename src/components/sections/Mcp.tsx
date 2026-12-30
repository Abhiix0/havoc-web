import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { product } from '../../config/product'
import { Ghost } from '../ui/Ghost'
import { usePrefersReducedMotion } from '../motion/useReducedMotion'
import './Mcp.css'

export function Mcp() {
  const sectionRef = useRef<HTMLElement>(null)
  const diagramRef = useRef<HTMLDivElement>(null)
  const hasPlayedRef = useRef(false)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [hasPlayed, setHasPlayed] = useState(false)

  const mcpSetupUrl = product.distribution.mcpSetupUrl

  const playSequence = useCallback(() => {
    const diagram = diagramRef.current
    if (!diagram || reducedMotion) return

    timelineRef.current?.kill()

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: () => setHasPlayed(true),
    })

    // Highlight request arrow 1: Agent -> HAVOC MCP
    tl.fromTo(
      diagram.querySelectorAll('.mcp-signal--req1'),
      { strokeDashoffset: 1, opacity: 1 },
      { strokeDashoffset: 0, duration: 0.45 },
      0,
    )
    // Emphasize HAVOC MCP node
    tl.fromTo(
      diagram.querySelector('.mcp-node--havoc'),
      { scale: 1 },
      { scale: 1.045, duration: 0.28, yoyo: true, repeat: 1, ease: 'power2.out' },
      0.38,
    )
    // Highlight request arrow 2: HAVOC MCP -> Repository
    tl.fromTo(
      diagram.querySelectorAll('.mcp-signal--req2'),
      { strokeDashoffset: 1, opacity: 1 },
      { strokeDashoffset: 0, duration: 0.45 },
      0.72,
    )
    // Brief return inspection pulse from Repository back to HAVOC MCP
    tl.fromTo(
      diagram.querySelectorAll('.mcp-signal--inspect'),
      { strokeDashoffset: 1, opacity: 1 },
      { strokeDashoffset: 0, duration: 0.35 },
      1.16,
    )
    // Vermilion evidence signal returns from HAVOC MCP back to AI coding agent
    tl.fromTo(
      diagram.querySelectorAll('.mcp-signal--evidence'),
      { strokeDashoffset: 1, opacity: 1 },
      { strokeDashoffset: 0, duration: 0.72, ease: 'power2.out' },
      1.45,
    )
    // Subtle pulse on AI coding agent receiving evidence
    tl.fromTo(
      diagram.querySelector('.mcp-node--agent'),
      { scale: 1 },
      { scale: 1.03, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' },
      2.05,
    )

    timelineRef.current = tl
  }, [reducedMotion])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion || hasPlayedRef.current || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasPlayedRef.current) return
        hasPlayedRef.current = true
        playSequence()
        observer.disconnect()
      },
      { threshold: 0.3 },
    )

    observer.observe(section)
    return () => {
      observer.disconnect()
      timelineRef.current?.kill()
    }
  }, [playSequence, reducedMotion])

  return (
    <section
      ref={sectionRef}
      className="mcp"
      id="mcp"
      tabIndex={-1}
      aria-labelledby="mcp-heading"
    >
      <div className="container mcp__inner">
        <div className="mcp__copy">
          <h2 id="mcp-heading" className="mcp__title">
            Your agent builds.
            <br />
            <em>HAVOC challenges it.</em>
          </h2>
          <p className="mcp__subtitle">Evidence, not another completion report.</p>
          <div className="mcp__actions">
            {mcpSetupUrl ? (
              <a className="mcp__link" href={mcpSetupUrl} rel="noreferrer">
                Explore MCP setup <span aria-hidden="true">→</span>
              </a>
            ) : (
              <span className="mcp__note">MCP setup documentation pending publication.</span>
            )}
            {!reducedMotion && hasPlayed && (
              <button
                type="button"
                className="mcp__replay"
                onClick={playSequence}
              >
                Replay signal <span aria-hidden="true">↻</span>
              </button>
            )}
          </div>
        </div>

        <figure className="mcp__figure" aria-label="Conceptual MCP verification loop diagram">
          <div className="mcp__diagram-wrap" ref={diagramRef}>
            {/* Desktop horizontal SVG diagram */}
            <svg
              className="mcp-svg mcp-svg--desktop"
              viewBox="0 0 640 232"
              role="img"
              aria-label="Conceptual workflow: AI coding agent sends a request to HAVOC MCP, which investigates the Repository and returns verification Evidence back to the AI coding agent."
            >
              {/* Vermilion expressive rays above Agent node */}
              <g stroke="#E4543C" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
                <line x1="22" y1="44" x2="10" y2="30" />
                <line x1="34" y1="32" x2="26" y2="14" />
                <line x1="48" y1="36" x2="50" y2="20" />
              </g>

              {/* Base neutral connectors */}
              <g fill="none" stroke="#0C0E10" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                {/* Agent -> HAVOC MCP */}
                <line x1="166" y1="90" x2="216" y2="90" />
                <polyline points="208,82 218,90 208,98" />
                {/* HAVOC MCP -> Repository */}
                <line x1="406" y1="90" x2="456" y2="90" />
                <polyline points="448,82 458,90 448,98" />
                {/* Repository -> HAVOC MCP quiet inspection return */}
                <path d="M542 132 V154 H340 V136" strokeOpacity="0.32" strokeDasharray="4 4" />
                <polyline points="335,142 340,134 345,142" strokeOpacity="0.32" />
              </g>

              {/* Animated request overlays */}
              <g fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line
                  className="mcp-signal mcp-signal--req1"
                  x1="166" y1="90" x2="216" y2="90"
                  pathLength="1"
                  stroke="#0C0E10"
                  strokeWidth="4"
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
                <line
                  className="mcp-signal mcp-signal--req2"
                  x1="406" y1="90" x2="456" y2="90"
                  pathLength="1"
                  stroke="#0C0E10"
                  strokeWidth="4"
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
                <path
                  className="mcp-signal mcp-signal--inspect"
                  d="M542 132 V154 H340 V136"
                  pathLength="1"
                  stroke="#0C0E10"
                  strokeOpacity="0.7"
                  strokeWidth="3"
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
              </g>

              {/* Vermilion Evidence return path: HAVOC MCP -> AI coding agent */}
              <path
                d="M312 132 V180 Q312 194 298 194 H102 Q88 194 88 180 V138"
                fill="none"
                stroke="#E4543C"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.32"
              />
              <path
                className="mcp-signal mcp-signal--evidence"
                d="M312 132 V180 Q312 194 298 194 H102 Q88 194 88 180 V138"
                pathLength="1"
                fill="none"
                stroke="#E4543C"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1"
                strokeDashoffset="0"
              />
              <polyline
                points="80,148 88,136 96,148"
                fill="none"
                stroke="#E4543C"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Evidence label with ivory cutout */}
              <rect x="160" y="178" width="90" height="30" rx="4" fill="#F2EBE3" />
              <text
                x="205"
                y="200"
                textAnchor="middle"
                className="mcp-svg__evidence-label"
              >
                Evidence
              </text>

              {/* Node 1: AI coding agent */}
              <g className="mcp-node mcp-node--agent">
                <rect x="14" y="48" width="152" height="84" rx="14" fill="#F2EBE3" stroke="#0C0E10" strokeWidth="2.4" />
                <text x="90" y="84" textAnchor="middle" className="mcp-svg__label">AI</text>
                <text x="90" y="106" textAnchor="middle" className="mcp-svg__label">coding agent</text>
              </g>

              {/* Node 2: HAVOC MCP */}
              <g className="mcp-node mcp-node--havoc">
                <rect x="220" y="42" width="186" height="96" rx="16" fill="#8BD4E3" stroke="#0C0E10" strokeWidth="2.6" />
                <g transform="translate(234, 58) scale(1.0)">
                  <path
                    d="M12 49c4-12 7-26 14-35 7-8 19-7 25 2 5 8 5 22 9 33-5 1-9-2-12-5-4 5-10 6-15 1-5 5-12 6-21 4Z"
                    fill="#F2EBE3"
                    stroke="#0C0E10"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="29" cy="27" rx="3.2" ry="6.2" transform="rotate(8 29 27)" fill="#0C0E10" />
                  <ellipse cx="40" cy="28" rx="3.2" ry="6.2" transform="rotate(8 40 28)" fill="#0C0E10" />
                </g>
                <text x="342" y="84" textAnchor="middle" className="mcp-svg__label mcp-svg__label--strong">HAVOC</text>
                <text x="342" y="108" textAnchor="middle" className="mcp-svg__label mcp-svg__label--strong">MCP</text>
              </g>

              {/* Node 3: Repository */}
              <g className="mcp-node mcp-node--repo">
                <rect x="462" y="48" width="162" height="84" rx="14" fill="#F2EBE3" stroke="#0C0E10" strokeWidth="2.4" />
                <g transform="translate(476, 70)" fill="none" stroke="#0C0E10" strokeWidth="2.2">
                  <ellipse cx="14" cy="7" rx="11" ry="4.5" />
                  <path d="M3 7v14c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V7" />
                  <path d="M3 14c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5" />
                  <path d="M3 21v12c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V21" />
                </g>
                <text x="556" y="96" textAnchor="middle" className="mcp-svg__label">Repository</text>
              </g>
            </svg>

            {/* Mobile stacked accessible diagram */}
            <div className="mcp-stack" aria-label="Conceptual workflow steps">
              <div className="mcp-stack__node">
                <strong>AI coding agent</strong>
                <span>Requests verification</span>
              </div>
              <div className="mcp-stack__arrow" aria-hidden="true">↓</div>
              <div className="mcp-stack__node mcp-stack__node--havoc">
                <Ghost variant="mcp" className="mcp-stack__ghost" />
                <div>
                  <strong>HAVOC MCP</strong>
                  <span>Challenges assumptions &amp; inspects changes</span>
                </div>
              </div>
              <div className="mcp-stack__arrow" aria-hidden="true">↓</div>
              <div className="mcp-stack__node">
                <strong>Repository</strong>
                <span>Investigated code &amp; test suite</span>
              </div>
              <div className="mcp-stack__return">
                <span aria-hidden="true">↺</span>
                <span>Verification <em>Evidence</em> returns from HAVOC MCP to the AI coding agent</span>
              </div>
            </div>
          </div>
          <figcaption className="mcp__caption">
            Conceptual verification loop — HAVOC returns evidence directly to the agent after investigating the repository.
          </figcaption>
        </figure>
      </div>

      {/* Quiet stepped transition Ivory -> Void */}
      <div className="mcp-to-download" aria-hidden="true">
        <svg viewBox="0 0 1440 36" preserveAspectRatio="none">
          <path d="M0 36 H1440 V12 H360 V24 H280 V36 H0 Z" fill="#0C0E10" />
          <path d="M220 35 H280 V24 H360 V12 H430" fill="none" stroke="#E4543C" strokeWidth="2.5" />
        </svg>
      </div>
    </section>
  )
}
