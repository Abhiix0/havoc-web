import { Ghost } from '../ui/Ghost'
import './Workspace.css'

const panes = [
  ['Repository analysis', 'Controlled execution', 'Evidence'],
  ['Mutation analysis', 'Failure paths', 'Findings'],
  ['Verification output', 'Readiness context', 'Review gaps'],
]

export function Workspace() {
  return (
    <section className="workspace" id="workspace" aria-labelledby="workspace-heading">
      <div className="workspace__inner">
        <div className="workspace__heading">
          <p>S03 / The workspace</p>
          <h2 id="workspace-heading">
            Explore <strong>HAVOC</strong> in action.
          </h2>
        </div>

        <div className="workspace__frame" aria-label="Illustrative HAVOC workspace">
          <div className="workspace__topbar">
            <span>HAVOC</span>
            <i className="workspace__file">workspace / verification</i>
            <i />
          </div>
          <div className="workspace__body">
            <aside className="workspace__rail" aria-hidden="true">
              {['01', '02', '03', '04', '05'].map((item) => <b key={item}>{item}</b>)}
            </aside>
            <div className="workspace__panes">
              {panes.map((pane) => (
                <div className="workspace__pane" key={pane[0]}>
                  {pane.map((item) => <span key={item}>{item}</span>)}
                </div>
              ))}
            </div>
            <aside className="workspace__analysis">
              <span>Verification context</span>
              <b>ILLUSTRATIVE</b>
              <div className="workspace__bars">
                <i /><i /><i /><i />
              </div>
            </aside>
          </div>
          <Ghost variant="icon" className="workspace__ghost" title="" />
        </div>

        <p className="workspace__caption">
          Illustrative workspace presentation. No diagnostic results or
          readiness scores are implied.
        </p>
      </div>
    </section>
  )
}
