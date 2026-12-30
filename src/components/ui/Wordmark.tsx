import { Ghost } from './Ghost'
import './Wordmark.css'

type WordmarkProps = {
  size?: 'nav' | 'footer'
  wink?: boolean
}

export function Wordmark({ size = 'nav', wink = false }: WordmarkProps) {
  return (
    <span className={`wordmark wordmark--${size}`}>
      <span className="wordmark__text">HAVOC</span>
      <Ghost variant={wink ? 'wink' : 'mark'} className="wordmark__ghost" />
    </span>
  )
}
