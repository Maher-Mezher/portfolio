import { useEffect, useState } from 'react'
import Header from './components/layout/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Contact from './sections/Contact'
import Privacy from './sections/Privacy'
import ProjectPanel from './sections/ProjectPanel'
import CookieBanner from './sections/CookieBanner'
import Intro from './sections/Intro'
import RevealOnScroll from './components/RevealOnScroll'
import './styles/App.css'
import './styles/Responsive.css'   // keep as the last import

export default function App() {
  // which page is shown: the home page "/" or the privacy page "/privacy"
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const update = () => {
      setPath(window.location.pathname)
      if (window.lenis) window.lenis.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  return (
    <>
      <Header />

      {path === '/privacy' ? (
        <Privacy />
      ) : (
        <main>
          <Hero />
          <About />
          <Projects />
          <Services />
          <Contact />
        </main>
      )}

      <ProjectPanel />
      <CookieBanner />
      <Intro />
      <RevealOnScroll path={path} />
    </>
  )
}
