import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Projects from './sections/Projects/Projects'
import Services from './sections/Services/Services'
import Contact from './sections/Contact/Contact'
import Privacy from './pages/Privacy/Privacy'
import ProjectPanel from './components/ProjectPanel/ProjectPanel'
import CookieBanner from './components/CookieBanner/CookieBanner'
import Intro from './animations/Intro/Intro'
import RevealOnScroll from './animations/ScrollReveal/RevealOnScroll'
import './styles/App.css'
import './styles/Responsive.css'   // keep as the last import

// the sections of the home page, from top to bottom
const sections = [Hero, About, Projects, Services, Contact]

export default function App() {
  // The first screen is shown right away. The other sections follow one by one behind the
  // opening animation, so a phone never has to build the whole page in one go.
  const [ready, setReady] = useState(1)
  const complete = ready >= sections.length

  useEffect(() => {
    if (complete) return
    const timer = setTimeout(() => setReady(ready + 1))
    return () => clearTimeout(timer)
  }, [ready, complete])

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
          {sections.slice(0, ready).map((Section, index) => <Section key={index} />)}
        </main>
      )}

      <Intro />
      {complete && (
        <>
          <ProjectPanel />
          <CookieBanner />
          <RevealOnScroll path={path} />
        </>
      )}
    </>
  )
}
