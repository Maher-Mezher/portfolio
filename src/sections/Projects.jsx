import { useEffect, useRef, useState } from 'react'
import '../styles/Projects.css'

// import your screenshots here, for example:
// import shop from '../assets/shop.png'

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
    const section = mask.firstElementChild
    const parts = Array.from(section.children)

    const onScroll = () => {
      const vh = window.innerHeight
      const bottom = mask.getBoundingClientRect().bottom
      const progress = Math.min(Math.max(1 - bottom / vh, 0), 1)

      // no fade for the first half of the transition, then it gets darker
      // gradually, completely the Services colour at the end of the section
      const fade = Math.min(Math.max((progress - 0.5) / 0.5, 0), 1)

      // fade into the colour of the Services section
      const color = '#000'
      mask.style.background = color
      blackRef.current.style.background = color
      blackRef.current.style.opacity = fade

      section.style.transform = `translate3d(0, ${progress * vh * 0.6}px, 0)`
      parts.forEach((el) => {
        el.style.opacity = 1 - fade
        el.style.transform = `scale(${0.97 + 0.03 * (1 - progress)})`
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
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
