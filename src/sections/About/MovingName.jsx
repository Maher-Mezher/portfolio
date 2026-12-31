import { useEffect, useRef } from 'react'

const COPIES = [0, 1, 2, 3] // enough to always fill the screen
const SCROLL_PULL = 0.3 // pixels sideways for every pixel scrolled (higher = stronger)
const LOOP_SECONDS = 20 // time to drift by one name while nobody scrolls (higher = slower)

// The huge name in the About section. It follows the scrolling:
// down pushes it to the left, up pulls it to the right.
// Without scrolling it keeps drifting slowly in the last direction.
export default function MovingName({ children }) {
  const ref = useRef(null)

  useEffect(() => {
    const name = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let x = 0
    let drift = -1 // -1 = left, 1 = right, and everything between while it turns around
    let direction = -1
    let lastTime = 0
    let lastScroll = 0

    const move = (time) => {
      const seconds = Math.min((time - lastTime) / 1000, 0.1)
      const scrolled = window.scrollY - lastScroll
      lastTime = time
      lastScroll = window.scrollY

      if (scrolled) direction = scrolled > 0 ? -1 : 1
      drift += (direction - drift) * Math.min(seconds * 4, 1)

      const width = name.offsetWidth / COPIES.length // one name and the space after it
      x += (drift * width * seconds) / LOOP_SECONDS - scrolled * SCROLL_PULL
      x = (((x % width) + width) % width) - width // jump back by exactly one name: invisible
      name.style.transform = `translate3d(${x}px, 0, 0)`

      frame = requestAnimationFrame(move)
    }

    // only runs while the name is on the screen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      lastTime = performance.now()
      lastScroll = window.scrollY
      frame = requestAnimationFrame(move)
    })
    observer.observe(name.parentElement)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="about-name" aria-hidden="true">
      {COPIES.map((copy) => (
        <span key={copy} data-name={children} />
      ))}
    </div>
  )
}
