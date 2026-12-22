import { useEffect, useRef } from 'react'
import '../styles/Hero.css'
import '../styles/Rise.css'

const curve = 'cubic-bezier(0.7, 0, 0.84, 0)'

// direction -1: leave upwards, return from below
// direction  1: leave downwards, return from above
const slide = (direction) => [
  { transform: 'translateY(0)', easing: curve },
  { transform: `translateY(${direction * 100}%)`, offset: 0.5 },
  { transform: `translateY(${direction * -100}%)`, offset: 0.5, easing: 'linear' },
  { transform: 'translateY(0)' },
]

function handleHover(event) {
  // on phones, don't cancel the slide when the finger lifts
if (event.pointerType !== 'mouse' && event.type === 'pointerleave') return

  const link = event.currentTarget.firstElementChild
  const running = link.getAnimations().find((a) => a.playState === 'running')

  if (running) running.cancel() // moved away (or back) too soon
  else link.animate(slide(event.type === 'pointerenter' ? -1 : 1), 600)
}

function Globe() {
  return (
    <svg className="globe" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M3.5 7h17M3.5 17h17" />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx="12" cy="12" rx="10" ry="10">
          <animate attributeName="rx" values="10;0;10" dur="3s"
            begin={`-${i}s`} repeatCount="indefinite" />
        </ellipse>
      ))}
    </svg>
  )
}

export default function Hero() {
  const ref = useRef(null)

  // move the whole hero down while you scroll, so it sinks behind its line
  useEffect(() => {
    const mask = ref.current
    const hero = mask.firstElementChild
    let height = mask.offsetHeight // measured once, not on every scroll

    const onScroll = () => {
  const shift = Math.min(window.scrollY, height) * 0.6
  hero.style.transform = `translate3d(0, ${shift}px, 0)`
  hero.style.opacity = Math.max(1 - window.scrollY / height, 0)
  const visible = Math.max(1 - window.scrollY / height, 0)
  hero.querySelectorAll('.hero-top, .hero-bottom').forEach((el) => {
    el.style.opacity = visible
    el.style.transform = `scale(${0.97 + 0.03 * visible})`  // moves back
  })
}
    const onResize = () => {
      height = mask.offsetHeight
      onScroll()
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div id="home" ref={ref} className="hero-mask">
      <section className="hero">
        <div className="hero-top">
          <h1>
            <span className="rise"><span>web developer</span></span>
            <span className="rise"><span>Freelancer</span></span>
          </h1>
          <div className="rise">
            <p>
              <Globe />
              Lebanon
            </p>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="rise">
            <p>I'll help you make a lasting impression online.</p>
          </div>
          <div className="rise">
            <span
              className="start-line"
              onPointerEnter={handleHover}
              onPointerLeave={handleHover}
            >
              <a
                className="start-link"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  window.dispatchEvent(new Event('open-project'))
                }}
              >Start project</a>
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
