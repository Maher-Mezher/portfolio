
import { useEffect, useRef, useState } from 'react'
import '../styles/Contact.css'

// link with the slide-up hover: the text slides up and a black copy comes in from below
function RollLink({ children, ...props }) {
  return (
    <a className="roll" {...props}>
      <span className="roll-face">{children}</span>
      <span className="roll-face roll-dark" aria-hidden="true">{children}</span>
    </a>
  )
}

const NAME = 'MAHERMEZHER'

export default function Contact() {
  const ref = useRef(null)
  const coverRef = useRef(null)
  const nameRef = useRef(null)
  const [nameVisible, setNameVisible] = useState(false)

  // as the top of the section comes up the screen, the content slides down
  // into place from behind its top line, while a dark layer fades away
  // (the mirror of the hero effect)
  useEffect(() => {
    const mask = ref.current
    const section = mask.firstElementChild

    const onScroll = () => {
      const vh = window.innerHeight
      const top = mask.getBoundingClientRect().top
      const progress = Math.min(Math.max(1 - top / vh, 0), 1) // 0 = just appearing, 1 = in place

      section.style.transform = `translate3d(0, ${-(1 - progress) * vh * 0.6}px, 0)`
      coverRef.current.style.opacity = 1 - progress
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // the wave starts when the name is 35% in view, and resets only once the name
  // has completely left the screen, so it always replays from the first letter
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) setNameVisible(true)
        else if (entry.intersectionRatio === 0) setNameVisible(false)
      },
      { threshold: [0, 0.35] },
    )
    observer.observe(nameRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      id="contact"
      ref={ref}
      style={{ position: 'relative', overflow: 'hidden', background: '#1c1c1c' }}
    >
      <section className="contact" style={{ willChange: 'transform' }}>
        <div className="contact-top">
          <h2>
            Let’s talk about your project and make something really great out of it!
          </h2>

          <a className="contact-button" href="mailto:you@example.com" onClick={(e) => {
    e.preventDefault()
    window.dispatchEvent(new Event('open-project'))
  }}>
            <span className="contact-face">Start project</span>
            <span className="contact-face contact-dark" aria-hidden="true">Start project</span>
          </a>
        </div>

        <div className="contact-info">
          <div>
            <p className="contact-title">contact</p>
            <RollLink href="tel:+96181792904">+961 81 792 904</RollLink>
            <RollLink href="mailto:mahermezher111@gmail.com">mahermezher111@gmail.com</RollLink>
          </div>

          <div>
            <p className="contact-title">Social</p>
            <RollLink href="https://www.linkedin.com/in/maher-mezher-65924a298/" target="_blank" rel="noreferrer">LinkedIn</RollLink>
            <RollLink href="https://github.com/Maher-Mezher" target="_blank" rel="noreferrer">GitHub</RollLink>
          </div>

          <div className="contact-legal">
            <p className="contact-title">© {new Date().getFullYear()}</p>
            <div>
              <RollLink
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault()
                  window.history.pushState({}, '', '/privacy')
                  window.dispatchEvent(new PopStateEvent('popstate'))
                }}
              >
                Data protection
              </RollLink>
            </div>
          </div>
        </div>

        <p
          ref={nameRef}
          className={nameVisible ? 'contact-name in' : 'contact-name'}
          aria-hidden="true"
        >
          {Array.from(NAME).map((letter, index) => (
            <span key={index} style={{ '--i': index }}>{letter}</span>
          ))}
        </p>
      </section>

      {/* dark layer (the colour of the FAQ section) that fades away */}
      <div
        ref={coverRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: '#1c1c1c',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
