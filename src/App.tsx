import { useCallback, useState } from 'react'
import { Hero } from './components/sections/Hero'
import { PixelBreach } from './components/motion/PixelBreach'

function App() {
  const [breachComplete, setBreachComplete] = useState(false)
  const completeBreach = useCallback(() => setBreachComplete(true), [])

  return (
    <>
      {!breachComplete && <PixelBreach onComplete={completeBreach} />}
      <Hero />
    </>
  )
}

export default App
