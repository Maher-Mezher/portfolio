import { useEffect } from 'react'
import './Reveal.css'

// gives the words of a heading the number of the line they are on, so line 2 starts after line 1
function numberLines(heading) {
  let line = -1
  let top = null
  for (const word of heading.querySelectorAll('.word')) {
    if (word.offsetTop !== top) {
      top = word.offsetTop
      line += 1
    }
    word.style.setProperty('--line-number', line)
  }
}

// Watches everything with a data-reveal attribute and marks it with data-seen
// the first time it comes into view. The animations themselves are in Reveal.css.
//   data-reveal="fade"   fades in
//   data-reveal="lines"  a heading, line by line (use the Lines component)
//   data-reveal="rule"   its thin line is drawn from left to right
//   data-reveal="grow"   fades in while growing, once more than half of it is in view
export default function RevealOnScroll({ path }) {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')

    const onView = (entries, observer) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        if (target.dataset.reveal === 'lines') numberLines(target)
        target.dataset.seen = ''
        observer.unobserve(target)
      }
    }

    // a little above the bottom of the screen
    const early = new IntersectionObserver(onView, { rootMargin: '0px 0px -8% 0px' })
    // more than half of it is on the screen
    const late = new IntersectionObserver(onView, { threshold: 0.55 })

    const start = () => {
      for (const element of elements) {
        delete element.dataset.seen
        const observer = element.dataset.reveal === 'grow' ? late : early
        observer.observe(element)
      }
    }

    start()
    window.addEventListener('intro-covered', start) // the intro plays again: start over
    return () => {
      window.removeEventListener('intro-covered', start)
      early.disconnect()
      late.disconnect()
    }
  }, [path])

  return null
}
