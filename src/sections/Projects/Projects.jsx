import { useEffect, useRef, useState } from 'react'
import CursorLabel from './CursorLabel'
import nasserScreenshot from '../../assets/images/projects/nasser-cell-screenshot.webp'
import tioVastoScreenshot from '../../assets/images/projects/tio-vasto-screenshot.webp'
import nasserLogo from '../../assets/images/clients/nasser-cell-logo.svg'
import tioVastoLogo from '../../assets/images/clients/tio-vasto-logo.svg'
import './Projects.css'

// To add a project: put a screenshot of its hero section (1440 x 877) in
// assets/images/projects, import it above and copy the first block below.
// Behind it comes the same screenshot, blurred. That looks best when the hero has a photo.
// If the hero is mostly text, add glow: a list of colours (see Projects.css).
const projects = [
  {
    title: 'Nasser Cell',
    text: 'Website for a phone shop in Lebanon',
    link: 'https://nassercell.pages.dev/',
    screenshot: nasserScreenshot,
    glow: { // the colours of the Nasser Cell logo and website
      '--base': '#2a2350', // soft navy
      '--top-left': '#aeb6f580', // lilac, half transparent
      '--bottom-right': '#453d70', // lighter navy
      '--top-right': '#db4f6e80', // the logo's pink
      '--bottom-left': '#f2a52e80', // the logo's orange
    },
  },
  {
    title: 'Tio Vasto',
    text: 'Online shop for men’s clothes in Lebanon',
    link: 'https://tiovasto.netlify.app/',
    screenshot: tioVastoScreenshot,
    badge: 'Launching soon', // delete this line once the shop is open
  },
]

// image: the client's logo in black and white, square (assets/images/clients)
const testimonials = [
  {
    quote: 'Maher really was one of the most pleasant people I’ve ever worked with on a project. Totally easygoing, super reliable, and just in the flow. He created the mockup for my landing page completely on his own: fast, thoughtful, and with a really good eye for detail. I barely had to explain anything, he got what it was about right away.',
    name: 'Nasser Al Khalil',
    role: 'Owner, Nasser Cell',
    image: nasserLogo,
  },
  {
    quote: 'Maher helped us bring our business online for the first time. I really liked the care he put into the design, and thanks to him, our website will bring more customers to our shop.',
    name: 'Toufic Mezher',
    role: 'Owner, Tio Vasto',
    image: tioVastoLogo,
  },
]

export default function Projects() {
  const [current, setCurrent] = useState(0)
  const total = testimonials.length
  const item = testimonials[current]
  const ref = useRef(null)
  const blackRef = useRef(null)
  const gridRef = useRef(null)

  // as the bottom of the section leaves the screen, the content sinks behind
  // its bottom line, fading and shrinking slightly (same effect as the hero)
  useEffect(() => {
    const mask = ref.current
    const section = mask?.firstElementChild
    const overlay = blackRef.current
    if (!mask || !section || !overlay) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const parts = Array.from(section.children)
    const isMobile = window.matchMedia('(max-width: 600px)').matches
    const color = '#000'
    const travelRatio = isMobile ? 1.4 : 1.15
    const parallaxFactor = isMobile ? 0.25 : 0.45

    mask.style.background = color
    overlay.style.background = color
    section.style.willChange = 'transform'

    let rafId = null

    const update = () => {
      rafId = null
      const vh = Math.max(window.innerHeight, 1)
      const bottom = mask.getBoundingClientRect().bottom
      const rawProgress = Math.min(Math.max(1 - bottom / vh, 0), 1)
      const progress = Math.min(rawProgress / travelRatio, 1)

      // no fade for the first half of the transition, then it gets darker
      // gradually, completely the Services colour at the end of the section
      const fade = Math.min(Math.max((progress - 0.5) / 0.5, 0), 1)

      overlay.style.opacity = String(isMobile ? fade * 0.85 : fade)
      section.style.transform = `translate3d(0, ${progress * vh * parallaxFactor}px, 0)`

      if (isMobile) {
        // Keep mobile GPU work minimal: avoid per-child scale/opacity repaints
        section.style.opacity = String(1 - fade * 0.85)
      } else {
        const inv = 1 - progress
        const scale = 0.97 + 0.03 * inv
        const childOpacity = String(1 - fade)
        for (let i = 0; i < parts.length; i++) {
          const el = parts[i]
          el.style.opacity = childOpacity
          el.style.transform = `scale(${scale})`
        }
      }
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      id="projects"
      ref={ref}
      className="projects-mask"
      style={{ position: 'relative', overflow: 'hidden', background: '#000' }}
    >
      <section className="projects">
        <p className="projects-label">Projects</p>

        <div ref={gridRef} className="projects-grid">
          {projects.map((project) => (
            <article key={project.title}>
              <a
                className="project-media"
                href={project.link}
                target={project.link && '_blank'}
                rel="noopener"
                data-label={project.link ? 'View project' : project.badge}
              >
                {project.glow && <span className="project-glow" style={project.glow} />}
                {project.screenshot && !project.glow && (
                  <img className="project-background" src={project.screenshot} alt="" loading="lazy" />
                )}
                {project.screenshot && (
                  <img
                    className="project-screenshot"
                    src={project.screenshot}
                    alt={`${project.title} website`}
                    loading="lazy"
                    data-reveal="grow"
                  />
                )}
                {project.badge && <span className="project-badge">{project.badge}</span>}
              </a>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
            </article>
          ))}
        </div>

        <div className="testimonials">
          <p className="projects-label">Customer testimonials</p>

          <div className="testimonial" aria-live="polite">
            <blockquote key={current}>
              <p className="testimonial-quote">“{item.quote}”</p>

              <footer className="testimonial-author">
                {item.image ? (
                  <img src={item.image} alt="" />
                ) : (
                  <span className="testimonial-initial">{item.name[0]}</span>
                )}
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </footer>
            </blockquote>

            <div className="testimonial-nav">
              <button type="button" aria-label="Previous"
                onClick={() => setCurrent((current - 1 + total) % total)}>
                <span className="arrow-face">←</span>
                <span className="arrow-face arrow-dark" aria-hidden="true">←</span>
              </button>
              <button type="button" aria-label="Next"
                onClick={() => setCurrent((current + 1) % total)}>
                <span className="arrow-face">→</span>
                <span className="arrow-face arrow-dark" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <CursorLabel area={gridRef} />

      {/* black layer that fades in while scrolling */}
      <div
        ref={blackRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: '#000',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}