import './App.css'
import SiteNavbar from './components/SiteNavbar.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Journey from './sections/Journey.jsx'
import Testimonials from './sections/Testimonials.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

function App() {
  return (
    <>
      <a className="ha-skip-link" href="#main">
        Skip to content
      </a>
      <SiteNavbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
