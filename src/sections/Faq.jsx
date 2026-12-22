import { useState } from 'react'
import '../styles/Faq.css'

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
    answer: 'Yes. Every website is technically sound and optimized for Google from the very beginning. This includes, among other things, fast loading times, a clear page structure, optimized metadata, clean HTML structures, and image optimization. I can also offer further SEO analyses and measures upon request.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(null)

  return (
    <div className="faq">
      <p className="services-label">FAQ</p>

      <div className="faq-body">
        <h2 className="faq-intro">
          Have a few questions before we start?<br />
          Here are the most common ones, answered.
        </h2>

        <ul className="faq-list">
          {faqs.map((faq, index) => (
            <li key={faq.question} className={open === index ? 'faq-item open' : 'faq-item'}>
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
