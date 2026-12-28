import './StartButton.css'

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

// "Start project" button of the About and Contact sections: opens the project panel
export default function StartButton() {
  const openProjectPanel = (e) => {
    e.preventDefault()
    window.dispatchEvent(new Event('open-project'))
  }

  return (
    <a className="start-button" href="#contact" onClick={openProjectPanel}>
      <span className="start-button-text">Start project</span>
      <span className="start-button-arrow" aria-hidden="true">
        <Arrow />
        <Arrow />
      </span>
    </a>
  )
}
