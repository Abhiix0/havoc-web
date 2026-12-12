import { Ghost } from '../ui/Ghost'
import { product } from '../../config/product'
import { Navigation } from './Navigation'
import { ProductShowcase } from './ProductShowcase'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <Navigation />
      <div className="hero__glacier" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__content">
          <h1 id="hero-heading">
            <span>Your code</span>
            <span>works.</span>
            <span className="hero__accent">But is it</span>
            <span className="hero__accent">ready?</span>
          </h1>

          <p className="hero__positioning">
            An evidence-driven production readiness workspace for developers
            and AI coding agents.
          </p>

          <div className="hero__actions">
            <button
              className="hero__action hero__action--download"
              type="button"
              disabled
              title="Release download is not available yet"
            >
              Download HAVOC
            </button>
            <a
              className="hero__action hero__action--github"
              href={product.websiteSourceRepositoryUrl}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <Ghost
            variant="peeking"
            className="hero__ghost"
            title="HAVOC ghost peeking behind the workspace preview"
          />
          <ProductShowcase />
        </div>
      </div>
    </section>
  )
}
