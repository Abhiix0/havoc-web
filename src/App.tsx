import { lazy, Suspense, useCallback, useState, useSyncExternalStore, type ComponentType } from 'react'
import { Hero } from './components/sections/Hero'
import { Problem } from './components/sections/Problem'
import { Workspace } from './components/sections/Workspace'
import { Mcp } from './components/sections/Mcp'
import { GetHavoc } from './components/sections/GetHavoc'
import { Footer } from './components/sections/Footer'
import { PixelBreach } from './components/motion/PixelBreach'
import { PhantomWorld } from './components/motion/PhantomWorld'
const PhantomMotion = lazy<ComponentType>(() => import('./components/motion/PhantomMotion').then(
  ({ PhantomMotion }) => ({ default: PhantomMotion }),
  () => ({ default: () => null }),
))

const motionQuery = '(prefers-reduced-motion: reduce)'

function watchMotionPreference(change: () => void) {
  const media = window.matchMedia(motionQuery)
  media.addEventListener('change', change)
  return () => media.removeEventListener('change', change)
}

function canAnimate() {
  return !window.matchMedia(motionQuery).matches
}

function App() {
  const [breachComplete, setBreachComplete] = useState(false)
  const motionEnabled = useSyncExternalStore(watchMotionPreference, canAnimate)
  const completeBreach = useCallback(() => setBreachComplete(true), [])

  return (
    <>
      {!breachComplete && <PixelBreach onComplete={completeBreach} />}
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PhantomWorld />
      <main id="main-content" tabIndex={-1}>
        <Hero entered={breachComplete} />
        <Problem />
        <Workspace />
        <Mcp />
        <GetHavoc />
      </main>
      <Footer />
      {breachComplete && motionEnabled && (
        <Suspense fallback={null}>
          <PhantomMotion />
        </Suspense>
      )}
    </>
  )
}

export default App
