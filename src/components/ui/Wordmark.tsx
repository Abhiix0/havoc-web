import { Ghost } from './Ghost'
import './Wordmark.css'

type WordmarkProps = {
  compact?: boolean
}

export function Wordmark({ compact = false }: WordmarkProps) {
  return (
    <div className={`wordmark${compact ? ' wordmark--compact' : ''}`}>
      <span>HAVOC</span>
      <Ghost variant="icon" className="wordmark__ghost" />
    </div>
  )
}
