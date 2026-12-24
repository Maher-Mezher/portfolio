import './Services.css'
import Faq from '../Faq/Faq'
import Lines from '../../animations/ScrollReveal/Lines'
const services = [
  {
    title: 'Web design',
    text: 'I design websites that suit you and your target audience. Clear, responsive, and user-friendly. No standard solutions, but individual concepts focusing on structure, impact, and aesthetics.',
  },
  {
    title: 'Development',
    text: 'High-performance web development: I implement your website using modern technologies for fast loading times, optimal stability and perfect display on all devices.',
  },
  {
    title: 'SEO',
    text: 'Visibility isn\'t a matter of chance. I integrate SEO into the concept from the outset, through clean code, clear content, and a well-thought-out site structure. So that your website gets found.',
  },
  {
    title: 'Care & Support',
    text: 'Even after launch, I\'ll stay by your side. Whether it\'s regular updates, technical support, or minor adjustments, I\'ll make sure everything runs smoothly.',
  },
]

const steps = [
  {
    title: 'Concept',
    text: 'First, we\'ll discuss your goals, target audience, and design preferences. Based on that, I\'ll develop a customized concept for your website.',
  },
  {
    title: 'Web design',
    text: 'After the concept phase, I\'ll create a visual design that reflects your brand. You\'ll receive regular updates to ensure the design meets your expectations.',
  },
  {
    title: 'Development',
    text: 'Once the design is finalized, the actual development begins. This is where your website is created using modern technologies and proven methods. Throughout the process, I will keep you regularly updated and incorporate your feedback.',
  },
  {
    title: 'Live',
    text: 'Once you\'re satisfied, your website will go live. I\'m also happy to provide ongoing support after launch to ensure everything runs smoothly or if any changes are needed.',
  },
]

export default function Services() {
  return (
    <section id="services" className="services">
      <p className="services-label">My services</p>

      <Lines
        className="section-title services-intro"
        text={['Design, development and ongoing care,', 'so you can focus on running your business.']}
      />

      <div className="services-grid">
        {services.map((service, index) => (
          <article key={service.title}>
            <h3 data-reveal="rule">
              <span data-reveal="fade">
                <span className="service-number">{String(index + 1).padStart(2, '0')}.</span>{' '}
                {service.title}
              </span>
            </h3>
            <p data-reveal="fade">{service.text}</p>
          </article>
        ))}
      </div>

      <div className="process">
        <p className="services-label">How it works</p>

        <Lines
          className="section-title services-intro"
          text={[
            'So you know exactly how a project works with me.',
            'Here is an overview of all the important phases.',
          ]}
        />

        <ol className="process-list">
          {steps.map((step, index) => (
            <li key={step.title} className="process-step" data-reveal="rule">
              <span className="process-number" data-reveal="fade">{String(index + 1).padStart(2, '0')}.</span>
              <h3 data-reveal="fade" style={{ '--wait': '0.1s' }}>{step.title}</h3>
              <p data-reveal="fade" style={{ '--wait': '0.2s' }}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <Faq />
    </section>
  )
}
