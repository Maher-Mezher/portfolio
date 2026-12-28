import './StartButton.css'

// "Start project" button of the About and Contact sections: opens the project panel
export default function StartButton() {
  const openProjectPanel = (e) => {
    e.preventDefault()
    window.dispatchEvent(new Event('open-project'))
  }

  return (
    <a className="start-button" href="#contact" onClick={openProjectPanel}>
      <span className="start-button-text">Start project</span>
    </a>
  )
}
