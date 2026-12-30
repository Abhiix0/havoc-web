import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from '../motion/useReducedMotion'
import {
  BOUNDARY_INPUTS,
  deriveInvestigationState,
  type BoundaryInput,
} from '../workspace/investigationModel'
import './Workspace.css'

gsap.registerPlugin(ScrollTrigger)

type TabKey = 'analysis' | 'execution' | 'mutation' | 'findings' | 'evidence'
type RepoFile = 'limits.ts' | 'limits.test.ts'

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
  operator,
  isFocused,
}: {
  variant: 'original' | 'mutation'
  title: string
  operator: '<=' | '<'
  isFocused: boolean
}) {
  return (
    <div className={`ws-code-pane${isFocused ? ' ws-code-pane--focused' : ''}`}>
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
            <span>
              {'  '}<span className="tok-kw">return</span> value{' '}
              <span className={`ws-op ws-op--${variant}`}>{operator}</span> max;
            </span>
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

function formatInputChip(input: BoundaryInput): string {
  if (input === 9) return '9 < 10'
  if (input === 10) return '10 = 10'
  return '11 > 10'
}

export function Workspace() {
  const [selected, setSelected] = useState<number>(2) // Default: Mutation
  const [selectedInput, setSelectedInput] = useState<BoundaryInput>(10)
  const [boundaryTestAdded, setBoundaryTestAdded] = useState<boolean>(false)
  const [selectedFile, setSelectedFile] = useState<RepoFile>('limits.ts')
  const [srcExpanded, setSrcExpanded] = useState<boolean>(true)
  const [testsExpanded, setTestsExpanded] = useState<boolean>(true)
  const [copiedEvidence, setCopiedEvidence] = useState<boolean>(false)

  const tabsRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const tracePathRef = useRef<SVGPathElement>(null)
  const mcpHandoffSeamRef = useRef<SVGPathElement>(null)
  const prevTraceActiveRef = useRef<boolean>(false)
  const copyTimerRef = useRef<number | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  const state = useMemo(
    () => deriveInvestigationState(selectedInput, boundaryTestAdded),
    [selectedInput, boundaryTestAdded],
  )

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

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
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.48, clearProps: 'transform,opacity' },
        0.14,
      )
      tl.fromTo(
        '.ws-code-line--original',
        { opacity: 0.35 },
        { opacity: 1, duration: 0.38, clearProps: 'opacity' },
        0.38,
      )
      tl.fromTo(
        '.ws-code-line--mutation',
        { opacity: 0.35 },
        { opacity: 1, duration: 0.36, clearProps: 'opacity' },
        0.56,
      )
      if (tracePathRef.current) {
        tl.fromTo(
          tracePathRef.current,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.38, ease: 'power2.out' },
          0.76,
        )
      }
      tl.fromTo(
        '.ws-finding-card',
        { boxShadow: '0 0 0 0 rgba(228, 84, 60, 0)' },
        {
          boxShadow: '0 0 0 2px rgba(228, 84, 60, 0.38)',
          duration: 0.32,
          yoyo: true,
          repeat: 1,
          clearProps: 'boxShadow',
        },
        0.96,
      )
      tl.fromTo(
        '.ws-cap',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, clearProps: 'transform,opacity' },
        0.42,
      )

      // Reversible local ScrollTrigger for stepped Vermilion seam into MCP
      if (mcpHandoffSeamRef.current) {
        gsap.fromTo(
          mcpHandoffSeamRef.current,
          { strokeDashoffset: 0.72 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.ws-to-mcp',
              start: 'top 94%',
              end: 'bottom 58%',
              scrub: 0.45,
            },
          },
        )
      }
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  // Replay Evidence Trace cleanly when visitor activates the equality case (10 = 10)
  const activeKey = TABS[selected].key
  const traceActive = activeKey === 'mutation' && state.hasDiscrepancy

  useEffect(() => {
    const pathEl = tracePathRef.current
    if (!pathEl || reducedMotion) {
      prevTraceActiveRef.current = traceActive
      return
    }

    if (traceActive && !prevTraceActiveRef.current) {
      gsap.fromTo(
        pathEl,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.36, ease: 'power2.out', overwrite: 'auto' },
      )
    }
    prevTraceActiveRef.current = traceActive
  }, [traceActive, reducedMotion])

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

  function handleSelectFile(file: RepoFile) {
    setSelectedFile(file)
    if (file === 'limits.ts') {
      setSelected(2)
    } else {
      setSelected(1)
    }
  }

  function handleAddBoundaryTest() {
    setBoundaryTestAdded(true)
    setSelectedInput(10)
  }

  function handleResetExample() {
    setBoundaryTestAdded(false)
    setSelectedInput(10)
  }

  async function handleCopyAssertion() {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) return
    try {
      await navigator.clipboard.writeText(state.evidenceAssertion)
      setCopiedEvidence(true)
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEvidence(false)
      }, 1800)
    } catch {
      setCopiedEvidence(false)
    }
  }

  const isCovered = state.mutationStatus === 'detected'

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

        <div className="ws-frame" aria-label="Interactive HAVOC boundary investigation workspace">
          <svg className="ws-frame__notch" viewBox="0 0 40 36" aria-hidden="true">
            <path d="M0 0 H40 V36 H28 V24 H14 V12 H0 Z" fill="#E4543C" />
          </svg>

          <div className="ws-frame__topbar">
            <div className="ws-frame__identity">
              <span className="ws-frame__brand">HAVOC</span>
              <span className="ws-frame__slash" aria-hidden="true">/</span>
              <span className="ws-frame__context">Boundary investigation</span>
            </div>
            <span className="ws-frame__label">Interactive example</span>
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

          {/* Mobile compact repository switcher */}
          <div className="ws-repo-bar" aria-label="Example repository files">
            <span className="ws-repo-bar__label">repo/</span>
            <button
              type="button"
              className="ws-repo-bar__btn"
              aria-pressed={selectedFile === 'limits.ts'}
              onClick={() => handleSelectFile('limits.ts')}
            >
              src/limits.ts
            </button>
            <button
              type="button"
              className="ws-repo-bar__btn"
              aria-pressed={selectedFile === 'limits.test.ts'}
              onClick={() => handleSelectFile('limits.test.ts')}
            >
              tests/limits.test.ts
            </button>
          </div>

          <div className="ws-body">
            {/* Repository sidebar */}
            <aside className="ws-tree" aria-label="Example repository files">
              <ul className="ws-tree__list">
                <li>
                  <span className="ws-tree__item ws-tree__item--dir ws-tree__item--static">
                    <span aria-hidden="true">▾</span> repo/
                  </span>
                </li>
                <li>
                  <button
                    type="button"
                    className="ws-tree__item ws-tree__item--dir ws-tree__indent-1"
                    aria-expanded={srcExpanded}
                    onClick={() => setSrcExpanded((v) => !v)}
                  >
                    <span aria-hidden="true">{srcExpanded ? '▾' : '▸'}</span> src/
                  </button>
                </li>
                {srcExpanded && (
                  <li>
                    <button
                      type="button"
                      className={`ws-tree__item ws-tree__indent-2${selectedFile === 'limits.ts' ? ' ws-tree__item--active' : ''}`}
                      aria-pressed={selectedFile === 'limits.ts'}
                      onClick={() => handleSelectFile('limits.ts')}
                    >
                      limits.ts
                    </button>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    className="ws-tree__item ws-tree__item--dir ws-tree__indent-1"
                    aria-expanded={testsExpanded}
                    onClick={() => setTestsExpanded((v) => !v)}
                  >
                    <span aria-hidden="true">{testsExpanded ? '▾' : '▸'}</span> tests/
                  </button>
                </li>
                {testsExpanded && (
                  <li>
                    <button
                      type="button"
                      className={`ws-tree__item ws-tree__indent-2${selectedFile === 'limits.test.ts' ? ' ws-tree__item--active' : ''}`}
                      aria-pressed={selectedFile === 'limits.test.ts'}
                      onClick={() => handleSelectFile('limits.test.ts')}
                    >
                      limits.test.ts
                    </button>
                  </li>
                )}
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
                <div className="ws-mutation-view">
                  <div className="ws-diff">
                    <CodeBlock
                      variant="original"
                      title="Original"
                      operator="<="
                      isFocused={selectedFile === 'limits.ts'}
                    />
                    <CodeBlock
                      variant="mutation"
                      title="Mutation"
                      operator="<"
                      isFocused={selectedFile === 'limits.ts'}
                    />
                  </div>

                  <div className="ws-lab-controls">
                    <div className="ws-selector-row">
                      <span id="ws-selector-label" className="ws-selector-row__label">
                        Try a value against the limit of {state.limit}
                      </span>
                      <div className="ws-selector-group" role="group" aria-labelledby="ws-selector-label">
                        {BOUNDARY_INPUTS.map((input) => (
                          <button
                            key={input}
                            type="button"
                            className="ws-chip"
                            aria-pressed={selectedInput === input}
                            onClick={() => setSelectedInput(input)}
                          >
                            {formatInputChip(input)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="ws-computed" aria-live="polite">
                      <div className="ws-computed__values">
                        <span className="ws-computed__pill ws-computed__pill--original">
                          Original: <strong>{String(state.originalResult)}</strong>
                        </span>
                        <span
                          className={`ws-computed__pill ${
                            state.hasDiscrepancy
                              ? 'ws-computed__pill--discrepancy'
                              : 'ws-computed__pill--match'
                          }`}
                        >
                          Mutation: <strong>{String(state.mutationResult)}</strong>
                        </span>
                      </div>
                      <p className="ws-computed__summary">{state.selectedComparisonSummary}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeKey === 'analysis' && (
                <div className="ws-list-view">
                  <h3>Repository analysis</h3>
                  <ul className="ws-rows">
                    <li>
                      <div>
                        <strong>Implementation target</strong>
                        <span>src/limits.ts — withinLimits(value, max)</span>
                      </div>
                      <span className="ws-state ws-state--neutral">Detected</span>
                    </li>
                    <li>
                      <div>
                        <strong>Example test suite</strong>
                        <span>
                          tests/limits.test.ts — checks{' '}
                          {state.boundaryTestAdded ? '9, 10, and 11' : '9 and 11'}
                        </span>
                      </div>
                      <span className="ws-state ws-state--neutral">
                        {state.suiteCases.length} cases
                      </span>
                    </li>
                    <li>
                      <div>
                        <strong>Equality boundary (value == 10)</strong>
                        <span>
                          {isCovered
                            ? 'Covered by added boundary assertion withinLimits(10, 10) === true.'
                            : 'Missing from existing suite; <= vs < mutation survives.'}
                        </span>
                      </div>
                      <span className={`ws-state ${isCovered ? 'ws-state--pass' : 'ws-state--alert'}`}>
                        {isCovered ? 'Covered' : 'Gap'}
                      </span>
                    </li>
                  </ul>
                </div>
              )}

              {activeKey === 'execution' && (
                <div className="ws-list-view">
                  <h3>Example test execution</h3>
                  <ul className="ws-rows">
                    {state.suiteCases.map((testCase) => (
                      <li key={testCase.input}>
                        <div>
                          <strong>{testCase.label}</strong>
                          <code>{testCase.assertion}</code>
                        </div>
                        <span
                          className={`ws-state ${
                            testCase.killsMutation ? 'ws-state--pass' : 'ws-state--neutral'
                          }`}
                        >
                          {testCase.killsMutation ? 'Kills mutation' : 'Passed both'}
                        </span>
                      </li>
                    ))}
                    {!state.boundaryTestAdded && (
                      <li>
                        <div>
                          <strong>Boundary value (10 = 10)</strong>
                          <span>No assertion for withinLimits(10, 10) in existing suite</span>
                        </div>
                        <span className="ws-state ws-state--alert">Missing</span>
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {activeKey === 'findings' && (
                <div className="ws-list-view">
                  <h3>Verification findings</h3>
                  <ul className="ws-rows">
                    <li>
                      <div>
                        <strong>{state.findingTitle}</strong>
                        <span>{state.findingSummary}</span>
                      </div>
                      <span className={`ws-state ${isCovered ? 'ws-state--pass' : 'ws-state--alert'}`}>
                        {state.mutationStatusLabel}
                      </span>
                    </li>
                    <li>
                      <div>
                        <strong>Discrepancy case</strong>
                        <span>Input 10 against limit 10: original returns true, mutation returns false.</span>
                      </div>
                      <span className="ws-state ws-state--neutral">10 = 10</span>
                    </li>
                  </ul>
                  <div className="ws-list-view__actions">
                    {!state.boundaryTestAdded ? (
                      <button
                        type="button"
                        className="ws-action-btn ws-action-btn--primary"
                        onClick={handleAddBoundaryTest}
                      >
                        Add boundary test
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="ws-action-btn ws-action-btn--secondary"
                        onClick={handleResetExample}
                      >
                        Reset example
                      </button>
                    )}
                  </div>
                </div>
              )}

              {activeKey === 'evidence' && (
                <div className="ws-list-view">
                  <h3>Boundary evidence artifact</h3>
                  <div className="ws-evidence-grid">
                    <div className="ws-evidence-kv">
                      <span>Input</span>
                      <strong>{state.limit}</strong>
                    </div>
                    <div className="ws-evidence-kv">
                      <span>Limit</span>
                      <strong>{state.limit}</strong>
                    </div>
                    <div className="ws-evidence-kv">
                      <span>Original result</span>
                      <strong className="ws-text-glacier">true</strong>
                    </div>
                    <div className="ws-evidence-kv">
                      <span>Mutation result</span>
                      <strong className="ws-text-vermilion">false</strong>
                    </div>
                  </div>
                  <div className="ws-evidence-assertion">
                    <code>{state.evidenceAssertion}</code>
                    <button
                      type="button"
                      className="ws-copy-btn"
                      onClick={handleCopyAssertion}
                    >
                      {copiedEvidence ? 'Copied' : 'Copy assertion'}
                    </button>
                  </div>
                  <p className="ws-evidence-note">
                    {isCovered
                      ? 'This assertion is now included in the example suite and detects the < mutation.'
                      : 'Adding this assertion to tests/limits.test.ts exposes the surviving < mutation.'}
                  </p>
                </div>
              )}
            </div>

            {/* Vermilion Evidence Trace: stepped connector from Mutation line 14 to Findings */}
            <svg
              className={`ws-trace${traceActive ? ' ws-trace--active' : ''}${isCovered ? ' ws-trace--covered' : ''}`}
              viewBox="0 0 38 140"
              aria-hidden="true"
            >
              <circle cx="3" cy="122" r="2.8" className="ws-trace__dot" />
              <path
                ref={tracePathRef}
                className="ws-trace__path"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="0"
                d="M3 122 H18 V30 H35"
                fill="none"
                strokeWidth="2.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <circle cx="35" cy="30" r="2.5" className="ws-trace__dot" />
            </svg>

            {/* Right findings rail */}
            <aside className="ws-rail" aria-label="Investigation summary">
              <div className="ws-rail__group">
                <h3 className="ws-rail__heading">Findings</h3>
                <div className={`ws-finding-card${isCovered ? ' ws-finding-card--covered' : ''}`}>
                  <svg className="ws-finding-card__icon" viewBox="0 0 24 24" aria-hidden="true">
                    {isCovered ? (
                      <>
                        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path
                          d="m8.5 12.2 2.4 2.4 4.8-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </>
                    ) : (
                      <>
                        <path
                          d="M12 3.5 21.5 20h-19L12 3.5Z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <line x1="12" y1="9.5" x2="12" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="12" cy="17.1" r="1.1" fill="currentColor" />
                      </>
                    )}
                  </svg>
                  <div>
                    <strong>{state.findingTitle}</strong>
                    <p>{state.findingSummary}</p>
                  </div>
                </div>
              </div>

              <div className="ws-rail__group">
                <h3 className="ws-rail__heading">Result</h3>
                <div className={`ws-result-tag${isCovered ? ' ws-result-tag--covered' : ''}`}>
                  {state.mutationStatusLabel}
                </div>
              </div>

              <div className="ws-rail__group">
                {!state.boundaryTestAdded ? (
                  <button
                    type="button"
                    className="ws-action-btn ws-action-btn--primary"
                    onClick={handleAddBoundaryTest}
                  >
                    Add boundary test
                  </button>
                ) : (
                  <button
                    type="button"
                    className="ws-action-btn ws-action-btn--secondary"
                    onClick={handleResetExample}
                  >
                    Reset example
                  </button>
                )}

                <button
                  type="button"
                  className="ws-evidence-btn"
                  onClick={() => setSelected(4)}
                >
                  <span>Inspect evidence</span>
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
            ref={mcpHandoffSeamRef}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="0"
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
