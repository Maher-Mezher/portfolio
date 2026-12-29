import { useState } from 'react'
import Lines from '../../animations/ScrollReveal/Lines'
import './Faq.css'

const faqs = [
  {
    question: 'Who is my offer actually intended for?',
    answer: 'My work is aimed at freelancers, small and medium-sized businesses, personal brands, and agencies looking for someone to reliably design and develop modern, customized websites. Whether you want to strengthen your brand\'s external presence, optimize an existing project, or need support as an agency, I\'ll provide you with a solution tailored to your specific goals.',
  },
  {
    question: 'How long will it take for my website to go live?',
    answer: 'It depends on the scope of the project. Smaller websites can go live in just a few weeks, while larger projects require a bit more time. After our initial consultation, I can give you a clear and realistic time estimate.',
  },
  {
    question: 'How much does a website cost approximately?',
    answer: 'The cost depends on the scope and desired features. Each website is custom-built, so there are no flat rates. After a brief consultation, I will create a quote tailored precisely to your needs.',
  },
  {
    question: 'Do you also offer SEO and technical optimization?',
    answer: 'Yes. Every website I build follows search engine best practices from the start: fast loading times, a clear page structure that Google can easily read, optimized images, and well-written page titles and descriptions. I can also run a more detailed SEO review or ongoing improvements on request.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(null)

  return (
    <div className="faq">
      <p className="services-label">FAQ</p>

      <div className="faq-body">
        <Lines
          className="section-title faq-intro"
          text={['Have a few questions before we start?', 'Here are the most common ones, answered.']}
        />

        <ul className="faq-list">
          {faqs.map((faq, index) => (
            <li key={faq.question} data-reveal="fade" style={{ '--wait': `${index * 0.1}s` }} className={open === index ? 'faq-item open' : 'faq-item'}>
              <button
                type="button"
                aria-expanded={open === index}
                onClick={() => setOpen(open === index ? null : index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>

              <div className="faq-answer">
                <div>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
