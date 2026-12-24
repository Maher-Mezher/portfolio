import { useEffect, useRef } from 'react'

// The small black label that trails behind the mouse over a project
// ("View project", or "Available soon"). Mouse only: nothing happens on phones.
// area: ref of the element that contains the projects. Each project has a data-label.
export default function CursorLabel({ area }) {
  const ref = useRef(null)

  useEffect(() => {
    const box = area.current
    const label = ref.current
    const mouse = { x: 0, y: 0 }
    const place = { x: 0, y: 0 }
    let visible = false
    let frame = null

    const follow = () => {
      // every frame, cover part of the distance that is left: a soft delay
      place.x += (mouse.x - place.x) * 0.14
      place.y += (mouse.y - place.y) * 0.14
      label.style.transform = `translate3d(${place.x}px, ${place.y}px, 0)`

      const moving = Math.hypot(mouse.x - place.x, mouse.y - place.y) > 0.1
      frame = moving ? requestAnimationFrame(follow) : null
    }

    const hide = () => {
      visible = false
      label.classList.remove('show')
    }

    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const project = event.target.closest('[data-label]')
      if (!project) {
        hide()
        return
      }

      // to the lower right of the arrow, but never outside the screen
      mouse.x = Math.min(event.clientX + 16, window.innerWidth - label.offsetWidth - 8)
      mouse.y = event.clientY + 20
      label.textContent = project.dataset.label

      if (!visible) {
        visible = true
        Object.assign(place, mouse) // start next to the mouse, don't fly in from far away
        label.classList.add('show')
      }
      if (frame === null) frame = requestAnimationFrame(follow)
    }

    box.addEventListener('pointermove', onMove)
    box.addEventListener('pointerleave', hide)
    return () => {
      box.removeEventListener('pointermove', onMove)
      box.removeEventListener('pointerleave', hide)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [area])

  return <span ref={ref} className="cursor-label" aria-hidden="true" />
}
