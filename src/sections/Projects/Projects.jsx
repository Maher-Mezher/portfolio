import { useEffect, useRef, useState } from 'react'
import './Projects.css'

// import your screenshots here, for example:
// import shop from '../../assets/images/shop.png'

const projects = [
  {
    title: 'Project one',
    text: 'Short description of the project',
    image: null, // change to: shop
    badge: 'Available soon', // delete this line for no badge
  },
  {
    title: 'Project two',
    text: 'Short description of the project',
    image: null,
    link: '#', // your live website address
  },
]

const testimonials = [
  {
    quote: 'Write what your first client said about working with you.',
    name: 'Client name',
    role: 'Job title, Company',
    photo: null, // change to an imported photo
  },
  {
    quote: 'Write what your second client said about working with you.',
    name: 'Second client',
    role: 'Job title, Company',
    photo: null,
  },
  {
    quote: 'Write what your third client said about working with you.',
    name: 'Third client',
    role: 'Job title, Company',
    photo: null,
  },
]

export default function Projects() {
  const [current, setCurrent] = useState(0)
  const total = testimonials.length
  const item = testimonials[current]
  const ref = useRef(null)
  const blackRef = useRef(null)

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

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title}>
              <a className="project-media" href={project.link}>
                {project.image && <img src={project.image} alt={project.title} />}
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
                {item.photo ? (
                  <img src={item.photo} alt="" />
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