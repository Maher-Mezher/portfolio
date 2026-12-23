import './About.css'
import Lines from '../../animations/ScrollReveal/Lines'
import photo from '../../assets/images/me1.webp'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-side">
        <p className="about-label">ABOUT ME</p>
        <div className="about-side">
          <img data-reveal="fade" className="about-photo" src={photo} alt="Maher" />
        </div>
      </div>

      <div className="about-content">
        <Lines
          className="about-title"
          text={['Hi, I’m Maher.', 'Web developer from Lebanon.']}
        />
        <p className="about-text" data-reveal="fade">
          What started as a hobby is now my job. I guide you from the initial idea to the finished website, creating solutions that perfectly suit you and your project or business. I develop websites that are visually appealing and technically sound, whether it's a small business card or a larger web project.
        </p>
        <a data-reveal="fade" className="about-button" href="#contact" onClick={(e) => {
    e.preventDefault()
    window.dispatchEvent(new Event('open-project'))
  }}>
          <span className="about-button-face">Start project</span>
          <span className="about-button-face about-button-dark" aria-hidden="true">
            Start project
          </span>
        </a>
      </div>
    </section>
  )
}