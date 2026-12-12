import type { ReactNode } from 'react'
import './Section.css'

type SectionProps = {
  children: ReactNode
  label: string
  className?: string
}

export function Section({ children, label, className = '' }: SectionProps) {
  return (
    <section className={`section ${className}`} aria-label={label}>
      <div className="section__inner">{children}</div>
    </section>
  )
}
