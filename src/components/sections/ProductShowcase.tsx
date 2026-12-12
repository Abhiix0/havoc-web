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
        </div>

        <div className="product-showcase__body">
          <aside className="product-showcase__rail" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </aside>

          <div className="product-showcase__editor">
            <span className="product-showcase__label">WORKSPACE / PREVIEW</span>
            <div className="product-showcase__code" aria-hidden="true">
              <i /><i /><i /><i /><i /><i /><i /><i />
            </div>
          </div>

          <aside className="product-showcase__status">
            <strong>Verification</strong>
            <div><span>Evidence</span><i /></div>
            <div><span>Failures</span><i /></div>
            <div><span>Unverified</span><i /></div>
            <b>ILLUSTRATIVE</b>
          </aside>
        </div>
      </div>
      <figcaption>Illustrative product preview</figcaption>
    </figure>
  )
}
