import { GhostAnchor } from '../motion/GhostCharacter'
import './Problem.css'

export function Problem() {
  return (
    <section className="problem" id="problem" aria-labelledby="problem-heading">
      <div className="problem__inner">
        <h2 id="problem-heading">
          <span>Tests pass.</span>{' '}
          <span>Builds succeed.</span>{' '}
          <em>Bugs survive.</em>
        </h2>
        <GhostAnchor pose="skeptical" className="problem__ghost" />
      </div>
    </section>
  )
}
