import './Mcp.css'

export function Mcp() {
  return (
    <section className="mcp" id="mcp" aria-labelledby="mcp-heading">
      <div className="mcp__inner">
        <p className="mcp__label">S04 / MCP integration</p>
        <h2 id="mcp-heading">
          Your agent writes the code.
          <strong>HAVOC challenges it.</strong>
        </h2>

        <div className="mcp__workflow" aria-label="Conceptual verification workflow">
          <div><span>01</span><b>AI coding agent</b></div>
          <i aria-hidden="true" />
          <div className="mcp__center"><span>02</span><b>HAVOC MCP</b></div>
          <i aria-hidden="true" />
          <div><span>03</span><b>Repository verification</b></div>
          <i aria-hidden="true" />
          <div><span>04</span><b>Evidence returned</b></div>
        </div>

        <div className="mcp__feedback" aria-label="Conceptual evidence feedback loop">
          <span>Evidence informs the next agent decision</span>
          <i aria-hidden="true" />
        </div>

        <p className="mcp__note">
          Conceptual integration only. No MCP compatibility or automated code
          changes are claimed until verified.
        </p>
      </div>
    </section>
  )
}
