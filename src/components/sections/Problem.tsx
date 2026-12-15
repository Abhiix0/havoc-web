import { GhostAnchor } from '../motion/GhostCharacter'
import './Problem.css'

const layers = [
  'M1008 0 970 125 905 176 962 222 878 286 930 346 805 451 873 520 713 635 665 820H1440V0Z',
  'M1021 0 981 126 918 177 975 222 891 287 943 347 818 452 886 521 726 636 680 820H1440V0Z',
  'M1041 0 1000 128 938 179 996 224 912 289 963 350 840 455 909 524 750 640 704 820H1440V0Z',
]

export function Problem() {
  return (
    <section className="problem" id="problem" tabIndex={-1} aria-labelledby="problem-heading">
      <svg className="problem__surface" viewBox="0 0 1440 820" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="problem-ice" x1="0" y1="0" x2=".83" y2=".95">
            <stop stopColor="#a5e4ef" /><stop offset=".56" stopColor="#8bd4e3" /><stop offset="1" stopColor="#72b7c8" />
          </linearGradient>
          <linearGradient id="problem-abyss" x1=".82" y1=".03" x2=".48" y2=".95">
            <stop stopColor="#101719" /><stop offset=".58" stopColor="#0c0e10" /><stop offset="1" stopColor="#122229" />
          </linearGradient>
          <radialGradient id="problem-anomaly-light">
            <stop stopColor="#f5b54c" stopOpacity=".36" /><stop offset="1" stopColor="#f5b54c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path fill="url(#problem-ice)" d="M0 0H1015L971 127 906 178l57 46-85 64 53 61-125 104 67 68-160 114-48 158H0Z" />
        <g className="problem__contours" fill="none" stroke="#effbfc" strokeOpacity=".36" strokeWidth="1.15">
          <path d="M0 57C101 25 205 24 327 43S545 68 641 0" /><path d="M0 76C102 43 211 43 328 61s209 24 308-34" />
          <path d="M0 96C103 62 214 63 330 80s205 21 292-30" /><path d="M0 116C104 82 217 83 332 99s197 18 277-25" />
          <path d="M0 753C118 686 240 690 339 744s181 68 288 28" /><path d="M0 775C117 708 238 712 336 765s180 67 296 26" />
          <path d="M0 798C116 731 236 735 333 786s182 67 308 24" /><path d="M0 819C115 754 234 756 330 807s190 67 326 21" />
        </g>
        <path className="problem__cavity" d="M1015 0H1440V820H665l48-185 160-114-67-68 125-104-53-61 85-64-57-46 65-51Z" fill="url(#problem-abyss)" />
        <g className="problem__planes">
          <path className="problem__edge problem__edge--outer" d={layers[0]} fill="#2d3036" />
          <path className="problem__edge problem__edge--middle" d={layers[1]} fill="#252b2d" />
          <path className="problem__edge problem__edge--inner" d={layers[2]} fill="#14181c" />
        </g>
        <g className="problem__highlights" fill="none" stroke="#8bd4e3" strokeOpacity=".7" strokeWidth="2">
          <path d="m1015 0-44 127-65 51 57 46-85 64 53 61-125 104 67 68-160 114" />
          <path d="m1015 0-33 125-63 52 57 45-84 65" strokeOpacity=".28" />
        </g>
        <g className="problem__terrain" fill="none" stroke="#4db8c9" strokeOpacity=".34">
          <path d="M690 820c93-86 155-91 227-58s151 37 229-18 186-89 294-32" />
          <path d="M681 820c96-101 164-111 241-76s153 32 232-27 177-82 286-25" />
          <path d="M673 820c98-116 171-131 254-94s157 27 238-37 168-76 277-19" />
          <path d="M665 820c101-132 179-150 267-112s160 21 245-48 157-69 266-12" />
        </g>
        <g className="problem__bug" transform="translate(1218 346)">
          <circle className="problem__aura" r="106" fill="url(#problem-anomaly-light)" />
          <circle className="problem__ring problem__ring--outer" r="60" />
          <circle className="problem__ring problem__ring--inner" r="43" />
          <path className="problem__brackets" d="M-82-42v-18h18m128 0h18v18M-82 42v18h18m128 0h18V42" />
          <g className="problem__beetle" fill="none" stroke="#ffc35d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cy="2" rx="13" ry="22" /><path d="M0-20v42M-9-10l-12-10m30 10 12-10M-12 0l-14-2m38 2 14-2M-10 12l-11 10m30-10 11 10M-4-26l-7-9m11 9 7-9" />
            <path d="M0-17c-5-9-12-11-17-10m17 10c5-9 12-11 17-10" />
          </g>
        </g>
      </svg>
      <div className="problem__inner">
        <h2 id="problem-heading"><span>Tests pass.</span><span>Builds succeed.</span><em>Bugs survive.</em></h2>
        <svg className="problem__underline" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 24C154 3 377 2 596 19" /></svg>
        <GhostAnchor pose="skeptical" className="problem__ghost" />
        <span className="problem__discovery" aria-hidden="true"><i /><i /><i /></span>
      </div>
    </section>
  )
}
