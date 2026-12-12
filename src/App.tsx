import { useCallback, useState } from 'react'
import { Hero } from './components/sections/Hero'
import { Problem } from './components/sections/Problem'
import { Workspace } from './components/sections/Workspace'
import { Mcp } from './components/sections/Mcp'
import { GetHavoc } from './components/sections/GetHavoc'
import { Footer } from './components/sections/Footer'
import { PixelBreach } from './components/motion/PixelBreach'
import { GhostJourney } from './components/motion/GhostJourney'

function App() {
  const [breachComplete, setBreachComplete] = useState(false)
  const completeBreach = useCallback(() => setBreachComplete(true), [])

  return (
    <>
      {!breachComplete && <PixelBreach onComplete={completeBreach} />}
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content" tabIndex={-1}>
        <Hero entered={breachComplete} />
        <Problem />
        <Workspace />
        <Mcp />
        <GetHavoc />
      </main>
      <Footer />
      <GhostJourney />
    </>
  )
}

export default App
