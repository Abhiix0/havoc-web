import './PhantomWorld.css'
import './phantomContinuity.css'

export function PhantomWorld() {
  return (
    <div className="phantom-world" aria-hidden="true" data-phantom-world>
      <svg className="phantom-world__plane phantom-world__far" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="phantom-grid" width="49" height="49" patternUnits="userSpaceOnUse">
            <path d="M49 0H0V49" fill="none" stroke="#8bd4e3" strokeOpacity=".23" />
          </pattern>
          <linearGradient id="phantom-line" x2="1" y2="0">
            <stop stopColor="#8bd4e3" stopOpacity="0" /><stop offset=".7" stopColor="#8bd4e3" stopOpacity=".6" />
            <stop offset="1" stopColor="#dcebf0" stopOpacity=".12" />
          </linearGradient>
        </defs>
        <path d="M320 900 875 20l565 48v832Z" fill="#192e37" />
        <path d="M400 900 873 70l567 35v795Z" fill="url(#phantom-grid)" />
        <path d="m726 190 652 16m-673 21 722 13m-942 482 821-112m-844 148 846-115" fill="none" stroke="url(#phantom-line)" />
        <path d="M1110 25v42m-21-21h42M620 699v28m-14-14h28M1300 735v36m-18-18h36" fill="none" stroke="#8bd4e3" strokeOpacity=".45" />
      </svg>
      <svg className="phantom-world__plane phantom-world__middle" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="phantom-glacier" x1=".03" y1="1" x2=".88" y2=".06">
            <stop stopColor="#24434f" /><stop offset=".57" stopColor="#71b6c8" /><stop offset="1" stopColor="#dcebf0" />
          </linearGradient>
        </defs>
        <path d="M630 900 1142 58l298 77v765Z" fill="url(#phantom-glacier)" />
        <path d="m1142 58 45 327 253-250Z" fill="#dcebf0" fillOpacity=".8" />
        <path d="M630 900 1187 385l253-250v765Z" fill="#8bd4e3" fillOpacity=".64" />
        <path d="m707 900 317-450 145-103m-142 284 413-308M1142 58l45 327" fill="none" stroke="#dcebf0" strokeOpacity=".53" />
      </svg>
      <svg className="phantom-world__plane phantom-world__near" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path d="m1010 900 324-453 106 43v410Z" fill="#14181c" />
        <path d="m1010 900 324-453 39 160-278 293Z" fill="#293b43" />
        <path d="m1160 900 280-153v153Z" fill="#0c0e10" />
        <path d="m1050 900 300-390m-215 390 245-282" stroke="#8bd4e3" strokeOpacity=".34" />
      </svg>
    </div>
  )
}
