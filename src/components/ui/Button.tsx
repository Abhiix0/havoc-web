import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button className={`button button--${variant}`} type={type} {...props}>
      {children}
    </button>
  )
}
