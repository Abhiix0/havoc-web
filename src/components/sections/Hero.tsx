import { GhostAnchor } from '../motion/GhostCharacter'
import { product } from '../../config/product'
import { Navigation } from './Navigation'
import './Hero.css'

export function Hero({ entered }: { entered: boolean }) {
  return (
    <section className="hero" data-entered={entered} id="top" tabIndex={-1} aria-labelledby="hero-heading">
      <Navigation />
      <svg className="hero__glacier" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M100 0v73l-34 27H0Z" />
      </svg>
      <div className="hero__inner">
        <div className="hero__content">
          <h1 id="hero-heading">
            <span>Your code</span>{' '}
            <span>works.</span>{' '}
            <span>But is it</span>{' '}
            <span className="hero__accent">ready?</span>
          </h1>
          <p className="hero__positioning">Production readiness. Backed by evidence.</p>
          <div className="hero__actions">
            <a className="hero__action hero__action--primary" href="#download">Get HAVOC <span aria-hidden="true">↗</span></a>
            {product.productRepositoryUrl && (
              <a className="hero__action hero__action--github" href={product.productRepositoryUrl}>GitHub <span aria-hidden="true">↗</span></a>
            )}
          </div>
        </div>
        <figure className="hero__visual">
          <GhostAnchor pose="curious" className="hero__ghost" />
          <div className="hero-console">
            <div className="hero-console__bar"><b>HAVOC / VERIFICATION</b><span aria-hidden="true">● ● ●</span></div>
            <div className="hero-console__body">
              <div className="hero-console__files"><b>REPOSITORY</b><span>example/</span><span>├ src/</span><span>│ └ limits.ts</span><span>└ tests/</span><span> └ limits.test.ts</span></div>
              <div className="hero-console__detail">
                <div className="hero-console__crumb"><span>src / limits.ts</span><span>Boundary review</span></div>
                <pre><code>{'export function withinLimit(value, max) {\n  return value <= max\n}'}</code></pre>
                <div className="hero-console__comparison"><span>Original <b>value &lt;= max</b></span><span>Mutation <b>value &lt; max</b></span></div>
                <div className="hero-console__check"><span>✓</span> Interior values covered</div>
                <div className="hero-console__finding"><span>△</span><div><b>Boundary condition untested</b><small>Mutation survived · &lt;= replaced by &lt;</small></div></div>
              </div>
            </div>
          </div>
          <figcaption>Illustrative verification workspace</figcaption>
        </figure>
      </div>
    </section>
  )
}

