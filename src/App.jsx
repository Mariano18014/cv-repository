import './styles/Reveal.css'
import useRevealOnScroll from './hooks/useRevealOnScroll'
import SkipLink from './components/SkipLink'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AboutMe from './pages/AboutMe'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Education from './pages/Education'
import Technology from './pages/Technology'
import ContactNetworks from './pages/ContactNetworks'

const MAIN_CONTENT_ID = 'main-content'

// <main> marks the page content for screen readers (their "go to main" shortcut lands here).
// tabIndex -1 lets the skip link move keyboard focus into it, not only scroll to it.
function App() {
  useRevealOnScroll()

  return (
    <>
      <SkipLink targetId={MAIN_CONTENT_ID} />
      <Navbar />

      <main id={MAIN_CONTENT_ID} tabIndex={-1}>
        <Home />
        <AboutMe />
        <Projects />
        <Experience />
        <Education />
        <Technology />
        <ContactNetworks />
      </main>
    </>
  )
}

export default App
