import { product } from '../../config/product'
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
