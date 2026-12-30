import { useEffect, useRef, useState } from 'react'
import { product } from '../../config/product'
import { Wordmark } from '../ui/Wordmark'
import './Navigation.css'

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  const docsUrl = product.distribution.documentationUrl
  const repoUrl = product.productRepositoryUrl

  useEffect(() => {
    if (!menuOpen) return
    function handleOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="nav-header" ref={navRef}>
      <nav
        className="nav-header__inner container"
        aria-label="Primary navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false)
            menuButton.current?.focus()
          }
        }}
      >
        <a className="nav-header__brand" href="#top" aria-label="HAVOC home">
          <Wordmark size="nav" />
        </a>

        <div className="nav-header__desktop">
          <div className="nav-header__links">
            <a className="nav-header__link" href="#workspace">Product</a>
            <a className="nav-header__link" href="#mcp">MCP</a>
            {docsUrl && (
              <a className="nav-header__link" href={docsUrl} rel="noreferrer">Docs</a>
            )}
            {repoUrl && (
              <a className="nav-header__link" href={repoUrl} rel="noreferrer">GitHub</a>
            )}
          </div>
          <a className="btn btn--primary nav-header__cta" href="#download">
            Download
          </a>
        </div>

        <button
          ref={menuButton}
          className="nav-header__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-menu"
          aria-label="Navigation menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-header__toggle-lines" aria-hidden="true">
            <span />
            <span />
          </span>
          <span>Menu</span>
        </button>
      </nav>

      <div
        id="mobile-primary-menu"
        className={`nav-header__mobile${menuOpen ? ' nav-header__mobile--open' : ''}`}
        hidden={!menuOpen}
      >
        <div className="container nav-header__mobile-inner">
          <a className="nav-header__mobile-link" href="#workspace" onClick={closeMenu}>
            Product
          </a>
          <a className="nav-header__mobile-link" href="#mcp" onClick={closeMenu}>
            MCP
          </a>
          {docsUrl && (
            <a className="nav-header__mobile-link" href={docsUrl} rel="noreferrer" onClick={closeMenu}>
              Docs
            </a>
          )}
          {repoUrl && (
            <a className="nav-header__mobile-link" href={repoUrl} rel="noreferrer" onClick={closeMenu}>
              GitHub
            </a>
          )}
          <a className="btn btn--primary nav-header__mobile-cta" href="#download" onClick={closeMenu}>
            Download
          </a>
        </div>
      </div>
    </header>
  )
}
