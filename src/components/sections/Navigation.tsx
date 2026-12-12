import { product } from '../../config/product'
import { useRef, useState } from 'react'
import { Wordmark } from '../ui/Wordmark'
import './Navigation.css'

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="navigation">
      <nav className="navigation__inner" aria-label="Primary navigation" onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}>
        <a className="navigation__brand" href="#top" aria-label="HAVOC home">
          <Wordmark compact />
        </a>

        <button
          className="navigation__menu"
          ref={menuButton}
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
          <a href="#workspace" onClick={() => setMenuOpen(false)}>Product</a>
          <a href="#mcp" onClick={() => setMenuOpen(false)}>MCP</a>
          {product.productRepositoryUrl && (
            <a href={product.productRepositoryUrl} onClick={() => setMenuOpen(false)}>GitHub</a>
          )}
        </div>

        <a
          className="navigation__download"
          href="#download"
          onClick={() => setMenuOpen(false)}
        >
          Get HAVOC
        </a>
      </nav>
    </header>
  )
}
