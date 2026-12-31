import './StartButton.css'

// "Start project" button of the About and Contact sections: opens the project panel
export default function StartButton() {
  const openProjectPanel = (e) => {
    e.preventDefault()
    e.stopPropagation() // stops the scroll library from also reacting
    window.dispatchEvent(new Event('open-project'))
  }

  return (
    <a className="start-button" href="#contact" onClick={openProjectPanel}>
      <span className="start-button-face">Start project</span>
      <span className="start-button-face start-button-dark" aria-hidden="true">Start project</span>
    </a>
  )
}
