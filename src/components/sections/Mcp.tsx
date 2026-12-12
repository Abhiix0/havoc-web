import { useEffect, useRef } from 'react'
import { GhostAnchor } from '../motion/GhostCharacter'
import './Mcp.css'

export function Mcp() {
  const diagram = useRef<HTMLElement>(null)

  useEffect(() => {
    const figure = diagram.current
    if (!figure || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      figure.dataset.loop = ''
      observer.disconnect()
    }, { threshold: 0.45 })
    observer.observe(figure)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="mcp" id="mcp" tabIndex={-1} aria-labelledby="mcp-heading">
      <div className="mcp__inner">
        <div className="mcp__copy">
          <h2 id="mcp-heading">Your agent builds.<br />{' '}<em>HAVOC</em> challenges it.</h2>
          <p>Evidence, not another completion report.</p>
        </div>
        <figure className="mcp__diagram" ref={diagram}>
          <svg viewBox="0 0 560 410" role="img" aria-labelledby="mcp-diagram-title mcp-diagram-desc">
            <title id="mcp-diagram-title">Conceptual verification loop</title>
            <desc id="mcp-diagram-desc">The coding agent requests verification via HAVOC MCP. HAVOC investigates the repository and returns evidence to the agent.</desc>
            <defs>
              <marker id="mcp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 0 10 5 0 10Z" fill="var(--ink-accent)" />
              </marker>
            </defs>
            <g className="mcp__paths" markerEnd="url(#mcp-arrow)">
              <path d="M182 83V158" />
              <path d="M182 231V312" />
              <path d="M326 350h111q48 0 48-48v-36" />
              <path d="M485 197V91q0-45-48-45H329" />
            </g>
            <g className="mcp__signals">
              <path style={{ animationDelay: '0ms' }} pathLength="1" d="M182 83V158" />
              <path style={{ animationDelay: '420ms' }} pathLength="1" d="M182 231V312" />
              <path style={{ animationDelay: '850ms' }} pathLength="1" d="M326 350h111q48 0 48-48v-36" />
              <path style={{ animationDelay: '1340ms' }} pathLength="1" d="M485 197V91q0-45-48-45H329" />
            </g>
            <g className="mcp__nodes">
              <rect x="44" y="12" width="276" height="70" rx="12" />
              <rect className="mcp__node-main" x="44" y="161" width="276" height="70" rx="12" />
              <rect x="44" y="315" width="276" height="70" rx="12" />
              <rect x="413" y="205" width="142" height="54" rx="10" />
            </g>
            <g className="mcp__labels" textAnchor="middle">
              <text x="182" y="55">AI Coding Agent</text>
              <text x="205" y="204">HAVOC MCP</text>
              <text x="182" y="358">Repository</text>
              <text x="484" y="240">Evidence</text>
            </g>
          </svg>
          <GhostAnchor pose="symbol" className="mcp__ghost" />
          <figcaption>Conceptual verification loop</figcaption>
        </figure>
      </div>
    </section>
  )
}
