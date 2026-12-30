import { useEffect, useRef, useState } from 'react'
import { product } from '../../config/product'
import { Wordmark } from '../ui/Wordmark'
import './Navigation.css'

type SectionId = 'workspace' | 'mcp' | 'download' | null

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  const docsUrl = product.distribution.documentationUrl
  const repoUrl = product.productRepositoryUrl

  // Lightweight IntersectionObserver for active-section indicator (no scroll listener)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const targets: { id: Exclude<SectionId, null>; el: Element | null }[] = [
      { id: 'workspace', el: document.getElementById('workspace') },
      { id: 'mcp', el: document.getElementById('mcp') },
      { id: 'download', el: document.getElementById('download') },
    ]
    const visible = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio)
          } else {
            visible.delete(entry.target.id)
          }
        }
        if (visible.size === 0) {
          setActiveSection(null)
          return
        }
        let best: SectionId = null
        let bestRatio = -1
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            best = id as Exclude<SectionId, null>
          }
        }
        setActiveSection(best)
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0, 0.25, 0.5, 0.75],
      },
    )

    for (const target of targets) {
      if (target.el) observer.observe(target.el)
    }

    return () => observer.disconnect()
  }, [])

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
            <a
              className="nav-header__link"
              href="#workspace"
              aria-current={activeSection === 'workspace' ? 'location' : undefined}
            >
              Product
            </a>
            <a
              className="nav-header__link"
              href="#mcp"
              aria-current={activeSection === 'mcp' ? 'location' : undefined}
            >
              MCP
            </a>
            {docsUrl && (
              <a className="nav-header__link" href={docsUrl} rel="noreferrer">
                Docs
              </a>
            )}
            {repoUrl && (
              <a className="nav-header__link" href={repoUrl} rel="noreferrer">
                GitHub
              </a>
            )}
          </div>
          <a
            className="btn btn--primary nav-header__cta"
            href="#download"
            aria-current={activeSection === 'download' ? 'location' : undefined}
          >
            <span>Download</span>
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
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="container nav-header__mobile-inner">
          <a
            className="nav-header__mobile-link"
            href="#workspace"
            aria-current={activeSection === 'workspace' ? 'location' : undefined}
            onClick={closeMenu}
          >
            Product
          </a>
          <a
            className="nav-header__mobile-link"
            href="#mcp"
            aria-current={activeSection === 'mcp' ? 'location' : undefined}
            onClick={closeMenu}
          >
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
