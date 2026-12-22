import '../styles/Services.css'
import Faq from './Faq'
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

      <h2 className="services-intro">
        Design, development and ongoing care,<br />
        so you can focus on running your business.
      </h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <article key={service.title}>
            <h3>
              <span>{String(index + 1).padStart(2, '0')}.</span> {service.title}
            </h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>

      <div className="process">
        <p className="services-label">Sequence</p>

        <h2 className="services-intro">
          So you know exactly how a project works with me.<br />
          Here is an overview of all the important phases.
        </h2>

        <ol className="process-list">
          {steps.map((step, index) => (
            <li key={step.title} className="process-step">
              <span className="process-number">{String(index + 1).padStart(2, '0')}.</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <Faq />
    </section>
  )
}
