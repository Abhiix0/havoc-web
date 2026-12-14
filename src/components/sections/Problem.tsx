import { GhostAnchor } from '../motion/GhostCharacter'
import './Problem.css'

export function Problem() {
  return (
    <section className="problem" id="problem" tabIndex={-1} aria-labelledby="problem-heading">
      <svg className="problem__cut" viewBox="0 0 1440 820" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="fracture-depth" x2=".8" y2="1">
            <stop stopColor="#285261" /><stop offset=".53" stopColor="#17252b" /><stop offset="1" stopColor="#0c0e10" />
          </linearGradient>
          <pattern id="fracture-hatch" width="17" height="17" patternUnits="userSpaceOnUse">
            <path d="M0 17 17 0" stroke="#8bd4e3" strokeOpacity=".2" />
          </pattern>
        </defs>
        <path className="problem__strata" d="M1261 0 1145 229l68 70-121 98 75 144-323 279h596V0Z" fill="url(#fracture-depth)" />
        <path className="problem__strata" d="M1281 0 1174 229l72 70-117 100 75 145-286 276h522V0Z" fill="#0c0e10" />
        <path d="M1281 0 1174 229l72 70-117 100 75 145-286 276h522V0Z" fill="url(#fracture-hatch)" />
        <path className="problem__fracture" pathLength="1" d="M1261 0 1145 229l68 70-121 98 75 144-323 279" fill="none" stroke="#dcebf0" strokeWidth="2"/>
        <path d="m1092 397 33 57m-16-28h54" stroke="#f5cb87" strokeWidth="2"/>
        <circle cx="1125" cy="454" r="5" fill="#f5cb87"/>
      </svg>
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
