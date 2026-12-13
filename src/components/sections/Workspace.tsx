import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { GhostAnchor } from '../motion/GhostCharacter'
import './Workspace.css'

const views = [
  { tab: 'Analysis', title: 'Repository analysis', rows: [
    ['Repository structure', 'src/limits.ts and tests/limits.test.ts', 'Detected'],
    ['Test configuration', 'Unit test suite for limit validation', 'Detected'],
    ['Verification scope', 'Inspect equality at the configured limit', 'Review'],
  ] },
  { tab: 'Execution', title: 'Test execution', rows: [
    ['Interior case', 'Accept a value below the limit', 'Passed'],
    ['Exterior case', 'Reject a value above the limit', 'Passed'],
    ['Boundary case', 'No assertion for a value equal to the limit', 'Missing'],
  ] },
  { tab: 'Mutation', title: 'Mutation outcomes', rows: [
    ['Inclusive comparison', 'Replace <= with < in src/limits.ts', 'Survived'],
    ['Reverse comparison', 'Replace <= with >= in src/limits.ts', 'Killed'],
    ['Verification gap', 'Current assertions cannot detect loss of equality', 'Review'],
  ] },
  { tab: 'Findings', title: 'Findings', rows: [
    ['Boundary condition untested', 'withinLimit(10, 10) should return true', 'Review'],
    ['Related check', 'Interior and exterior tests still pass', 'Passed'],
  ] },
  { tab: 'Evidence', title: 'Evidence inspection', rows: [
    ['Expected outcome', 'withinLimit(10, 10) → true', 'Original'],
    ['Mutated outcome', 'withinLimit(10, 10) → false', 'Mutated'],
    ['Observed suite behavior', 'Both existing test cases pass on the mutant', 'Survived'],
  ] },
] as const

export function Workspace() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<HTMLDivElement>(null)

  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = frame.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.investigated = ''
      observer.disconnect()
    }, { threshold: 0.35 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const index = {
      ArrowRight: (selected + 1) % views.length,
      ArrowLeft: (selected + views.length - 1) % views.length,
      Home: 0,
      End: views.length - 1,
    }[event.key]
    if (index === undefined) return
    event.preventDefault()
    setSelected(index)
    tabs.current?.querySelectorAll('button')[index]?.focus()
  }

  return (
    <section className="workspace" id="workspace" tabIndex={-1} aria-labelledby="workspace-heading">
      <div className="workspace__inner">
        <div className="workspace__heading">
          <h2 id="workspace-heading"><span>Investigate.</span>{' '}<span>Verify.</span>{' '}<em>Find the gaps.</em></h2>
          <p>See what your tests missed.</p>
        </div>
        <div className="workspace__visual">
          <GhostAnchor pose="detective" className="workspace__ghost" />
          <div className="workspace__frame" ref={frame}>
            <div className="workspace__topbar"><b>HAVOC / WORKSPACE</b><span>Illustrative demo</span></div>
            <div ref={tabs} className="workspace__tabs" role="tablist" aria-label="Verification views">
              {views.map(({ tab }, index) => (
                <button key={tab} id={`verification-tab-${index}`} role="tab" type="button"
                  aria-selected={selected === index} aria-controls={`verification-panel-${index}`}
                  tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={navigate}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="workspace__body">
              <div className="workspace__tree">
                <b>EXAMPLE REPOSITORY</b>
                <span>src/limits.ts</span>
                <span>tests/limits.test.ts</span>
              </div>
            <div className="workspace__panels">
            {views.map(({ title, rows }, index) => (
              <div key={title} className="workspace__panel" id={`verification-panel-${index}`}
                role="tabpanel" tabIndex={selected === index ? 0 : -1} aria-labelledby={`verification-tab-${index}`}
                hidden={selected !== index} inert={selected !== index}>
                <h3>{title}</h3>
                <ul>
                  {rows.map(([label, detail, result]) => (
                    <li key={label}>
                      <div><b>{label}</b><small>{detail}</small></div>
                      <span data-review={['Review', 'Survived', 'Missing'].includes(result)}>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
