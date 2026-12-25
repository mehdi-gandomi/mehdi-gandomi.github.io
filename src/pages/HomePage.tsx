import Nav from '../components/Nav'
import Hero from '../components/Hero'
import About from '../components/About'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Services from '../components/Services'
import Education from '../components/Education'
import Languages from '../components/Languages'
import Blog from '../components/Blog'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { useHashScroll } from '../hooks/useHashScroll'

export default function HomePage() {
  useHashScroll()
  return (
    <div style={{ position: 'relative' }}>
      <Nav />
      <main>
        <Hero />
        <div style={{ borderTop: '1px solid #141414' }}>
          <About />
        </div>
        <div style={{ borderTop: '1px solid #141414' }}>
          <Experience />
        </div>
        <div style={{ borderTop: '1px solid #141414' }}>
          <Projects />
        </div>
        <div style={{ borderTop: '1px solid #141414' }}>
          <Skills />
        </div>
        <div style={{ borderTop: '1px solid #141414' }}>
          <Services />
        </div>
        <div style={{ borderTop: '1px solid #141414' }}>
          <Education />
        </div>
        <div style={{ borderTop: '1px solid #141414' }}>
          <Languages />
        </div>
        <div style={{ borderTop: '1px solid #141414' }}>
          <Blog />
        </div>
        <div style={{ borderTop: '1px solid #141414' }}>
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}
