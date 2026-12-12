import { useEffect, useRef } from 'react'
import { product } from '../../config/product'
import { GhostAnchor } from '../motion/GhostJourney'
import './Footer.css'

export function Footer() {
  const duck = useRef<Animation | null>(null)

  useEffect(() => () => duck.current?.cancel(), [])

  function playFarewell() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ghost = document.querySelector('.ghost-journey[data-active] [data-pose="farewell"]')
    if (!ghost) return
    duck.current?.cancel()
    duck.current = ghost.animate(
      [
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(65%)', opacity: 0, offset: .39 },
        { transform: 'translateY(65%)', opacity: 0, offset: .55 },
        { transform: 'translateY(0)', opacity: 1 },
      ],
      { duration: 660, easing: 'ease-in-out' },
    )
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <p>Built for the curious.</p>
          <nav aria-label="Footer navigation">
            <a href="#workspace">Product</a>
            <a href="#mcp">MCP</a>
            {product.productRepositoryUrl && <a href={product.productRepositoryUrl}>GitHub</a>}
          </nav>
        </div>
        <div className="footer__signature">
          <GhostAnchor pose="farewell" className="footer__ghost" />
          <button className="footer__farewell" type="button" onClick={playFarewell} aria-label="Play Ghost farewell" />
          <svg className="footer__wordmark" viewBox="0 0 1000 220" role="img" aria-label="HAVOC">
            <text x="4" y="204" textLength="963" lengthAdjust="spacingAndGlyphs">HAVOC</text>
          </svg>
        </div>
        <div className="footer__bottom">
          <p>Production readiness.<br />Backed by evidence.</p>
          <a href="#top"><span aria-hidden="true">↑</span> Back to top</a>
          <small>© HAVOC 2026</small>
        </div>
      </div>
    </footer>
  )
}
