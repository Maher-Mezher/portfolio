import { Fragment } from 'react'

// A heading whose lines rise one after another when it comes into view.
// text: one string for every line you want to start yourself.
// Every word gets its own invisible edge, so it also works when a line wraps on phones.
export default function Lines({ text, className }) {
  return (
    <h2 className={className} data-reveal="lines">
      {text.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && <br />}
          {line.split(' ').map((word, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <span className="word"><span>{word}</span></span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </h2>
  )
}
