import { useEffect, useRef, useState } from 'react'
import '../styles/ProjectPanel.css'

// To receive the messages in your inbox, create a free form at a service such as
// Formspree and paste its address here, for example 'https://formspree.io/f/xxxxxxx'.
// While this is empty, the form opens your email app with the message filled in.
const FORM_ENDPOINT = 'https://formspree.io/f/xljnolay'
const MY_EMAIL = 'mahermezher111@gmail.com'

export default function ProjectPanel() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const firstField = useRef(null)

  // any "Start project" button opens the panel
  useEffect(() => {
    const show = () => {
      setStatus('idle')
      setOpen(true)
    }
    window.addEventListener('open-project', show)
    return () => window.removeEventListener('open-project', show)
  }, [])

  // while open: stop the page behind from scrolling, close with Escape
  useEffect(() => {
    if (!open) return
    window.lenis?.stop()
    document.documentElement.style.overflow = 'hidden'

    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const focusTimer = setTimeout(() => firstField.current?.focus(), 500)

    return () => {
      window.lenis?.start()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      clearTimeout(focusTimer)
    }
  }, [open])

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    if (!FORM_ENDPOINT) {
      const body = Object.entries(data)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n')
      window.location.href =
        `mailto:${MY_EMAIL}?subject=${encodeURIComponent('Project request')}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div
      className={open ? 'project-panel open' : 'project-panel'}
      aria-hidden={!open}
    >
      <div className="pp-backdrop" onClick={() => setOpen(false)} />

      <aside
        className="pp-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pp-title"
        data-lenis-prevent
      >
        <button type="button" className="pp-close" onClick={() => setOpen(false)}>
          Close
        </button>

        <h2 id="pp-title">Request a project</h2>
        <p className="pp-intro">
          Tell me about your project. Fill in the form or{' '}
          <a href={`mailto:${MY_EMAIL}`}>send me an email</a>, and I’ll get back to you.
        </p>

        <form className="pp-form" onSubmit={onSubmit}>
          <label className="pp-field">
            <span>Name</span>
            <input ref={firstField} name="name" type="text" placeholder="First and last name" required />
          </label>

          <label className="pp-field">
            <span>Company</span>
            <input name="company" type="text" placeholder="Your company" />
          </label>

          <label className="pp-field">
            <span>Email</span>
            <input name="email" type="email" placeholder="Your email address" required />
          </label>

          <label className="pp-field">
            <span>Phone</span>
            <input name="phone" type="tel" placeholder="Your phone number" />
          </label>

          <label className="pp-field pp-wide">
            <span>Project details</span>
            <textarea name="details" rows="5" placeholder="Briefly describe your project" required />
          </label>

          <label className="pp-field pp-wide">
            <span>Anything else?</span>
            <textarea name="more" rows="5" placeholder="Do you have any further information?" />
          </label>

          <div className="pp-wide pp-actions">
            <button type="submit" className="pp-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Submit'}
            </button>
            {status === 'sent' && <p className="pp-note">Thank you! I’ll get back to you soon.</p>}
            {status === 'error' && (
              <p className="pp-note pp-error">Something went wrong. Please try again or email me.</p>
            )}
          </div>
        </form>
      </aside>
    </div>
  )
}
