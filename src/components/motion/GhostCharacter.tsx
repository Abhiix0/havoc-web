type Pose = 'curious' | 'skeptical' | 'detective' | 'symbol' | 'heroic' | 'farewell'

export function GhostAnchor({ pose, className = '' }: { pose: Pose; className?: string }) {
  return (
    <span aria-hidden="true" className={`ghost-anchor ${className}`} data-ghost-pose={pose}>
      <GhostCharacter pose={pose} />
      {pose === 'farewell' && <GhostForegroundHands />}
    </span>
  )
}

export function GhostForegroundHands() {
  return (
    <svg aria-hidden="true" className="journey-ghost journey-foreground-hands" viewBox="0 0 260 190">
      <GhostHands />
    </svg>
  )
}

function GhostHands() {
  return (
    <g className="journey-hands">
      <ellipse cx="60" cy="137" rx="19" ry="13" transform="rotate(-13 60 137)" />
      <ellipse cx="174" cy="134" rx="17" ry="12" transform="rotate(16 174 134)" />
    </g>
  )
}

export function GhostCharacter({ pose }: { pose?: Pose }) {
  return (
    <svg aria-hidden="true" className="journey-ghost" data-pose={pose} viewBox="0 0 260 190">
      <g className="journey-scarf journey-scarf-tail">
        <path d="M145 93c37 13 52-32 99-14-21 3-20 28-49 34-15 3-33-3-50-12Z" />
      </g>
      <path className="journey-body" d="M18 167c42-24 39-84 72-120 25-28 65-29 86-3 22 27 10 93 42 123-20 4-35-6-44-13-9 14-30 17-45 3-13 14-33 14-47 0-15 16-41 21-64 10Z" />
      <g className="journey-eyes">
        <ellipse cx="125" cy="73" rx="8" ry="14" transform="rotate(19 125 73)" />
        <ellipse className="journey-right-eye" cx="151" cy="77" rx="8" ry="14" transform="rotate(19 151 77)" />
      </g>
      <path className="journey-wink" d="m143 77 8-4 8 5" />
      <path className="journey-brows" d="m116 58 17 5m12 2 15-2" />
      <path className="journey-mouth" d="M126 91q8 9 18 0" />
      <path className="journey-frown" d="M126 97q7-7 13 0" />
      <g className="journey-lens" transform="rotate(26 192 72)">
        <path d="M192 78v45" />
        <circle cx="192" cy="61" r="23" />
        <circle cx="192" cy="61" r="16" />
      </g>
      <g className="journey-scarf">
        <path d="M61 113c36 7 68-25 120-22l3 16c-56 2-76 37-128 25Z" />
      </g>
      <GhostHands />
    </svg>
  )
}
