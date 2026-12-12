import { Wordmark } from '../ui/Wordmark'
import './Navigation.css'

export function Navigation() {
  return (
    <header className="navigation">
      <nav className="navigation__inner" aria-label="Primary navigation">
        <a className="navigation__brand" href="#top" aria-label="HAVOC home">
          <Wordmark compact />
        </a>

        <div className="navigation__links">
          <a href="#top">Product</a>
          <a href="#product-preview" aria-label="View the MCP product preview">
            MCP
          </a>
        </div>

        <span
          className="navigation__download navigation__download--unavailable"
          aria-disabled="true"
          title="Release download is not available yet"
        >
          Download unavailable
        </span>
      </nav>
    </header>
  )
}
