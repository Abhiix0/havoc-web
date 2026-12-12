import { product } from '../../config/product'
import { useState } from 'react'
import { Wordmark } from '../ui/Wordmark'
import './Navigation.css'

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navigation">
      <nav className="navigation__inner" aria-label="Primary navigation">
        <a className="navigation__brand" href="#top" aria-label="HAVOC home">
          <Wordmark compact />
        </a>

        <button
          className="navigation__menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          Menu
        </button>

        <div
          className={`navigation__links${menuOpen ? ' navigation__links--open' : ''}`}
          id="primary-menu"
        >
          <a href="#problem">Problem</a>
          <a href="#workspace">Workspace</a>
          <a href="#mcp">MCP</a>
          {product.distribution.documentationUrl && (
            <a href={product.distribution.documentationUrl}>Docs</a>
          )}
        </div>

        <a
          className="navigation__download navigation__download--unavailable"
          href="#download"
          title="Release download is not available yet"
        >
          Download unavailable
        </a>
      </nav>
    </header>
  )
}
