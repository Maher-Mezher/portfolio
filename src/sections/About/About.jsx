import './About.css'
import MovingName from './MovingName'
import StartButton from '../../components/StartButton/StartButton'
import Lines from '../../animations/ScrollReveal/Lines'
import portrait from '../../assets/images/maher-portrait.webp'

export default function About() {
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
        <div data-reveal="fade">
          <StartButton />
        </div>
      </div>
    </section>
  )
}
