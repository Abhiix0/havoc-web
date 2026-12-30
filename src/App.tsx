import { Navigation } from './components/sections/Navigation'
import { Hero } from './components/sections/Hero'
import { Workspace } from './components/sections/Workspace'
import { Mcp } from './components/sections/Mcp'
import { GetHavoc } from './components/sections/GetHavoc'
import { Footer } from './components/sections/Footer'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Workspace />
        <Mcp />
        <GetHavoc />
      </main>
      <Footer />
    </>
  )
}

export default App
