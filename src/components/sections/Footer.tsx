import { product } from '../../config/product'
import { Ghost } from '../ui/Ghost'
import { Wordmark } from '../ui/Wordmark'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <Wordmark compact />
        <nav aria-label="Footer navigation">
          <a href="#top">Home</a>
          <a href="#problem">Problem</a>
          <a href="#workspace">Workspace</a>
          <a href="#mcp">MCP</a>
          <a href={product.websiteSourceRepositoryUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
        <Ghost variant="icon" className="footer__ghost" title="HAVOC brand ghost" />
        <small>
          Evidence-driven production readiness workspace. Project status and
          distribution details remain subject to verification.
        </small>
      </div>
    </footer>
  )
}
