import { useEffect, useRef } from 'react'
import { GhostAnchor } from '../motion/GhostCharacter'
import './Mcp.css'

const junctions = [
  'M498 102 555 148 457 225 457 279',
  'M457 282 387 334 322 334 234 438',
  'M233 438 414 495 616 495 746 429',
  'M747 429 922 315 923 225 723 83 501 102',
]

export function Mcp() {
  const network = useRef<HTMLElement>(null)
  useEffect(() => {
    const figure = network.current
    if (!figure || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      figure.dataset.loop = ''
      observer.disconnect()
    }, { threshold: .34 })
    observer.observe(figure)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="mcp" id="mcp" tabIndex={-1} aria-labelledby="mcp-heading">
      <svg className="mcp__bridge" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1440 12h-151c-190 0-139 161-401 161H211M1440 29h-134c-191 0-141 157-399 157H313M1440 48h-116c-192 0-140 147-387 147H405" />
      </svg>
      <div className="mcp__inner">
        <div className="mcp__copy">
          <h2 id="mcp-heading"><span>Your agent builds.</span>{' '}<span><em>HAVOC</em> challenges it.</span></h2>
          <p>Evidence, not another completion report.</p>
        </div>
        <figure className="mcp__diagram" ref={network}>
          <div className="mcp__plot" role="img" aria-label="Conceptual verification loop. The AI coding agent requests verification from HAVOC MCP. The repository is investigated and evidence returns to the agent.">
            <svg className="mcp__architecture" viewBox="0 0 1000 590" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="network-surface" x1=".1" y1="0" x2=".83" y2="1">
                  <stop stopColor="#263d48" /><stop offset="1" stopColor="#0c0e10" />
                </linearGradient>
                <pattern id="network-rule" width="49" height="38" patternUnits="userSpaceOnUse" patternTransform="skewX(-25)">
                  <path d="M49 0H0V38" fill="none" stroke="#8bd4e3" strokeOpacity=".24" />
                </pattern>
              </defs>
              <path d="M69 310 502 27 972 260v72L601 582 88 450Z" fill="#45616d" opacity=".28" />
              <path d="M54 293 487 10 963 246 585 543 80 414Z" fill="url(#network-surface)" />
              <path d="m54 293 26 121 505 129v23L72 442Z" fill="#0c0e10" />
              <path d="M963 246 585 543v23l378-293Z" fill="#376171" />
              <path d="M54 293 487 10 963 246 585 543 80 414Z" fill="url(#network-rule)" />
              <path d="m86 304 426-274M110 413l475 116 353-274" fill="none" stroke="#b0dce5" strokeOpacity=".42" />
              <g className="mcp__paths">
                {junctions.map((path) => <path key={path} d={path} />)}
              </g>
              <g className="mcp__signals">
                {junctions.map((path, i) => <path key={path} d={path} pathLength="1" style={{ animationDelay: `${i * 390}ms` }} />)}
              </g>
              <g fill="#8bd4e3">
                <path d="m449 215 8 16 8-16-8 6Z" />
                <path d="m310 346-11 14 16-4-9-2Z" />
                <path d="m647 468 17-2-9 13v-8Z" />
                <path d="m783 124-16-8 7 15 3-8Z" />
              </g>
            </svg>
            <div className="mcp__node mcp__node--agent">AI Coding Agent</div>
            <div className="mcp__node mcp__node--core">
              <GhostAnchor pose="symbol" className="mcp__ghost" />
              HAVOC MCP
            </div>
            <div className="mcp__node mcp__node--repo">Repository</div>
            <div className="mcp__node mcp__node--evidence">Evidence</div>
          </div>
          <figcaption>Conceptual verification loop</figcaption>
        </figure>
      </div>
    </section>
  )
}
