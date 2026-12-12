import { useCallback, useState } from 'react'
import { Hero } from './components/sections/Hero'
import { Problem } from './components/sections/Problem'
import { Workspace } from './components/sections/Workspace'
import { Mcp } from './components/sections/Mcp'
import { PixelBreach } from './components/motion/PixelBreach'

function App() {
  const [breachComplete, setBreachComplete] = useState(false)
  const completeBreach = useCallback(() => setBreachComplete(true), [])

  return (
    <>
      {!breachComplete && <PixelBreach onComplete={completeBreach} />}
      <Hero />
      <Problem />
      <Workspace />
      <Mcp />
    </>
  )
}

export default App
