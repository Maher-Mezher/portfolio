import './About.css'
import MovingName from './MovingName'
import Lines from '../../animations/ScrollReveal/Lines'
import portrait from '../../assets/images/maher-portrait.webp'

export default function About() {
  const openProjectPanel = (e) => {
    e.preventDefault()
    window.dispatchEvent(new Event('open-project'))
  }

  return (
    <section id="about" className="about">
      <p className="about-label">ABOUT ME</p>

      <Lines
        className="section-title about-title"
        text={['Hi, I’m Maher.', 'Web developer', 'from Lebanon.']}
      />

      <div className="about-stage">
        <img
          className="about-portrait"
          data-reveal="fade"
          src={portrait}
          width="782"
          height="957"
          alt="Maher Mezher"
          loading="lazy"
        />
        <MovingName>Maher Mezher</MovingName>
      </div>

      <div className="about-details">
        <p className="about-text" data-reveal="fade">
          What started as a hobby is now my job. I guide you from the initial idea to the finished website, creating solutions that perfectly suit you and your project or business. I develop websites that are visually appealing and technically sound, whether it's a small business card or a larger web project.
        </p>
        <a data-reveal="fade" className="about-button" href="#contact" onClick={openProjectPanel}>
          <span className="about-button-face">Start project</span>
          <span className="about-button-face about-button-dark" aria-hidden="true">
            Start project
          </span>
        </a>
      </div>
    </section>
  )
}
