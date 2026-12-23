import { useRef, useState } from 'react'
import '../../styles/Header.css'

const links = ['About', 'Projects', 'Services', 'Contact']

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
  // mouse on laptop/PC only
  if (event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 601px)').matches) return

  const link = event.currentTarget.firstElementChild
  const running = link.getAnimations().find((a) => a.playState === 'running')

  if (running) running.cancel() // moved away (or back) too soon
  else link.animate(slide(event.type === 'pointerenter' ? -1 : 1), 600)
}

// how slowly the page glides to a section (lower = slower and softer)
const GLIDE = 0.04

function glideTo(target) {
  if (window.lenis) window.lenis.scrollTo(target, { lerp: GLIDE })
  else target.scrollIntoView({ behavior: 'smooth' })
}

// on the privacy page: go back to the home page first, then jump to the section
function leavePrivacy(event, hash) {
  if (window.location.pathname === '/') return false
  event.preventDefault()
  window.history.pushState({}, '', '/')
  window.dispatchEvent(new PopStateEvent('popstate'))
  setTimeout(() => {
    const target = document.querySelector(hash)
    if (!target) return
    if (window.lenis) window.lenis.scrollTo(target, { immediate: true })
    else target.scrollIntoView()
  }, 100)
  return true
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [covered, setCovered] = useState(false) // is the mobile menu on screen?
  const goTo = useRef(null) // section to scroll to once the menu has closed
  const headerClass = covered ? 'header covered' : 'header'

  return (
    <header className={headerClass}>
      <a
        className="logo"
        href="#home"
        onClick={(e) => {
          setOpen(false)
          if (leavePrivacy(e, '#home')) return
          const target = document.querySelector('#home')
          if (target) {
            e.preventDefault()
            e.stopPropagation() // stops the scroll library from also reacting, at a different speed
            glideTo(target)
          }
        }}
      >
        Maher Mezher
      </a>

      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => {
          setOpen(!open)
          setCovered(true)
        }}
      >
        {open ? 'Close' : 'menu'}
      </button>

      <nav
        id="main-nav"
        className={open ? 'nav open' : 'nav'}
        onTransitionEnd={(e) => {
          // the menu has finished sliding away
          if (!open && e.target === e.currentTarget && e.propertyName === 'transform') {
            setCovered(false)

            // now that the menu is gone, glide to the chosen section
            if (goTo.current) {
              const target = document.querySelector(goTo.current)
              goTo.current = null
              if (target) glideTo(target)
            }
          }
        }}
      >
        {links.map((link) => (
          <span
            key={link}
            className="nav-line"
            onPointerEnter={handleHover}
            onPointerLeave={handleHover}
          >
            <a
              href={`#${link.toLowerCase()}`}
              onClick={(e) => {
                if (leavePrivacy(e, `#${link.toLowerCase()}`)) {
                  setOpen(false)
                  return
                }
                const hash = `#${link.toLowerCase()}`

                // phone menu: close it first, then scroll
                if (open) {
                  e.preventDefault()
                  goTo.current = hash
                  setOpen(false)
                  return
                }

                // laptop / PC: glide to the section at our own speed
                const target = document.querySelector(hash)
                if (target) {
                  e.preventDefault()
                  e.stopPropagation() // stops the scroll library from also reacting, at a different speed
                  glideTo(target)
                }
              }}
            >
              {link}
            </a>
          </span>
        ))}
      </nav>
    </header>
  )
}
