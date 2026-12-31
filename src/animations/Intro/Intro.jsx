import { useEffect, useRef } from 'react'
import './Intro.css'

const NAME = 'Maher Mezher'

// all times in milliseconds
const COUNT = 2400 // 0% to 100%
const HOLD = 350 // pause at 100%
const WIPE = 800 // the black page leaves upwards
const GREY_DELAY = 100 // the grey page follows a little later
const HERO_DELAY = 600 // the header and hero text come in while the grey page is leaving

const wipeCurve = 'cubic-bezier(0.76, 0, 0.2, 1)'
const wipeUp = { clipPath: ['inset(0 0 0% 0)', 'inset(0 0 100% 0)'] }

// Plays when the website opens or is refreshed.
// To play it again from anywhere: window.dispatchEvent(new Event('play-intro'))
export default function Intro() {
  const ref = useRef(null)

  useEffect(() => {
    const intro = ref.current
    const [grey, black] = intro.children
    const [name, count] = black.children
    const fill = name.lastElementChild
    const page = document.documentElement // carries the classes used in Intro.css
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let playing = false
    let frame = 0
    let running = []

    const animate = (element, keyframes, options) => {
      const animation = element.animate(keyframes, { fill: 'both', ...options })
      animation.finished.catch(() => {}) // cancelled: nothing to do
      running.push(animation)
      return animation
    }

    const reset = () => {
      cancelAnimationFrame(frame)
      running.forEach((animation) => animation.cancel())
      running = []
    }

    // behind the black page: go to the top of the home page
    const goHome = () => {
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/')
        window.dispatchEvent(new PopStateEvent('popstate'))
      }
      if (window.lenis) window.lenis.scrollTo(0, { immediate: true, force: true })
      else window.scrollTo({ top: 0, behavior: 'instant' })
      window.dispatchEvent(new Event('intro-covered')) // RevealOnScroll.jsx hides the text again
    }

    async function play(replay) {
      if (playing) return
      playing = true
      count.textContent = '0%'
      intro.style.display = 'block'

      try {
        if (replay) {
          await animate(intro, { opacity: [0, 1] }, { duration: 300, easing: 'ease' }).finished
          goHome()
        }
        window.lenis?.stop() // no scrolling meanwhile
        page.classList.remove('intro-play')
        page.classList.add('intro-wait')

        // the name fills up together with the number
        const filling = animate(
          fill,
          { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'] },
          { duration: COUNT, delay: 200, easing: 'cubic-bezier(0.6, 0, 0.15, 1)' },
        )
        const showNumber = () => {
          const progress = filling.effect.getComputedTiming().progress ?? 0
          count.textContent = `${Math.round(progress * 100)}%`
          if (progress < 1) frame = requestAnimationFrame(showNumber)
        }
        showNumber()
        await filling.finished
        count.textContent = '100%'

        // the text fades while the two pages leave upwards
        for (const text of [name, count]) {
          // a filter looks the same as opacity, but tools do not mistake it for text that is hard to read
          animate(text, { filter: ['opacity(1)', 'opacity(0)'] }, { duration: 250, delay: HOLD })
        }
        const leave = reduced ? { opacity: [1, 0] } : wipeUp
        const wipe = { duration: WIPE, easing: wipeCurve }
        animate(black, leave, { ...wipe, delay: HOLD })
        const last = animate(grey, leave, { ...wipe, delay: HOLD + GREY_DELAY })

        // an empty animation, used as a timer that can be cancelled
        await animate(intro, [], { duration: HOLD + HERO_DELAY }).finished
        page.classList.replace('intro-wait', 'intro-play')
        window.lenis?.start()

        await last.finished
        intro.style.display = 'none'
        reset()
        playing = false
        window.dispatchEvent(new Event('intro-done'))
      } catch (error) {
        if (error.name !== 'AbortError') throw error // AbortError: the component was removed
      }
    }

    // a refresh starts at the top again, not where the visitor had scrolled to
    window.history.scrollRestoration = 'manual'

    const replay = () => play(true)
    window.addEventListener('play-intro', replay)
    play(false)

    return () => {
      window.removeEventListener('play-intro', replay)
      reset()
      window.lenis?.start()
    }
  }, [])

  return (
    <div ref={ref} className="intro" aria-hidden="true">
      <div className="intro-grey" />
      <div className="intro-black">
        <span className="intro-name">
          {NAME}
          <span className="intro-fill">{NAME}</span>
        </span>
        <span className="intro-count">0%</span>
      </div>
    </div>
  )
}
