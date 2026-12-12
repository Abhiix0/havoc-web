import './ProductShowcase.css'

export function ProductShowcase() {
  return (
    <figure
      className="product-showcase"
      id="product-preview"
      aria-label="Illustrative HAVOC workspace preview"
    >
      <div className="product-showcase__frame">
        <div className="product-showcase__topbar">
          <span className="product-showcase__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>HAVOC</span>
          <span className="product-showcase__document">verification / repository</span>
          <i />
        </div>

        <div className="product-showcase__body">
          <aside className="product-showcase__rail" aria-hidden="true">
            <b>01</b><b>02</b><b>03</b><b>04</b><b>05</b>
          </aside>

          <div className="product-showcase__repository">
            <span>Repository</span>
            <b>src / services</b>
            <b>src / runtime</b>
            <b>tests / evidence</b>
            <b>analysis / findings</b>
          </div>

          <div className="product-showcase__editor">
            <div className="product-showcase__editor-head">
              <span>Verification evidence</span>
              <i>ILLUSTRATIVE</i>
            </div>
            <div className="product-showcase__analysis">
              <div>
                <span>Repository analysis</span>
                <i />
              </div>
              <div>
                <span>Controlled execution</span>
                <i />
              </div>
              <div>
                <span>Mutation analysis</span>
                <i />
              </div>
              <div>
                <span>Findings</span>
                <i />
              </div>
            </div>
            <div className="product-showcase__evidence">
              <span>Evidence output</span>
              <b /><b /><b /><b />
            </div>
          </div>

          <aside className="product-showcase__status">
            <strong>Findings</strong>
            <div><span>Evidence</span><i className="status-evidence" /></div>
            <div><span>Needs review</span><i className="status-review" /></div>
            <div><span>Not observed</span><i className="status-gap" /></div>
            <b>ILLUSTRATIVE</b>
          </aside>
        </div>
      </div>
      <figcaption>Illustrative product preview</figcaption>
    </figure>
  )
}
