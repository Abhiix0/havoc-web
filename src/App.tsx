import { Button } from './components/ui/Button'
import { Ghost } from './components/ui/Ghost'
import { Wordmark } from './components/ui/Wordmark'
import { Section } from './components/layout/Section'
import './styles/design-preview.css'

function App() {
  return (
    <main className="design-preview">
      <Section label="HAVOC design preview" className="design-preview__hero">
        <p className="design-preview__eyebrow">W01 / Ghost design system</p>
        <Wordmark />
        <p className="design-preview__lede">
          Evidence-first workspace. A restrained editorial system shaped for
          investigation, not decoration.
        </p>
      </Section>

      <Section label="Typography" className="design-preview__tokens">
        <div className="preview-grid">
          <article>
            <p className="preview-label">Display / Fraunces</p>
            <h1>Investigate<br />what failed.</h1>
          </article>
          <article>
            <p className="preview-label">Interface / Inter</p>
            <p className="preview-interface">
              Evidence without assumptions. Every result stays connected to
              the work that produced it.
            </p>
            <p className="preview-mono">TEST / BUILD / VERIFY</p>
          </article>
        </div>
      </Section>

      <Section label="Ghost illustrations" className="design-preview__ghosts">
        <div className="ghost-stage">
          <figure>
            <Ghost variant="primary" title="HAVOC primary ghost mascot" />
            <figcaption>Primary</figcaption>
          </figure>
          <figure>
            <Ghost variant="peeking" title="HAVOC peeking ghost mascot" />
            <figcaption>Peeking</figcaption>
          </figure>
          <figure>
            <Ghost variant="icon" title="HAVOC small brand ghost icon" />
            <figcaption>Brand icon</figcaption>
          </figure>
        </div>
      </Section>

      <Section label="Interactions" className="design-preview__interactions">
        <div className="interaction-row">
          <Button>Primary action</Button>
          <Button variant="secondary">Secondary action</Button>
        </div>
      </Section>
    </main>
  )
}

export default App
