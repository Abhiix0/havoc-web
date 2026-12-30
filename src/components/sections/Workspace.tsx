import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from '../motion/useReducedMotion'
import './Workspace.css'

gsap.registerPlugin(ScrollTrigger)

type TabKey = 'analysis' | 'execution' | 'mutation' | 'findings' | 'evidence'

const TABS: readonly { key: TabKey; label: string }[] = [
  { key: 'analysis', label: 'Analysis' },
  { key: 'execution', label: 'Execution' },
  { key: 'mutation', label: 'Mutation' },
  { key: 'findings', label: 'Findings' },
  { key: 'evidence', label: 'Evidence' },
]

const CAPABILITIES = [
  {
    title: 'Investigate changes',
    body: 'Understand what actually changed and why it matters.',
    icon: 'search',
  },
  {
    title: 'Challenge assumptions',
    body: 'Go beyond tests with targeted mutations and boundary checks.',
    icon: 'shield',
  },
  {
    title: 'Collect evidence',
    body: 'Get clear, testable proof of gaps to fix with confidence.',
    icon: 'layers',
  },
] as const

function CapabilityIcon({ type }: { type: 'search' | 'shield' | 'layers' }) {
  if (type === 'search') {
    return (
      <svg className="cap-icon" viewBox="0 0 28 28" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <line x1="17.8" y1="17.8" x2="24" y2="24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    )
  }
  if (type === 'shield') {
    return (
      <svg className="cap-icon" viewBox="0 0 28 28" aria-hidden="true">
        <path
          d="M14 3.5 5.5 7v6.6c0 5.4 3.6 9.8 8.5 11.4 4.9-1.6 8.5-6 8.5-11.4V7L14 3.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="m10.3 14.2 2.6 2.6 5.1-5.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg className="cap-icon" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M14 4.5 24 9.5 14 14.5 4 9.5 14 4.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="m4 14.2 10 5 10-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m4 19 10 5 10-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CodeBlock({
  variant,
  title,
  lineHighlight,
}: {
  variant: 'original' | 'mutation'
  title: string
  lineHighlight: string
}) {
  return (
    <div className="ws-code-pane">
      <div className="ws-code-pane__header">{title}</div>
      <pre className="ws-code-pane__body">
        <code>
          <span className="ws-code-line">
            <span className="ws-ln">10</span>
            <span><span className="tok-kw">export function</span> <span className="tok-fn">withinLimits</span>(</span>
          </span>
          <span className="ws-code-line">
            <span className="ws-ln">11</span>
            <span>{'  '}value: <span className="tok-ty">number</span>,</span>
          </span>
          <span className="ws-code-line">
            <span className="ws-ln">12</span>
            <span>{'  '}max: <span className="tok-ty">number</span></span>
          </span>
          <span className="ws-code-line">
            <span className="ws-ln">13</span>
            <span>): <span className="tok-ty">boolean</span> {'{'}</span>
          </span>
          <span className={`ws-code-line ws-code-line--${variant}`}>
            <span className="ws-ln">14</span>
            <span>{'  '}<span className="tok-kw">return</span> {lineHighlight};</span>
          </span>
          <span className="ws-code-line">
            <span className="ws-ln">15</span>
            <span>{'}'}</span>
          </span>
        </code>
      </pre>
    </div>
  )
}

export function Workspace() {
  const [selected, setSelected] = useState<number>(2) // Default: Mutation (matches approved reference)
  const tabsRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      })

      tl.fromTo(
        '.ws-header > *',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, stagger: 0.08, clearProps: 'transform,opacity' },
      )
      tl.fromTo(
        '.ws-header__title em',
        { opacity: 0.4 },
        { opacity: 1, duration: 0.32, clearProps: 'opacity' },
        '-=0.28',
      )
      tl.fromTo(
        '.ws-frame',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, clearProps: 'transform,opacity' },
        '-=0.22',
      )
      tl.fromTo(
        '.ws-finding-card',
        { boxShadow: '0 0 0 0 rgba(228, 84, 60, 0)' },
        { boxShadow: '0 0 0 2px rgba(228, 84, 60, 0.35)', duration: 0.35, yoyo: true, repeat: 1, clearProps: 'boxShadow' },
        '-=0.1',
      )
      tl.fromTo(
        '.ws-cap',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, clearProps: 'transform,opacity' },
        '-=0.2',
      )
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    const map: Record<string, number> = {
      ArrowRight: (currentIndex + 1) % TABS.length,
      ArrowLeft: (currentIndex + TABS.length - 1) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    }
    const next = map[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    tabsRef.current?.querySelectorAll<HTMLButtonElement>('button')[next]?.focus()
  }

  const activeKey = TABS[selected].key

  return (
    <section
      ref={sectionRef}
      className="workspace"
      id="workspace"
      tabIndex={-1}
      aria-labelledby="workspace-heading"
    >
      <div className="container workspace__inner">
        <div className="ws-header" id="problem">
          <h2 id="workspace-heading" className="ws-header__title">
            Passing tests aren&apos;t <em>proof.</em>
          </h2>
          <p className="ws-header__subtitle">Investigate. Verify. Find the gaps.</p>
        </div>

        <div className="ws-frame" aria-label="Illustrative HAVOC boundary investigation workspace">
          <svg className="ws-frame__notch" viewBox="0 0 40 36" aria-hidden="true">
            <path d="M0 0 H40 V36 H28 V24 H14 V12 H0 Z" fill="#E4543C" />
          </svg>

          <div className="ws-frame__topbar">
            <div className="ws-frame__identity">
              <span className="ws-frame__brand">HAVOC</span>
              <span className="ws-frame__slash" aria-hidden="true">/</span>
              <span className="ws-frame__context">Boundary investigation</span>
            </div>
            <span className="ws-frame__label">Illustrative workspace</span>
          </div>

          <div
            ref={tabsRef}
            className="ws-tabs"
            role="tablist"
            aria-label="Verification workflow views"
          >
            {TABS.map(({ key, label }, index) => (
              <button
                key={key}
                id={`ws-tab-${key}`}
                type="button"
                role="tab"
                className="ws-tab"
                aria-selected={selected === index}
                aria-controls={`ws-panel-${key}`}
                tabIndex={selected === index ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="ws-body">
            {/* Repository sidebar */}
            <aside className="ws-tree" aria-label="Example repository files">
              <ul className="ws-tree__list">
                <li className="ws-tree__item ws-tree__item--dir">
                  <span aria-hidden="true">▸</span> repo/
                </li>
                <li className="ws-tree__item ws-tree__item--dir ws-tree__indent-1">
                  <span aria-hidden="true">▾</span> src/
                </li>
                <li className="ws-tree__item ws-tree__item--dir ws-tree__indent-2">
                  <span aria-hidden="true">▾</span> core/
                </li>
                <li className="ws-tree__item ws-tree__item--active ws-tree__indent-3">
                  limits.ts
                </li>
                <li className="ws-tree__item ws-tree__indent-3">utils.ts</li>
                <li className="ws-tree__item ws-tree__item--dir ws-tree__indent-1">
                  <span aria-hidden="true">▾</span> tests/
                </li>
                <li className="ws-tree__item ws-tree__indent-2">limits.test.ts</li>
                <li className="ws-tree__item ws-tree__indent-1">package.json</li>
                <li className="ws-tree__item ws-tree__indent-1">README.md</li>
              </ul>
            </aside>

            {/* Primary tab panel */}
            <div
              key={activeKey}
              id={`ws-panel-${activeKey}`}
              role="tabpanel"
              aria-labelledby={`ws-tab-${activeKey}`}
              className="ws-main"
              tabIndex={0}
            >
              {activeKey === 'mutation' && (
                <div className="ws-diff">
                  <CodeBlock
                    variant="original"
                    title="Original"
                    lineHighlight="value <= max"
                  />
                  <CodeBlock
                    variant="mutation"
                    title="Mutation"
                    lineHighlight="value < max"
                  />
                </div>
              )}

              {activeKey === 'analysis' && (
                <div className="ws-list-view">
                  <h3>Repository analysis</h3>
                  <ul className="ws-rows">
                    <li>
                      <div>
                        <strong>Source target</strong>
                        <span>src/core/limits.ts — withinLimits(value, max)</span>
                      </div>
                      <span className="ws-state ws-state--neutral">Detected</span>
                    </li>
                    <li>
                      <div>
                        <strong>Test suite</strong>
                        <span>tests/limits.test.ts — unit assertions</span>
                      </div>
                      <span className="ws-state ws-state--neutral">Detected</span>
                    </li>
                    <li>
                      <div>
                        <strong>Verification focus</strong>
                        <span>Inspect inclusive comparison at value == max</span>
                      </div>
                      <span className="ws-state ws-state--alert">Review</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeKey === 'execution' && (
                <div className="ws-list-view">
                  <h3>Example test execution</h3>
                  <ul className="ws-rows">
                    <li>
                      <div>
                        <strong>Interior value</strong>
                        <span>withinLimits(5, 10) expects true</span>
                      </div>
                      <span className="ws-state ws-state--pass">Passed</span>
                    </li>
                    <li>
                      <div>
                        <strong>Exterior value</strong>
                        <span>withinLimits(12, 10) expects false</span>
                      </div>
                      <span className="ws-state ws-state--pass">Passed</span>
                    </li>
                    <li>
                      <div>
                        <strong>Boundary value</strong>
                        <span>No assertion for withinLimits(10, 10)</span>
                      </div>
                      <span className="ws-state ws-state--alert">Missing</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeKey === 'findings' && (
                <div className="ws-list-view">
                  <h3>Verification findings</h3>
                  <ul className="ws-rows">
                    <li>
                      <div>
                        <strong>Equality boundary untested</strong>
                        <span>Replacing &lt;= with &lt; leaves all existing assertions passing.</span>
                      </div>
                      <span className="ws-state ws-state--alert">Survived</span>
                    </li>
                    <li>
                      <div>
                        <strong>Reverse boundary checked</strong>
                        <span>Replacing &lt;= with &gt;= is caught by the exterior assertion.</span>
                      </div>
                      <span className="ws-state ws-state--pass">Killed</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeKey === 'evidence' && (
                <div className="ws-list-view">
                  <h3>Boundary evidence artifact</h3>
                  <ul className="ws-rows">
                    <li>
                      <div>
                        <strong>Original behavior</strong>
                        <code>withinLimits(10, 10) → true</code>
                      </div>
                      <span className="ws-state ws-state--neutral">Original</span>
                    </li>
                    <li>
                      <div>
                        <strong>Mutated behavior</strong>
                        <code>withinLimits(10, 10) → false</code>
                      </div>
                      <span className="ws-state ws-state--alert">Mutated</span>
                    </li>
                    <li>
                      <div>
                        <strong>Observed suite outcome</strong>
                        <span>All existing example tests still pass against the mutant.</span>
                      </div>
                      <span className="ws-state ws-state--alert">Survived</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Right findings rail */}
            <aside className="ws-rail" aria-label="Investigation summary">
              <div className="ws-rail__group">
                <h3 className="ws-rail__heading">Findings</h3>
                <div className="ws-finding-card">
                  <svg className="ws-finding-card__icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M12 3.5 21.5 20h-19L12 3.5Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <line x1="12" y1="9.5" x2="12" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="12" cy="17.1" r="1.1" fill="currentColor" />
                  </svg>
                  <div>
                    <strong>Equality boundary untested</strong>
                    <p>The inclusive boundary (value == max) is not covered by tests.</p>
                  </div>
                </div>
              </div>

              <div className="ws-rail__group">
                <h3 className="ws-rail__heading">Result</h3>
                <div className="ws-result-tag">Mutation survived</div>
              </div>

              <div className="ws-rail__group">
                <h3 className="ws-rail__heading">Evidence</h3>
                <button
                  type="button"
                  className="ws-evidence-btn"
                  onClick={() => setSelected(4)}
                >
                  <span>Existing tests still pass</span>
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            </aside>
          </div>
        </div>

        {/* Capability strip */}
        <div className="ws-capabilities">
          {CAPABILITIES.map((item) => (
            <div key={item.title} className="ws-cap">
              <CapabilityIcon type={item.icon} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stepped transition into Ivory MCP section */}
      <div className="ws-to-mcp" aria-hidden="true">
        <svg viewBox="0 0 1440 44" preserveAspectRatio="none">
          <path
            d="M0 44 H1440 V22 H1220 V34 H1160 V44 H0 Z"
            fill="#F2EBE3"
          />
          <path
            d="M1080 43 H1160 V34 H1220 V22 H1290"
            fill="none"
            stroke="#E4543C"
            strokeWidth="3"
          />
        </svg>
      </div>
    </section>
  )
}
