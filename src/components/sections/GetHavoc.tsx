import { GhostAnchor } from '../motion/GhostCharacter'
import { product } from '../../config/product'
import './GetHavoc.css'

function contour(cx: number, cy: number, radius: number, flattening: number) {
  const samples = 65
  return Array.from({ length: samples }, (_, index) => {
    const angle = (index / (samples - 1)) * 2 * Math.PI
    const relief = 1 + .2 * Math.cos(3 * angle + .85) + .09 * Math.sin(5 * angle - .4)
    const x = cx + radius * Math.cos(angle) * relief
    const y = cy + radius * Math.sin(angle) * relief * flattening - (x - cx) * .21
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ') + 'Z'
}

const summitContours = Array.from({ length: 16 }, (_, index) => contour(1070, 190, 55 + index * 27, .66))
const valleyContours = Array.from({ length: 13 }, (_, index) => contour(370, 730, 68 + index * 34, .59))

export function GetHavoc() {
  const { distribution, productRepositoryUrl } = product
  const download = distribution.releaseState === 'available' ? distribution.releaseUrl : null
  return (
    <section className="get-havoc" id="download" tabIndex={-1} aria-labelledby="download-heading">
      <svg aria-hidden="true" className="uncharted__contours" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice">
        <g fill="none" vectorEffect="non-scaling-stroke">
          {[...summitContours, ...valleyContours].map((path) => <path d={path} pathLength="1" key={path} />)}
        </g>
      </svg>
      <div className="get-havoc__inner">
        <h2 id="download-heading"><span>Get</span>{' '}<em>HAVOC.</em></h2>
        <div className="uncharted__copy">
          <p>Ship with evidence.</p>
          <div className="get-havoc__actions">
            {download
              ? <a className="uncharted__action" href={download}>Get HAVOC <span aria-hidden="true">↗</span></a>
              : <span className="uncharted__action">Release unavailable</span>}
            {productRepositoryUrl && <a href={productRepositoryUrl}>GitHub <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
        <GhostAnchor pose="heroic" className="uncharted__ghost" />
      </div>
      <svg aria-hidden="true" className="uncharted__terrain" viewBox="0 0 1440 360" preserveAspectRatio="none">
        <path fill="var(--ink-accent)" d="M0 360 245 320 490 270 634 220 727 247 868 143 923 159 1067 52 1140 76 1182 57 1315 150 1440 193V360Z" />
        <path fill="var(--ghost-slate)" d="m450 360 310-139 108-78 55 16 144-107-45 125-105 69-104-3-196 117Z" />
        <path fill="var(--ghost-void)" d="m343 360 219-36 141-55 90 8 124-31 105-69 118-101 42-19 52 135 206 97v71Z" />
        <path fill="var(--ghost-alloy)" d="m1022 177 118-101 42-19-38 72-72 70-133 59-107 102H712l100-93 105-21Z" />
        <path fill="var(--ghost-carbon)" d="m1182 57 133 93 125 43v96l-206-97Z" />
        <g className="uncharted__terrain-lines">
          <path d="M504 360c80-24 155-35 244-61 76-22 136 3 195-12 107-26 169-107 254-84 75 20 127 80 243 68" />
          <path d="M611 360c133-47 208-36 303-47 118-13 201-110 282-84 81 26 144 84 244 68" />
          <path d="M766 360c104-37 148 0 246-46 98-46 133-78 190-59 87 30 139 77 238 70" />
          <path d="M929 360c50-5 89-26 131-47 78-39 114-46 147-31 68 31 120 63 233 69" />
        </g>
      </svg>
    </section>
  )
}
