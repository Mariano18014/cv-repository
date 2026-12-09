import './styles/Reveal.css'
import useRevealOnScroll from './hooks/useRevealOnScroll'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AboutMe from './pages/AboutMe'
import Experience from './pages/Experience'
import Education from './pages/Education'
import Technology from './pages/Technology'
import ContactNetworks from './pages/ContactNetworks'

function App() {
  useRevealOnScroll()

  return (
    <>
      <Navbar />
      <Home />
      <AboutMe />
      <Experience />
      <Education />
      <Technology />
      <ContactNetworks />
    </>
  )
}

export default App
