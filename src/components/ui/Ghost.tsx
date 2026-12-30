import './Ghost.css'

export type GhostVariant = 'mark' | 'wink' | 'mcp'

type GhostProps = {
  variant?: GhostVariant
  className?: string
  title?: string
}

export function Ghost({
  variant = 'mark',
  className = '',
  title,
}: GhostProps) {
  const label = title ? { 'aria-label': title } : { 'aria-hidden': true }

  if (variant === 'mcp') {
    return (
      <svg
        {...label}
        className={`ghost ghost--mcp ${className}`}
        viewBox="0 0 64 64"
        role={title ? 'img' : undefined}
      >
        <path
          d="M12 49c4-12 7-26 14-35 7-8 19-7 25 2 5 8 5 22 9 33-5 1-9-2-12-5-4 5-10 6-15 1-5 5-12 6-21 4Z"
          fill="var(--havoc-ivory)"
          stroke="var(--havoc-void)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <ellipse cx="29" cy="27" rx="3.2" ry="6.2" transform="rotate(8 29 27)" fill="var(--havoc-void)" />
        <ellipse cx="40" cy="28" rx="3.2" ry="6.2" transform="rotate(8 40 28)" fill="var(--havoc-void)" />
      </svg>
    )
  }

  if (variant === 'wink') {
    return (
      <svg
        {...label}
        className={`ghost ghost--wink ${className}`}
        viewBox="0 0 80 68"
        role={title ? 'img' : undefined}
      >
        <g className="ghost__sparks" stroke="var(--havoc-glacier)" strokeWidth="2.4" strokeLinecap="round">
          <line x1="59" y1="16" x2="64" y2="9" />
          <line x1="63" y1="22" x2="71" y2="18" />
          <line x1="64" y1="29" x2="71" y2="29" />
        </g>
        <path
          className="ghost__body"
          d="M8 58c6-12 8-28 16-39 7-10 20-11 27-2 7 9 6 26 11 40-5 2-10-1-13-4-4 5-11 6-16 1-5 5-12 6-17 1-3 3-5 4-8 3Z"
          fill="var(--havoc-ivory)"
        />
        <ellipse cx="32" cy="31" rx="3.3" ry="6.2" fill="var(--havoc-void)" />
        <path
          d="M40.5 32.5c2.2-3 5.2-3 7.4 0"
          fill="none"
          stroke="var(--havoc-void)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M34 42c3.5 3 7.5 2.5 10.5-1"
          fill="none"
          stroke="var(--havoc-void)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  return (
    <svg
      {...label}
      className={`ghost ghost--mark ${className}`}
      viewBox="0 0 80 68"
      role={title ? 'img' : undefined}
    >
      <g className="ghost__sparks" stroke="var(--havoc-glacier)" strokeWidth="2.4" strokeLinecap="round">
        <line x1="59" y1="16" x2="64" y2="9" />
        <line x1="63" y1="22" x2="71" y2="18" />
        <line x1="64" y1="29" x2="71" y2="29" />
      </g>
      <path
        className="ghost__body"
        d="M8 58c6-12 8-28 16-39 7-10 20-11 27-2 7 9 6 26 11 40-5 2-10-1-13-4-4 5-11 6-16 1-5 5-12 6-17 1-3 3-5 4-8 3Z"
        fill="var(--havoc-ivory)"
      />
      <ellipse className="ghost__eye" cx="31" cy="31" rx="3.2" ry="6.2" fill="var(--havoc-void)" />
      <ellipse className="ghost__eye" cx="43" cy="31" rx="3.2" ry="6.2" fill="var(--havoc-void)" />
    </svg>
  )
}
