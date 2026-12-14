import { GhostAnchor } from '../motion/GhostCharacter'
import { product } from '../../config/product'
import './GetHavoc.css'

export function GetHavoc() {
  const { distribution, productRepositoryUrl } = product
  const download = distribution.releaseState === 'available' ? distribution.releaseUrl : null
  return (
    <section className="get-havoc" id="download" tabIndex={-1} aria-labelledby="download-heading">
      <img className="uncharted__contours landscape-depth" src="/uncharted-contours.svg" alt="" loading="lazy" decoding="async" />
      <svg className="landscape__far landscape-depth" viewBox="0 0 1440 600" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="far-ridges" x2="0" y2="1">
            <stop stopColor="#dcebf0" /><stop offset="1" stopColor="#4a8294" />
          </linearGradient>
        </defs>
        <path d="M0 530 160 389 235 408 343 301 472 365 602 240 680 292 769 183 903 255 1005 103 1110 242 1200 148 1440 286V600H0Z" fill="url(#far-ridges)" />
        <path d="m603 240 77 52 89-109 57 166-168 41-130 137-153 73 108-211Zm402-137 105 139 90-94 79 213-181 39-119-70-97 34Z" fill="#dcebf0" opacity=".54" />
        <path d="m0 568 235-132 143-7 110-53 164-34 94-61 145 23 117-65 125 68 108-55 199 87M0 588l240-119 165-12 96-44 198-41 63-63 129 28 136-64 106 62 110-50 197 79" fill="none" stroke="#dcebf0" strokeOpacity=".52" />
      </svg>
      <svg className="landscape__middle landscape-depth" viewBox="0 0 1440 680" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="summit-rock" x1=".08" y1="1" x2=".88" y2=".17">
            <stop stopColor="#18313c" /><stop offset=".64" stopColor="#427585" /><stop offset="1" stopColor="#9bd5e1" />
          </linearGradient>
        </defs>
        <path d="M0 680 294 564 380 512 480 524 611 435 720 461 844 286 903 309 1000 178 1081 244 1162 231 1260 334 1440 295V680Z" fill="url(#summit-rock)" />
        <path d="m1000 178-16 205-143 90-95 207h442l-43-137 17-312-81 13Z" fill="#2d4c59" />
        <path d="m844 286 40 113 100-16 16-205-97 131Zm318-55-17 312 115-209 180-39-63 174-171 211h234V295Z" fill="#428598" />
        <path d="m610 435 110 26 124-175 40 113-117 158-182 123H377l103-156Z" fill="#234553" />
        <path d="m1000 178 81 66 81-13-90 112-72-58-54 67ZM611 435l109 26 124-175 26 70-114 157Z" fill="#dcebf0" opacity=".58" />
        <path d="m480 524 187 87 217-212 100-16 100 163 176-212m-539 346 76-164 173-90 102-83 73 200 232-74m-232 74-61 3 98 134" fill="none" stroke="#8bd4e3" strokeOpacity=".52" />
      </svg>
      <div className="get-havoc__inner">
        <h2 id="download-heading"><span>Get</span>{' '}<em>HAVOC.</em></h2>
        <div className="uncharted__copy">
          <p>Ship with evidence.</p>
          <div className="get-havoc__actions">
            {download
              ? <a className="uncharted__action" href={download}>Get HAVOC <span aria-hidden="true">&#8599;</span></a>
              : <span className="uncharted__action">Release unavailable</span>}
            {productRepositoryUrl && <a href={productRepositoryUrl}>GitHub <span aria-hidden="true">&#8599;</span></a>}
          </div>
        </div>
        <GhostAnchor pose="heroic" className="uncharted__ghost" />
      </div>
      <svg className="landscape__near landscape-depth" viewBox="0 0 1440 520" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="near-rock" x1="0" y1="0" x2=".2" y2="1">
            <stop stopColor="#365662" /><stop offset=".77" stopColor="#14181c" /><stop offset="1" stopColor="#0c0e10" />
          </linearGradient>
        </defs>
        <path d="M0 520 245 440 398 462 572 348 632 360 789 194 880 206 1035 106 1131 157 1185 147 1300 258 1440 198V520Z" fill="url(#near-rock)" />
        <path d="m789 194 91 12 155-100-37 105-85 70-159 27-53 91-194 121H245l153-58 174-114 60 12Z" fill="#243942" />
        <path d="m1035 106 96 51 54-10 115 111 140-60v322H662l129-103 122-136 85-70Z" fill="#0c0e10" fillOpacity=".64" />
        <path d="m1035 106 96 51-39 87-94-33Zm150 41 115 111 140-60-111 115-161-75Z" fill="#34545f" />
        <g fill="none" stroke="#76b9cd" strokeOpacity=".56">
          <path d="M366 520c139-31 205-54 290-105 100-59 163-34 266-97 76-46 125-107 198-73 81 37 160 81 320 54"/>
          <path d="M458 520c102-29 155-50 226-88 109-58 157-29 253-89 76-47 129-108 189-75 81 44 181 87 314 53"/>
          <path d="M542 520c88-29 118-52 188-76 75-26 153-35 224-79 88-55 125-95 176-68 89 49 177 73 310 52"/>
          <path d="M674 520c61-40 135-47 225-86 91-39 186-146 244-108 73 48 186 63 297 54"/>
        </g>
      </svg>
    </section>
  )
}
