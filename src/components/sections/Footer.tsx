import { useEffect, useRef, useState } from 'react'
import { product } from '../../config/product'
import { Wordmark } from '../ui/Wordmark'
import { usePrefersReducedMotion } from '../motion/useReducedMotion'
import './Footer.css'

export function Footer() {
  const reducedMotion = usePrefersReducedMotion()
  const [peeking, setPeeking] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const docsUrl = product.distribution.documentationUrl
  const repoUrl = product.productRepositoryUrl

  function playPeek() {
    if (reducedMotion) return
    setPeeking(false)
    requestAnimationFrame(() => {
      setPeeking(true)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setPeeking(false), 520)
    })
  }

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__rule" aria-hidden="true">
          <svg viewBox="0 0 1200 18" preserveAspectRatio="none">
            <line x1="0" y1="12" x2="730" y2="12" stroke="#F2EBE3" strokeOpacity="0.85" strokeWidth="2" />
            <polyline
              points="726,12 742,12 742,8 756,8 756,4 774,4"
              fill="none"
              stroke="#E4543C"
              strokeWidth="2.8"
              strokeLinecap="square"
            />
            <line x1="774" y1="4" x2="1200" y2="4" stroke="#F2EBE3" strokeOpacity="0.85" strokeWidth="2" />
          </svg>
        </div>

        <div className="footer__row">
          <button
            type="button"
            className={`footer__brand-btn${peeking ? ' footer__brand-btn--peek' : ''}`}
            onClick={playPeek}
            aria-label="HAVOC — play Ghost peek animation"
          >
            <Wordmark size="footer" wink />
          </button>

          <nav className="footer__nav" aria-label="Footer navigation">
            <a href="#workspace">Product</a>
            <a href="#mcp">MCP</a>
            {docsUrl && <a href={docsUrl} rel="noreferrer">Docs</a>}
            {repoUrl && <a href={repoUrl} rel="noreferrer">GitHub</a>}
          </nav>
        </div>

        <div className="footer__meta">
          <small>© HAVOC 2026 · Production readiness. Backed by evidence.</small>
          <a className="footer__top" href="#top">
            <span aria-hidden="true">↑</span> Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
