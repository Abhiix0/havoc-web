import { product } from '../../config/product'
import './GetHavoc.css'

export function GetHavoc() {
  return (
    <section className="get-havoc" id="download" aria-labelledby="download-heading">
      <div className="get-havoc__inner">
        <p>S05 / Get HAVOC</p>
        <h2 id="download-heading">Get HAVOC.</h2>
        <div className="get-havoc__actions">
          <span aria-disabled="true" title="No verified release is available">
            Release unavailable
          </span>
          <a
            href={product.productRepositoryUrl ?? product.websiteSourceRepositoryUrl}
            target="_blank"
            rel="noreferrer"
          >
            {product.productRepositoryUrl ? 'View product repository' : 'View website source'} ↗
          </a>
          {product.distribution.documentationUrl && (
            <a href={product.distribution.documentationUrl}>Documentation</a>
          )}
        </div>
        <small>Release version, installation commands, platforms and license are not yet verified.</small>
      </div>
    </section>
  )
}
