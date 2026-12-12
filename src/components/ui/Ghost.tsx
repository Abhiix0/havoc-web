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
        <path d="M12 50V30C12 15 22 7 33 7s19 8 19 23v20l-9-6-8 6-8-6-9 6z" />
        <ellipse cx="29" cy="27" rx="4" ry="7" fill="#0C0E10" />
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
        <path d="M9 137C23 102 28 60 54 31c21-23 57-23 78-5 20 17 28 50 39 111l-28-16-20 16-20-16-20 16-20-16z" />
        <ellipse cx="87" cy="62" rx="7" ry="11" fill="#0C0E10" />
        <ellipse cx="108" cy="62" rx="7" ry="11" fill="#0C0E10" />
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
      <path d="M12 170C25 132 31 74 66 33c27-31 76-28 101 5 26 35 18 91 41 132l-38-25-30 25-30-25-30 25z" />
      <ellipse cx="105" cy="78" rx="10" ry="16" fill="#0C0E10" />
      <ellipse cx="133" cy="78" rx="10" ry="16" fill="#0C0E10" />
      <path d="M35 170l21-20 28 20 28-20 28 20 29-20 39 20" fill="none" stroke="#0C0E10" strokeWidth="7" />
    </svg>
  )
}
