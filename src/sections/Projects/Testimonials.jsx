import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import './Testimonials.css'

// gives every word the number of the line it is on, so the lines move one after another
function numberLines(item) {
  let line = -1
  let top = null
  for (const word of item.querySelectorAll('.testimonial-word')) {
    if (word.offsetTop !== top) {
      top = word.offsetTop
      line += 1
    }
    word.style.setProperty('--line', line)
  }
  item.style.setProperty('--lines', line + 1)
}

// All testimonials lie on top of each other, so the section is always as high as the
// longest one and the page does not jump. Only one is visible. Its state is:
//   before  waiting below its lines, invisible
//   in      the lines slide up into place
//   out     the lines slide up and away
export default function Testimonials({ items }) {
  const [shown, setShown] = useState(0)
  const [state, setState] = useState('in')
  const listRef = useRef(null)
  const next = useRef(0)
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const enter = () => {
    timer.current = null
    flushSync(() => {
      setShown(next.current)
      setState('before')
    })
    const item = listRef.current.children[next.current]
    numberLines(item) // also makes the browser place it below its lines first
    void item.offsetHeight
    setState('in')
  }

  const go = (step) => {
    next.current = (next.current + step + items.length) % items.length
    if (timer.current !== null) return // already leaving: it continues with the new choice

    numberLines(listRef.current.children[shown])
    setState('out')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(enter, still ? 0 : 480) // the time "out" takes in Testimonials.css
  }

  return (
    <div className="testimonials">
      <p className="projects-label">Customer testimonials</p>

      <div className="testimonial">
        <div className="testimonial-list" ref={listRef} aria-live="polite">
          {items.map((item, index) => (
            <blockquote
              key={item.name}
              className="testimonial-item"
              data-state={index === shown ? state : 'before'}
              aria-hidden={index !== shown}
            >
              <p className="testimonial-quote">
                {`“${item.quote}”`.split(' ').map((word, i) => (
                  <span key={i}>
                    {i > 0 && ' '}
                    <span className="testimonial-word"><span>{word}</span></span>
                  </span>
                ))}
              </p>

              <footer className="testimonial-author">
                {item.image ? (
                  <img src={item.image} alt="" />
                ) : (
                  <span className="testimonial-initial">{item.name[0]}</span>
                )}
                <div>
                  <strong><span>{item.name}</span></strong>
                  <em><span>{item.role}</span></em>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="testimonial-nav">
          <button type="button" aria-label="Previous" onClick={() => go(-1)}>
            <span className="arrow-face">←</span>
            <span className="arrow-face arrow-dark" aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="Next" onClick={() => go(1)}>
            <span className="arrow-face">→</span>
            <span className="arrow-face arrow-dark" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
