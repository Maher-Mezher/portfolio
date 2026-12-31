import { useEffect, useRef } from 'react'
import './Hero.css'
import './Rise.css'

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
    if (!mask) return
    const hero = mask.firstElementChild
    if (!hero) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const targets = Array.from(hero.querySelectorAll('.hero-top, .hero-bottom'))
    const isMobile = window.matchMedia('(max-width: 600px)').matches

    let height = Math.max(mask.offsetHeight, 1)
    // Larger divisor = slower fade/scale progression as you scroll
    const travelDistance = isMobile ? height * 1.4 : height * 1.15
    const parallaxFactor = isMobile ? 0.25 : 0.45

    let rafId = null

    const update = () => {
      rafId = null
      const y = window.scrollY
      const progress = Math.min(Math.max(y / travelDistance, 0), 1)
      const shift = Math.min(y, height) * parallaxFactor

      hero.style.transform = `translate3d(0, ${shift}px, 0)`

      if (isMobile) {
        // Keep mobile GPU work minimal: fade hero container only
        hero.style.opacity = String(1 - progress * 0.85)
      } else {
        const visible = 1 - progress
        hero.style.opacity = String(visible)
        const scale = 0.97 + 0.03 * visible
        for (let i = 0; i < targets.length; i++) {
          const el = targets[i]
          el.style.opacity = String(visible)
          el.style.transform = `scale(${scale})`
        }
      }
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    const onResize = () => {
      height = Math.max(mask.offsetHeight, 1)
      onScroll()
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div id="home" ref={ref} className="hero-mask">
      <section className="hero">
        <div className="hero-top">
          <h1>
            <span className="rise"><span>Web developer</span></span>
            <span className="rise"><span>Freelancer</span></span>
          </h1>
          <div className="rise">
            <p className="location">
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
                  e.stopPropagation() // stops the scroll library from also reacting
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