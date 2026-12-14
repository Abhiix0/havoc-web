import { GhostAnchor } from '../motion/GhostCharacter'
import { Navigation } from './Navigation'
import './Hero.css'

export function Hero({ entered }: { entered: boolean }) {
  return (
    <section className="hero" data-entered={entered} id="top" tabIndex={-1} aria-labelledby="hero-heading">
      <Navigation />
      <div className="hero__inner">
        <div className="hero__content">
          <h1 id="hero-heading"><span>Your code works.</span>{' '}<span>But is it <em>ready?</em></span></h1>
          <div className="hero__support">
            <p>Production readiness. Backed by evidence.</p>
            <a className="hero__action" href="#download">Get HAVOC <span aria-hidden="true">&#8599;</span></a>
          </div>
        </div>
        <figure className="hero__visual">
          <GhostAnchor pose="curious" className="hero__ghost" />
          <div className="hero__spatial">
            <div className="hero-console">
              <header className="hero-console__heading"><strong>Boundary review</strong><span>Illustrative verification</span></header>
              <div className="hero-console__context"><span>REPOSITORY</span><code>src/limits.ts</code><code>tests/limits.test.ts</code></div>
              <div className="hero-console__comparison">
                <div><span>Original</span><code>value &lt;= max</code></div>
                <div><span>Mutation</span><code>value &lt; max</code></div>
              </div>
              <div className="hero-console__result"><span>Tests passed</span><b>Mutation survived</b></div>
            </div>
            <figcaption><span aria-hidden="true">&#9651;</span><div><strong>Equality boundary untested</strong><small>Evidence missing for a value equal to the limit.</small></div></figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}
