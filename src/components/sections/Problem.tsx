import { Ghost } from '../ui/Ghost'
import './Problem.css'

export function Problem() {
  return (
    <section className="problem" id="problem" aria-labelledby="problem-heading">
      <div className="problem__inner">
        <div className="problem__copy">
          <p className="problem__label">S02 / The problem</p>
          <h2 id="problem-heading">
            <span>Passing tests.</span>
            <span>Successful builds.</span>
            <span>Zero errors.</span>
            <strong>Still not proof.</strong>
          </h2>
        </div>
        <div className="problem__evidence">
          <p>
            Passing tests and successful builds provide useful evidence. They
            do not establish complete production readiness.
          </p>
          <ul>
            <li>Untested behavior</li>
            <li>Weak assertions</li>
            <li>Hidden failure paths</li>
            <li>Unresolved verification gaps</li>
          </ul>
        </div>
        <Ghost variant="peeking" className="problem__ghost" title="" />
      </div>
    </section>
  )
}
