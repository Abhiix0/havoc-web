import './Ghost.css'

export type GhostVariant = 'primary' | 'peeking' | 'icon'

type GhostProps = {
  variant?: GhostVariant
  className?: string
  title?: string
}

export function Ghost({
  variant = 'primary',
  className = '',
  title,
}: GhostProps) {
  const label = title ? { 'aria-label': title } : { 'aria-hidden': true }

  if (variant === 'icon') {
    return (
      <svg
        {...label}
        className={`ghost ghost--icon ${className}`}
        viewBox="0 0 64 64"
        role={title ? 'img' : undefined}
      >
        <path d="M10 52V31C10 15 21 6 33 6c13 0 21 9 21 24v22l-10-7-8 7-8-7-8 7z" />
        <ellipse cx="28" cy="27" rx="4" ry="7" fill="#0C0E10" />
        <ellipse cx="40" cy="27" rx="4" ry="7" fill="#0C0E10" />
      </svg>
    )
  }

  if (variant === 'peeking') {
    return (
      <svg
        {...label}
        className={`ghost ghost--peeking ${className}`}
        viewBox="0 0 180 150"
        role={title ? 'img' : undefined}
      >
        <path d="M8 138C18 105 26 68 47 39 66 12 104 9 132 28c29 20 35 65 40 110l-27-17-22 17-20-17-21 17-24-17z" />
        <ellipse cx="86" cy="65" rx="7" ry="12" fill="#0C0E10" />
        <ellipse cx="108" cy="62" rx="7" ry="12" fill="#0C0E10" />
        <path d="M23 137l18-12 20 12 20-12 20 12 20-12 23 12" fill="none" stroke="#0C0E10" strokeWidth="5" />
      </svg>
    )
  }

  return (
    <svg
      {...label}
      className={`ghost ghost--primary ${className}`}
      viewBox="0 0 220 180"
      role={title ? 'img' : undefined}
    >
      <path d="M10 170C22 132 30 78 60 38 86 4 139 7 168 40c31 35 24 91 42 130l-40-26-31 26-31-26-31 26z" />
      <ellipse cx="104" cy="80" rx="10" ry="16" fill="#0C0E10" />
      <ellipse cx="134" cy="80" rx="10" ry="16" fill="#0C0E10" />
      <path d="M35 170l21-20 28 20 28-20 28 20 29-20 39 20" fill="none" stroke="#0C0E10" strokeWidth="7" />
    </svg>
  )
}
