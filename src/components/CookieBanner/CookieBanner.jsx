import { useEffect, useState } from 'react'
import './CookieBanner.css'

const COOKIE = 'cookie-consent'

function readChoice() {
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null // 'accepted', 'rejected' or null
}

function saveChoice(value) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  // remembered for 180 days
  document.cookie = `${COOKIE}=${value}; max-age=${60 * 60 * 24 * 180}; path=/; SameSite=Lax${secure}`
}

// Put the code of any tool that uses cookies in here, for example Google Analytics.
// It runs ONLY after the visitor has accepted.
const GA_ID = 'G-0N9XS1T8Q0' // your Measurement ID
let toolsLoaded = false

function loadOptionalTools() {
  window[`ga-disable-${GA_ID}`] = false
  if (toolsLoaded) return
  toolsLoaded = true

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

// After "Reject": stops Google Analytics if it is running and deletes its cookies.
function stopOptionalTools() {
  window[`ga-disable-${GA_ID}`] = true

  // a cookie is only deleted with the same domain it was saved with, so try each possible one
  const parts = window.location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]

  document.cookie.split('; ').forEach((cookie) => {
    const name = cookie.split('=')[0]
    if (name !== '_ga' && !name.startsWith('_ga_')) return
    domains.forEach((domain) => {
      document.cookie = `${name}=; max-age=0; path=/${domain}`
    })
  })
}

export default function CookieBanner() {
  const [choice, setChoice] = useState(readChoice)
  const [show, setShow] = useState(false)

  // show the banner shortly after the intro has finished, if no choice was made yet
  useEffect(() => {
    if (choice !== null) return
    let timer
    const start = () => {
      timer = setTimeout(() => setShow(true), 800)
    }
    window.addEventListener('intro-done', start, { once: true })
    return () => {
      window.removeEventListener('intro-done', start)
      clearTimeout(timer)
    }
  }, [choice])

  // a visitor who accepted earlier: start the optional tools again
  useEffect(() => {
    if (choice === 'accepted') loadOptionalTools()
    if (choice === 'rejected') stopOptionalTools()
  }, [choice])

  // "cookie settings" on the privacy page reopens the banner: window.dispatchEvent(new Event('open-cookies'))
  useEffect(() => {
    const reopen = () => setShow(true)
    window.addEventListener('open-cookies', reopen)
    return () => window.removeEventListener('open-cookies', reopen)
  }, [])

  function decide(value) {
    saveChoice(value)
    setChoice(value)
    setShow(false)
  }

  function openPrivacy(event) {
    event.preventDefault()
    window.history.pushState({}, '', '/privacy')
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <div
      className={show ? 'cookie-banner show' : 'cookie-banner'}
      role="dialog"
      aria-label="Cookie settings"
      aria-hidden={!show}
    >
      <p className="cookie-title">Our website uses cookies to improve your experience!</p>
      <p>
        We use cookies to enhance your browsing experience, serve personalized content, and analyze
        our traffic. <a href="/privacy" onClick={openPrivacy}>Privacy policy</a>
      </p>

      <div className="cookie-actions">
        <button type="button" className="cookie-reject" onClick={() => decide('rejected')}>
          Reject All
        </button>
        <button type="button" className="cookie-accept" onClick={() => decide('accepted')}>
          Accept All
        </button>
      </div>
    </div>
  )
}
